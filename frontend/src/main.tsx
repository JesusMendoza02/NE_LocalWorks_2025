import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx' // <-- Importa tu App.tsx
import './styles/globals.css' // <-- Importa tu CSS global

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)