import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/fonts.css'
import './styles/tokens.css'
import './styles/base.css'
import App from './App.jsx'

// The HTML of each route already has its title and tags; from here on PageMeta.jsx sets them
document.head.querySelectorAll('[data-page]').forEach((element) => element.remove())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
