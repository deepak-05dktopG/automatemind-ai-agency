import { useEffect, useRef, useState } from 'react'
import './VoiceAgent.css'

const VOICE_ENGINE_URL = 'https://automatemind-female-ai-voice-agent-live-sdk-engin.ai.studio'
const AGENT_ID = 'automatemind-default'
const BAR_COUNT = 28

function floatTo16BitPCM(input) {
  const output = new Int16Array(input.length)
  for (let index = 0; index < input.length; index += 1) {
    const sample = Math.max(-1, Math.min(1, input[index]))
    output[index] = sample < 0 ? sample * 0x8000 : sample * 0x7fff
  }
  return output
}

function resampleTo16k(input, sampleRate) {
  if (sampleRate === 16000) return input
  const ratio = sampleRate / 16000
  const output = new Float32Array(Math.floor(input.length / ratio))
  for (let index = 0; index < output.length; index += 1) {
    const position = index * ratio
    const left = Math.floor(position)
    const right = Math.min(left + 1, input.length - 1)
    const weight = position - left
    output[index] = input[left] * (1 - weight) + input[right] * weight
  }
  return output
}

function arrayBufferToBase64(buffer) {
  let binary = ''
  const bytes = new Uint8Array(buffer)
  for (let index = 0; index < bytes.length; index += 1) binary += String.fromCharCode(bytes[index])
  return btoa(binary)
}

function base64ToFloat32(base64) {
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
  const samples = new Int16Array(bytes.buffer)
  const output = new Float32Array(samples.length)
  for (let index = 0; index < samples.length; index += 1) {
    output[index] = samples[index] / (samples[index] < 0 ? 0x8000 : 0x7fff)
  }
  return output
}

