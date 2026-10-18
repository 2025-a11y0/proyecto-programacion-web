// src/entries/comensal/comensal.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import SeccionPendiente from '../../pages/comensal/SeccionPendiente'
import { SECCIONES_COMENSAL, rutaComensal } from '../../routes/comensalRoutes'
import './comensal.css'

import 'bootstrap/dist/css/bootstrap.min.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '../web/web.css'

const PREFIJO = '/comensal/';
const rel = (ruta) => ruta.slice(PREFIJO.length);

// Pantallas ya construidas: { idDeLaSeccion: <Componente /> }.
// Las que no estén aquí muestran SeccionPendiente.
// Ejemplo: locales: <ListadoLocales />,
const PANTALLAS = {
};

function NotFound() {
  return (
    <div className="container py-5 text-center">
      <h1 className="h3">Página no encontrada</h1>
      <p>
        El enlace no existe o la página fue retirada.
      </p>
      <a href={rutaComensal('locales')} className="btn btn-success">
        Volver a los locales
      </a>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/comensal">
        <Route index element={<Navigate to={rutaComensal('locales')} replace />} />
        {SECCIONES_COMENSAL.map(item => (
          <Route
            key={item.id}
            path={rel(item.ruta)}
            element={PANTALLAS[item.id] || <SeccionPendiente titulo={item.titulo} />}
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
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