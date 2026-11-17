import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

// Liga o estado inicial das animações de entrada só se o navegador consegue revelá-las.
if ('IntersectionObserver' in window) document.documentElement.classList.add('reveal-on')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
