// src/entries/web/web.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SeccionPendiente from '../../pages/web/SeccionPendiente'
import { SECCIONES_WEB } from '../../routes/webRoutes'

import 'bootstrap/dist/css/bootstrap.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './web.css'

// Pantallas ya construidas: { idDeLaSeccion: <Componente /> }.
// Las que no estén aquí muestran SeccionPendiente.
// Ejemplo: locales: <ListadoLocales soloLectura />,
const PANTALLAS = {
};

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
    <Routes>
      {SECCIONES_WEB.map(item => (
        <Route
          key={item.id}
          path={item.ruta}
          element={PANTALLAS[item.id] || <SeccionPendiente titulo={item.titulo} />}
        />
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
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