import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// load Bootstrap first so Tailwind (imported in index.css) can override when needed
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