function VoiceAgent() {
  const [callState, setCallState] = useState('idle')
  const [assistantSpeaking, setAssistantSpeaking] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [hasMic, setHasMic] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [inputLevel, setInputLevel] = useState(0)
  const [outputLevel, setOutputLevel] = useState(0)
  const [showTooltip, setShowTooltip] = useState(() => {
    try {
      return sessionStorage.getItem('automatemind-voice-tooltip-dismissed') !== 'true'
    } catch {
      return true
    }
  })

  const socketRef = useRef(null)
  const streamRef = useRef(null)
  const inputContextRef = useRef(null)
  const outputContextRef = useRef(null)
  const processorRef = useRef(null)
  const inputAnalyserRef = useRef(null)
  const outputAnalyserRef = useRef(null)
  const activeSourcesRef = useRef([])
  const scheduledTimeRef = useRef(0)
  const animationFrameRef = useRef(null)
  const generationRef = useRef(0)
  const stateRef = useRef('idle')
  const endingRef = useRef(false)
  const cueNodesRef = useRef(new Set())
  const ringTimerRef = useRef(null)

  const updateState = (nextState) => {
    stateRef.current = nextState
    setCallState(nextState)
  }

  const stopCallCues = () => {
    if (ringTimerRef.current) {
      clearInterval(ringTimerRef.current)
      ringTimerRef.current = null
    }
    cueNodesRef.current.forEach((node) => {
      try {
        node.stop()
        node.disconnect()
      } catch {
        // Cue nodes may have already completed.
      }
    })
    cueNodesRef.current.clear()
  }

  const playTone = (frequency, start, duration, volume = 0.08) => {
    const context = outputContextRef.current
    if (!context || context.state === 'closed') return
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    const now = Math.max(context.currentTime, start)
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(frequency, now)
    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(volume, now + 0.025)
    gain.gain.setValueAtTime(volume, now + Math.max(0.03, duration - 0.06))
    gain.gain.linearRampToValueAtTime(0.001, now + duration)
    oscillator.connect(gain).connect(context.destination)
    oscillator.start(now)
    oscillator.stop(now + duration)
    cueNodesRef.current.add(oscillator)
    oscillator.onended = () => {
      cueNodesRef.current.delete(oscillator)
      try { oscillator.disconnect() } catch {}
    }
  }

  const startRingback = (generation) => {
    stopCallCues()
    const playRing = () => {
      if (generation !== generationRef.current || stateRef.current !== 'connecting') return
      const context = outputContextRef.current
      if (!context || context.state === 'closed') return
      const start = context.currentTime + 0.02
      playTone(440, start, 1.1, 0.055)
      playTone(480, start, 1.1, 0.055)
    }
    playRing()
    ringTimerRef.current = setInterval(playRing, 2400)
    console.info('[VoiceAgent] Synthetic ringback started')
  }

  const playPickupCue = () => {
    stopCallCues()
    const context = outputContextRef.current
    if (!context || context.state === 'closed') return
    const start = context.currentTime + 0.02
    playTone(320, start, 0.07, 0.06)
    playTone(120, start + 0.04, 0.06, 0.04)
    console.info('[VoiceAgent] Synthetic pickup cue played')
  }

  const playHangupCue = () => {
    stopCallCues()
    const context = outputContextRef.current
    if (!context || context.state === 'closed') return
    const start = context.currentTime + 0.02
    ;[0, 0.22, 0.44].forEach((offset) => {
      playTone(480, start + offset, 0.14, 0.06)
      playTone(620, start + offset, 0.14, 0.06)
    })
    console.info('[VoiceAgent] Synthetic hang-up cue played')
  }

  const stopPlayback = () => {
    activeSourcesRef.current.forEach((source) => {
      try {
        source.stop()
        source.disconnect()
      } catch {
        // A source may have ended between cleanup calls.
      }
    })
    activeSourcesRef.current = []
    if (outputContextRef.current) scheduledTimeRef.current = outputContextRef.current.currentTime
  }

  const releaseResources = (sendEnd = false, preserveCue = false) => {
    const socket = socketRef.current
    if (sendEnd && socket?.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ type: 'end' }))
    }
    if (!preserveCue) stopCallCues()
    stopPlayback()
    if (processorRef.current) {
      try { processorRef.current.disconnect() } catch {}
      processorRef.current = null
    }
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    inputContextRef.current?.close().catch(() => {})
    const outputContext = outputContextRef.current
    if (preserveCue && outputContext) {
      window.setTimeout(() => outputContext.close().catch(() => {}), 700)
    } else {
      outputContext?.close().catch(() => {})
    }
    inputContextRef.current = null
    outputContextRef.current = null
    inputAnalyserRef.current = null
    outputAnalyserRef.current = null
    if (socket && socket.readyState !== WebSocket.CLOSED) socket.close()
    socketRef.current = null
    setInputLevel(0)
    setOutputLevel(0)
  }

  const playAudio = (base64Audio, generation) => {
    if (generation !== generationRef.current) return
    const context = outputContextRef.current
    if (!context || context.state === 'closed') return
    try {
      const samples = base64ToFloat32(base64Audio)
      if (!samples.length) return
      const buffer = context.createBuffer(1, samples.length, 24000)
      buffer.getChannelData(0).set(samples)
      const source = context.createBufferSource()
      source.buffer = buffer
      source.connect(outputAnalyserRef.current || context.destination)
      if (scheduledTimeRef.current < context.currentTime) scheduledTimeRef.current = context.currentTime + 0.02
      source.start(scheduledTimeRef.current)
      scheduledTimeRef.current += buffer.duration
      activeSourcesRef.current.push(source)
      setAssistantSpeaking(true)
      console.info('[VoiceAgent] Assistant audio playback started')
      source.onended = () => {
        activeSourcesRef.current = activeSourcesRef.current.filter((item) => item !== source)
        if (!activeSourcesRef.current.length) setAssistantSpeaking(false)
      }
    } catch (error) {
      console.error('[VoiceAgent] Assistant audio playback failed:', error)
    }
  }

  const endCall = (reason = 'user-ended') => {
    if (stateRef.current === 'idle' || stateRef.current === 'ending') return
    const generation = generationRef.current
    endingRef.current = true
    updateState('ending')
    console.info('[VoiceAgent] Ending session:', reason)
    if (reason === 'user-ended' || reason === 'server-ended') playHangupCue()
    generationRef.current += 1
    releaseResources(true, reason === 'user-ended' || reason === 'server-ended')
    window.setTimeout(() => {
      if (generationRef.current > generation) {
        setIsMuted(false)
        setAssistantSpeaking(false)
        endingRef.current = false
        updateState('idle')
        console.info('[VoiceAgent] Session cleanup complete')
      }
    }, 750)
  }

  const startCall = async () => {
    if (stateRef.current !== 'idle' && stateRef.current !== 'error') return
    const generation = generationRef.current + 1
    generationRef.current = generation
    endingRef.current = false
    setErrorMessage('')
    setIsMuted(false)
    updateState('connecting')
    console.info('[VoiceAgent] Creating session')

    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext
      if (!AudioContextClass) throw new Error('This browser does not support voice calls.')

      let stream = null
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          console.warn('[VoiceAgent] Microphone API unavailable; continuing without input')
        } else {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
          })
        }
      } catch (error) {
        console.warn('[VoiceAgent] Microphone permission unavailable:', error.name || 'unknown')
      }
      if (generation !== generationRef.current) return
      streamRef.current = stream
      setHasMic(Boolean(stream))

      const base = VOICE_ENGINE_URL.replace(/\/$/, '')
      const response = await fetch(`${base}/api/agents/${encodeURIComponent(AGENT_ID)}/sessions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agentId: AGENT_ID }),
      })
      if (!response.ok) throw new Error(`Unable to create voice session (HTTP ${response.status}).`)
      const { ticket } = await response.json()
      if (!ticket) throw new Error('The voice service did not return a session ticket.')
      if (generation !== generationRef.current) return
      console.info('[VoiceAgent] Session created')

      const outputContext = new AudioContextClass({ sampleRate: 24000 })
      await outputContext.resume()
      if (generation !== generationRef.current) {
        await outputContext.close()
        return
      }
      outputContextRef.current = outputContext
      const outputAnalyser = outputContext.createAnalyser()
      outputAnalyser.fftSize = 256
      outputAnalyser.smoothingTimeConstant = 0.8
      outputAnalyser.connect(outputContext.destination)
      outputAnalyserRef.current = outputAnalyser
      scheduledTimeRef.current = outputContext.currentTime
      startRingback(generation)

      const protocol = base.startsWith('https') ? 'wss:' : 'ws:'
      const host = base.replace(/^https?:\/\//, '')
      const socket = new WebSocket(`${protocol}//${host}/live?ticket=${encodeURIComponent(ticket)}&agentId=${encodeURIComponent(AGENT_ID)}`)
      socketRef.current = socket

      if (stream) {
        const inputContext = new AudioContextClass({ sampleRate: 16000 })
        await inputContext.resume()
        if (generation !== generationRef.current) {
          await inputContext.close()
          stream.getTracks().forEach((track) => track.stop())
          return
        }
        inputContextRef.current = inputContext
        const source = inputContext.createMediaStreamSource(stream)
        const inputAnalyser = inputContext.createAnalyser()
        inputAnalyser.fftSize = 256
        inputAnalyser.smoothingTimeConstant = 0.8
        source.connect(inputAnalyser)
        inputAnalyserRef.current = inputAnalyser
        const sendAudio = (samples) => {
          if (generation !== generationRef.current || isMuted || socket.readyState !== WebSocket.OPEN) return
          const pcm = floatTo16BitPCM(resampleTo16k(samples, inputContext.sampleRate))
          socket.send(JSON.stringify({ type: 'audio', audio: arrayBufferToBase64(pcm.buffer), mimeType: 'audio/pcm;rate=16000' }))
        }
        const silent = inputContext.createGain()
        silent.gain.value = 0
        if (inputContext.audioWorklet) {
          const module = `data:application/javascript;charset=utf-8,${encodeURIComponent('class Capture extends AudioWorkletProcessor{process(inputs){if(inputs[0]?.[0])this.port.postMessage(inputs[0][0]);return true}}registerProcessor("capture",Capture)')}`
          await inputContext.audioWorklet.addModule(module)
          if (generation !== generationRef.current) {
            await inputContext.close()
            stream.getTracks().forEach((track) => track.stop())
            return
          }
          const node = new AudioWorkletNode(inputContext, 'capture')
          node.port.onmessage = (event) => sendAudio(event.data)
          node.connect(silent).connect(inputContext.destination)
          source.connect(node)
          processorRef.current = node
        } else {
          const processor = inputContext.createScriptProcessor(2048, 1, 1)
          processor.onaudioprocess = (event) => sendAudio(event.inputBuffer.getChannelData(0))
          processor.connect(silent).connect(inputContext.destination)
          source.connect(processor)
          processorRef.current = processor
        }
      }

      socket.onopen = () => {
        if (generation !== generationRef.current) return
        console.info('[VoiceAgent] WebSocket opened; requesting backend greeting once')
        socket.send(JSON.stringify({ type: 'start' }))
      }
      socket.onmessage = (event) => {
        if (generation !== generationRef.current) return
        try {
          if (event.data instanceof ArrayBuffer) {
            playAudio(arrayBufferToBase64(event.data), generation)
            return
          }
          const message = JSON.parse(event.data)
          if (message.type === 'ready') {
            stopCallCues()
            playPickupCue()
            updateState('connected')
            console.info('[VoiceAgent] Session ready; backend owns greeting playback')
          } else if (message.type === 'audio' && message.audio) {
            playAudio(message.audio, generation)
          } else if (message.type === 'interrupted') {
            stopPlayback()
            setAssistantSpeaking(false)
            console.info('[VoiceAgent] Assistant speech interrupted')
          } else if (message.type === 'error') {
            throw new Error(message.message || 'The voice service returned an error.')
          } else if (message.type === 'ended' || message.type === 'call_ended') {
            endCall('server-ended')
          }
        } catch (error) {
          console.error('[VoiceAgent] Voice service message failed:', error.message)
          setErrorMessage(error.message)
          endCall('protocol-error')
        }
      }
      socket.onerror = () => {
        if (generation !== generationRef.current) return
        setErrorMessage('The voice connection failed. Please try again.')
        endCall('socket-error')
      }
      socket.onclose = () => {
        if (generation !== generationRef.current || endingRef.current) return
        setErrorMessage('The voice connection was interrupted.')
        endCall('socket-closed')
      }
    } catch (error) {
      if (generation !== generationRef.current) return
      console.error('[VoiceAgent] Call failed:', error.message)
      setErrorMessage(error.message || 'The voice call could not start.')
      generationRef.current += 1
      releaseResources(false)
      endingRef.current = false
      updateState('error')
    }
  }

  const toggleMute = () => {
    if (!hasMic || stateRef.current !== 'connected') return
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    streamRef.current?.getAudioTracks().forEach((track) => { track.enabled = !nextMuted })
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify({ type: nextMuted ? 'mute' : 'unmute' }))
    }
  }

  useEffect(() => {
    if (callState !== 'connected') return undefined
    const inputData = new Uint8Array(128)
    const outputData = new Uint8Array(128)
    const measure = () => {
      if (inputAnalyserRef.current) {
        inputAnalyserRef.current.getByteTimeDomainData(inputData)
        setInputLevel(Math.min(1, inputData.reduce((sum, value) => sum + Math.abs(value - 128), 0) / inputData.length / 30))
      }
      if (outputAnalyserRef.current) {
        outputAnalyserRef.current.getByteTimeDomainData(outputData)
        setOutputLevel(Math.min(1, outputData.reduce((sum, value) => sum + Math.abs(value - 128), 0) / outputData.length / 30))
      }
      animationFrameRef.current = requestAnimationFrame(measure)
    }
    animationFrameRef.current = requestAnimationFrame(measure)
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current)
    }
  }, [callState])

  useEffect(() => () => {
    generationRef.current += 1
    releaseResources(true)
  }, [])

  const dismissTooltip = () => {
    setShowTooltip(false)
    try { sessionStorage.setItem('automatemind-voice-tooltip-dismissed', 'true') } catch {}
  }

  const level = assistantSpeaking ? outputLevel : inputLevel
  const bars = Array.from({ length: BAR_COUNT }, (_, index) => 4 + ((index * 5) % 8) + Math.round(level * (index % 4 + 5)))
  const isActive = callState === 'connecting' || callState === 'connected' || callState === 'ending' || callState === 'reconnecting'
  const label = callState === 'connecting' ? 'Connecting' : callState === 'connected' ? (assistantSpeaking ? 'Speaking' : 'Listening') : callState

  return (
    <div className={`voice-agent ${isActive ? 'voice-agent--active' : ''}`}>
      {!isActive && showTooltip && (
        <div className="voice-agent__tooltip">
          <button type="button" onClick={dismissTooltip} aria-label="Dismiss voice assistant introduction">×</button>
          Need a hand? Let&apos;s talk.
        </div>
      )}
      {!isActive ? (
        <button type="button" onClick={startCall} className="voice-agent__pill voice-agent__pill--collapsed" aria-label="Start a voice call with AutomateMind" title="Start a voice call">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 4.3 6.9 6a2 2 0 0 0-.3 2.5 16.2 16.2 0 0 0 8.9 8.9 2 2 0 0 0 2.5-.3l1.7-1.7a1.5 1.5 0 0 0 .1-2l-1.8-2.2a1.5 1.5 0 0 0-2-.2l-1.4 1.1a12 12 0 0 1-3.8-3.8l1.1-1.4a1.5 1.5 0 0 0-.2-2L10.6 4.2a1.5 1.5 0 0 0-2-.1Z" /></svg>
        </button>
      ) : (
        <div className="voice-agent__pill voice-agent__pill--active" role="group" aria-label={`Voice call: ${label}`}>
          <button type="button" onClick={toggleMute} disabled={!hasMic || callState !== 'connected'} className={`voice-agent__control voice-agent__mute ${isMuted ? 'voice-agent__control--muted' : ''}`} aria-label={isMuted ? 'Unmute microphone' : 'Mute microphone'} title={isMuted ? 'Unmute microphone' : 'Mute microphone'}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0V5ZM5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" />{isMuted && <path d="m4 4 16 16" />}</svg>
          </button>
          <div className={`voice-agent__waveform ${callState === 'connecting' ? 'voice-agent__waveform--connecting' : ''}`} aria-label={`${label}, audio level ${Math.round(level * 100)} percent`}>
            {bars.map((height, index) => <i key={index} style={{ height: `${height}px` }} />)}
          </div>
          <button type="button" onClick={() => endCall('user-ended')} className="voice-agent__control voice-agent__hangup" aria-label="End voice call" title="End voice call">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.8 14.2c3.9-2.5 8.5-2.5 12.4 0l1.1 1a1.5 1.5 0 0 1 .1 2.1l-1.3 1.4a1.5 1.5 0 0 1-2 .2l-2.5-2a1.5 1.5 0 0 0-1.9 0l-1.4 1.1a1.5 1.5 0 0 1-1.9 0l-3.5-2.7a1.5 1.5 0 0 1-.1-2.3l1-0.8Z" transform="rotate(135 12 12)" /></svg>
          </button>
        </div>
      )}
      {!isActive && errorMessage && <div className="voice-agent__error" role="alert">{errorMessage}<button type="button" onClick={startCall}>Retry</button></div>}
    </div>
  )
}

export default VoiceAgent
