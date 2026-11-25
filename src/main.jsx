import React,{ StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// animate.css removed (M-20 FIX): was only used for 2 SweetAlert animations.
// Use Tailwind keyframes or CSS animations instead.
import App from './app/App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
