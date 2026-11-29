import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router';

async function anebleMocking() {
  if (!import.meta.env.DEV) return;
  const { worker } = await import('./mocks/browser.js')
  return worker.start({ onUnhandledRequest: 'bypass' })
}

anebleMocking().finally(() => {
  createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      <StrictMode>
        <App />
      </StrictMode>
    </BrowserRouter>
  )
})
