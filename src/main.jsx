import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

async function anebleMocking() {
  if (!import.meta.env.DEV) return;
  const { worker } = await import('./mocks/browser.js')
  return worker.start()
}

anebleMocking().then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
