// Entry point for /styleguide. Only the dev server uses it (see vite.config.js).
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Styleguide from './pages/Styleguide'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Styleguide />
  </StrictMode>,
)
