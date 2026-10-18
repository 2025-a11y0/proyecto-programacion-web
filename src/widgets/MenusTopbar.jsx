// src/widgets/MenusTopbar.jsx
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Misma ruta de cierre de sesión que usa el panel del comensal (enlace GET).
const URL_LOGOUT = '/sign-out';
const RUTA_PERFIL = '/local/perfil';

const ESTADOS_LOCAL = [
  { id: 'abierto', texto: 'Abierto', desc: 'Recibes pedidos con normalidad' },
  { id: 'suspendido', texto: 'Suspendido', desc: 'Pausa la recepción de pedidos nuevos' },
  { id: 'cerrado', texto: 'Cerrado', desc: 'No recibes pedidos' },
];

const CLAVE = 'campuspide.estadoLocal';

// Datos de ejemplo: luego vendrán de la base de datos.
const LOCALES = [
  { id: 1, nombre: 'Cafetería Central', abierto: true },
  { id: 2, nombre: 'Sanguchería pabellón E', abierto: true },
  { id: 3, nombre: 'Café de Biblioteca', abierto: true },
  { id: 4, nombre: 'Juguería La Fuente', abierto: false },
];
const CLAVE_LOCAL = 'campuspide.localActivo';

// Cierra el menú con clic fuera o con Escape.
function useMenu() {
  const [abierto, setAbierto] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!abierto) return undefined;
    const fuera = (e) => ref.current && !ref.current.contains(e.target) && setAbierto(false);
    const esc = (e) => e.key === 'Escape' && setAbierto(false);
    document.addEventListener('mousedown', fuera);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', fuera); document.removeEventListener('keydown', esc); };
  }, [abierto]);
  return { abierto, setAbierto, ref };
}

export function SelectorLocal() {
  const { abierto, setAbierto, ref } = useMenu();
  const [localId, setLocalId] = useState(() => {
    try { return Number(localStorage.getItem(CLAVE_LOCAL)) || LOCALES[0].id; } catch { return LOCALES[0].id; }
  });
  const actual = LOCALES.find((l) => l.id === localId) || LOCALES[0];

  const elegir = (id) => {
    setLocalId(id);
    setAbierto(false);
    try { localStorage.setItem(CLAVE_LOCAL, String(id)); } catch { /* sin almacenamiento */ }
    // TODO: cuando exista la API, cargar aquí los datos del local elegido.
  };

  return (
    <div className="tb-wrap" ref={ref}>
      <button type="button" className="selector" aria-haspopup="menu" aria-expanded={abierto}
        onClick={() => setAbierto(!abierto)}>
        <span className="square"></span>
        {actual.nombre}
        <span className="caret"></span>
      </button>
      {abierto && (
        <div className="tb-menu tb-menu-izq" role="menu">
          {LOCALES.map((l) => (
            <button key={l.id} type="button" role="menuitemradio" aria-checked={l.id === localId}
              className={`tb-item ${l.id === localId ? 'sel' : ''}`} onClick={() => elegir(l.id)}>
              <span className={`tb-punto ${l.abierto ? 'abierto' : 'cerrado'}`} />
              <span><strong>{l.nombre}</strong><small>{l.abierto ? 'Abierto' : 'Cerrado'}</small></span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function EstadoLocal() {
  const { abierto, setAbierto, ref } = useMenu();
  const [estado, setEstado] = useState(() => {
    try { return localStorage.getItem(CLAVE) || 'abierto'; } catch { return 'abierto'; }
  });
  const actual = ESTADOS_LOCAL.find((e) => e.id === estado) || ESTADOS_LOCAL[0];

  const elegir = (id) => {
    setEstado(id);
    setAbierto(false);
    try { localStorage.setItem(CLAVE, id); } catch { /* sin almacenamiento */ }
    // TODO: cuando exista la API, avisar al servidor aquí:
    // fetch('/api/local/estado', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ estado: id }) });
  };

  return (
    <div className="tb-wrap" ref={ref}>
      <button type="button" className={`status-btn ${estado}`} aria-haspopup="menu" aria-expanded={abierto}
        onClick={() => setAbierto(!abierto)}>
        {actual.texto}<span className="caret" />
      </button>
      {abierto && (
        <div className="tb-menu" role="menu">
          {ESTADOS_LOCAL.map((e) => (
            <button key={e.id} type="button" role="menuitemradio" aria-checked={e.id === estado}
              className={`tb-item ${e.id === estado ? 'sel' : ''}`} onClick={() => elegir(e.id)}>
              <span className={`tb-punto ${e.id}`} />
              <span><strong>{e.texto}</strong><small>{e.desc}</small></span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function MenuUsuario() {
  const navigate = useNavigate();
  const { abierto, setAbierto, ref } = useMenu();

  // El servidor cierra la sesión y redirige al login por su cuenta.
  const cerrarSesion = () => { window.location.href = URL_LOGOUT; };

  return (
    <div className="tb-wrap" ref={ref}>
      <button type="button" className="user-pill" aria-haspopup="menu" aria-expanded={abierto}
        onClick={() => setAbierto(!abierto)}>
        <span className="avatar">CC</span>Encargado<span className="caret" />
      </button>
      {abierto && (
        <div className="tb-menu" role="menu">
          <button type="button" role="menuitem" className="tb-item" onClick={() => { setAbierto(false); navigate(RUTA_PERFIL); }}>
            <span><strong>Perfil del local</strong></span>
          </button>
          <button type="button" role="menuitem" className="tb-item peligro" onClick={cerrarSesion}>
            <span><strong>Cerrar sesión</strong></span>
          </button>
        </div>
      )}
    </div>
  );
}


