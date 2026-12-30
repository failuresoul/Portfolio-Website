import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './index.css'
import App from './App.jsx'

// index.html has a title and description for visitors without JavaScript; from here on each page sets its own
document.head.querySelectorAll('title, meta[name="description"]').forEach((element) => element.remove())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
