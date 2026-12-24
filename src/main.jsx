import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './theme.css'
import './components/sections/SolutionsPageRedesign.css'
import './benchmark.js'
import { signalAppReady } from './loaderBridge'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

signalAppReady()
