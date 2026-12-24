// Automated Scroll Performance Benchmark for controlled A/B testing
if (typeof window !== 'undefined' && window.location.search.includes('benchmark=1')) {
  window.addEventListener('load', () => {
    setTimeout(runScrollBenchmark, 800)
  })
}

export function runScrollBenchmark(callback) {
  const duration = 3500
  const maxScroll = Math.max(
    document.documentElement.scrollHeight - window.innerHeight,
    1
  )
  window.scrollTo(0, 0)

  let startTime = 0
  let lastTime = 0
  let frames = 0
  let slowFrames20 = 0
  let slowFrames50 = 0
  let maxFrameTime = 0

  function step(now) {
    if (!startTime) {
      startTime = now
      lastTime = now
      requestAnimationFrame(step)
      return
    }

    frames++
    const delta = now - lastTime
    lastTime = now

    if (delta > maxFrameTime) maxFrameTime = delta
    if (delta > 20) slowFrames20++
    if (delta > 50) slowFrames50++

    const elapsed = now - startTime
    const progress = Math.min(elapsed / duration, 1)
    // Smooth cosine ease
    const ease = 0.5 - Math.cos(progress * Math.PI) / 2
    window.scrollTo(0, ease * maxScroll)

    if (elapsed < duration) {
      requestAnimationFrame(step)
    } else {
      const totalTime = now - startTime
      const avgFps = parseFloat((frames / (totalTime / 1000)).toFixed(1))
      const results = {
        viewport: `${window.innerWidth}x${window.innerHeight}`,
        device: window.innerWidth <= 600 ? 'Mobile' : 'Desktop',
        totalTimeMs: parseFloat(totalTime.toFixed(1)),
        frames,
        avgFps,
        maxFrameTimeMs: parseFloat(maxFrameTime.toFixed(1)),
        slowFrames20,
        slowFrames20Pct: parseFloat(((slowFrames20 / frames) * 100).toFixed(1)),
        slowFrames50,
        slowFrames50Pct: parseFloat(((slowFrames50 / frames) * 100).toFixed(1)),
      }

      window.__benchmarkResults = results
      console.log('=== SCROLL BENCHMARK RESULT ===', results)

      let box = document.getElementById('benchmark-results')
      if (!box) {
        box = document.createElement('div')
        box.id = 'benchmark-results'
        box.style.cssText =
          'position:fixed;top:12px;right:12px;z-index:999999;background:#102A3A;color:#fff;border:2px solid #B8863B;padding:12px 16px;border-radius:10px;font-family:monospace;font-size:13px;line-height:1.4;box-shadow:0 8px 24px rgba(0,0,0,0.4);max-width:320px;pointer-events:none;'
        document.body.appendChild(box)
      }
      box.dataset.results = JSON.stringify(results)
      box.innerHTML = `
        <strong style="color:#B8863B;display:block;margin-bottom:6px;">BENCHMARK: ${results.device} (${results.viewport})</strong>
        Avg FPS: <strong>${results.avgFps}</strong><br/>
        Max Frame: <strong>${results.maxFrameTimeMs}ms</strong><br/>
        Frames &gt; 20ms: <strong>${results.slowFrames20} (${results.slowFrames20Pct}%)</strong><br/>
        Frames &gt; 50ms: <strong>${results.slowFrames50} (${results.slowFrames50Pct}%)</strong><br/>
        Total Frames: <strong>${results.frames}</strong>
      `

      if (callback) callback(results)
    }
  }

  requestAnimationFrame(step)
}

if (typeof window !== 'undefined') {
  window.__runScrollBenchmark = runScrollBenchmark
}
