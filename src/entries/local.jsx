// src/entries/web.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import 'bootstrap/dist/css/bootstrap.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './web.css'

function NotFound() {
  return (
    <div className="container py-5 text-center">
      <h1 className="h3">Página no encontrada</h1>
      <p>
        El enlace no existe o la página fue retirada.
      </p>
      <a href="/" className="btn btn-success">
        Volver al inicio
      </a>
    </div>
  )
}

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <main className="flex-grow-1">
        <Routes>
          {/* Aquí se agregarán las pantallas React de tus compañeros */}
          {/* Ejemplo: /locales, /carrito, etc. */}

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

const container = document.getElementById('root')

if (container) {
  ReactDOM.createRoot(container).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  )
}