import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // INI YANG SEBELUMNYA KURANG
import App from './App.jsx'
import './index.css' // Pastikan CSS Tailwind diimport

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Aplikasi WAJIB dibungkus BrowserRouter agar routing jalan */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)