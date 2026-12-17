import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import Demo from './LaundryDemo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
)
