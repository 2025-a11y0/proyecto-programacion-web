// src/pages/local/MiCarta.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIAS } from '../../data/categoriasCarta';

const POR_PAGINA = 5;

// Datos de ejemplo (luego vendrán del backend)
const PRODUCTOS_INICIALES = [
  { id: 1, categoria: 'desayunos', nombre: 'Sándwich de pollo deshilachado', descripcion: 'Pan francés, pollo deshilachado y salsa criolla · 8 min · 3 grupos de opciones', precio: 9.5, disponible: true },
  { id: 2, categoria: 'desayunos', nombre: 'Pan con palta', descripcion: 'Pan ciabatta, palta fuerte y tomate · 6 min · 1 grupo de opciones', precio: 8.5, disponible: true },
  { id: 3, categoria: 'desayunos', nombre: 'Ensalada de frutas', descripcion: 'Papaya, piña, plátano y miel · 5 min', precio: 7.0, disponible: false },
  { id: 4, categoria: 'desayunos', nombre: 'Tostadas con mermelada', descripcion: 'Pan de molde, mermelada de fresa y mantequilla · 4 min', precio: 5.5, disponible: true },
  { id: 5, categoria: 'desayunos', nombre: 'Café pasado', descripcion: 'Café de Chanchamayo, taza de 8 oz · 3 min · 2 grupos de opciones', precio: 3.5, disponible: true },

  { id: 6, categoria: 'sandwiches', nombre: 'Sándwich de pavo', descripcion: 'Pan de molde, pavo, queso y lechuga · 6 min', precio: 8.0, disponible: true },
  { id: 7, categoria: 'sandwiches', nombre: 'Sándwich mixto', descripcion: 'Jamón y queso a la plancha · 5 min', precio: 6.5, disponible: true },
  { id: 8, categoria: 'sandwiches', nombre: 'Triple clásico', descripcion: 'Palta, tomate y huevo · 7 min', precio: 7.5, disponible: false },
  { id: 9, categoria: 'sandwiches', nombre: 'Hamburguesa de la casa', descripcion: 'Carne de res, queso y papas al hilo · 10 min', precio: 12.0, disponible: true },

  { id: 10, categoria: 'menu', nombre: 'Menú ejecutivo', descripcion: 'Entrada, segundo y refresco · 12 min', precio: 12.0, disponible: true },
  { id: 11, categoria: 'menu', nombre: 'Menú light', descripcion: 'Ensalada, plato de fondo ligero y refresco · 12 min', precio: 11.0, disponible: true },

  { id: 12, categoria: 'jugos', nombre: 'Jugo de naranja', descripcion: 'Naranja recién exprimida, vaso de 12 oz · 4 min', precio: 5.0, disponible: true },
  { id: 13, categoria: 'jugos', nombre: 'Limonada frozen', descripcion: 'Limón, hielo y azúcar · 3 min', precio: 5.5, disponible: true },
  { id: 14, categoria: 'jugos', nombre: 'Chicha morada', descripcion: 'Jarra personal · 2 min', precio: 4.0, disponible: false },
  { id: 15, categoria: 'jugos', nombre: 'Emoliente', descripcion: 'Caliente, vaso de 12 oz · 3 min', precio: 3.0, disponible: true },

  { id: 16, categoria: 'snacks', nombre: 'Empanada de carne', descripcion: 'Horneada, porción individual · 4 min', precio: 4.5, disponible: true },
  { id: 17, categoria: 'snacks', nombre: 'Keke de zanahoria', descripcion: 'Porción individual · 2 min', precio: 3.5, disponible: true },

  { id: 18, categoria: 'postres', nombre: 'Gelatina de fresa', descripcion: 'Vaso de 6 oz · 1 min', precio: 3.0, disponible: true },
];

export default function MiCarta() {
  const navigate = useNavigate();
  const [productos, setProductos] = useState(PRODUCTOS_INICIALES);
  const [categoriaId, setCategoriaId] = useState('desayunos');
  const [busqueda, setBusqueda] = useState('');
  const [filtro, setFiltro] = useState('todas'); // todas | disponibles | agotados
  const [pagina, setPagina] = useState(1);

  const categoria = CATEGORIAS.find((c) => c.id === categoriaId);
  const conteo = (id) => productos.filter((p) => p.categoria === id).length;
  const totalAgotados = productos.filter((p) => !p.disponible).length;

  // productos de la categoría activa, aplicando buscador y filtro
  const deLaCategoria = productos.filter((p) => p.categoria === categoriaId);
  const filtrados = deLaCategoria.filter((p) => {
    const texto = `${p.nombre} ${p.descripcion}`.toLowerCase();
    const coincideTexto = texto.includes(busqueda.trim().toLowerCase());
    const coincideDisp =
      filtro === 'todas' || (filtro === 'disponibles' ? p.disponible : !p.disponible);
    return coincideTexto && coincideDisp;
  });

  // paginación
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const paginaActual = Math.min(pagina, totalPaginas);
  const visibles = filtrados.slice(
    (paginaActual - 1) * POR_PAGINA,
    paginaActual * POR_PAGINA
  );

  const elegirCategoria = (id) => {
    setCategoriaId(id);
    setBusqueda('');
    setFiltro('todas');
    setPagina(1);
  };

  const quitar = (producto) => {
    if (window.confirm(`¿Quitar "${producto.nombre}" de tu carta?`)) {
      setProductos((prev) => prev.filter((p) => p.id !== producto.id));
    }
  };

  const editar = (producto) => {
    console.log('Editar producto:', producto); // luego abrirá el formulario de edición
  };

  // Recibe el producto del formulario y lo agrega a la lista
  const agregar = (nuevo) => {
    setProductos((prev) => [...prev, { ...nuevo, id: Date.now() }]);
    setCategoriaId(nuevo.categoria); // te deja viendo la categoría donde lo guardaste
    setBusqueda('');
    setFiltro('todas');
    setPagina(1);
    setCreando(false);
  };

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">Carta › Mi carta › {categoria.nombre}</div>
          <h1 className="page-title">Mi carta</h1>
          <p className="page-sub">
            {productos.length} productos en {CATEGORIAS.length} categorías · {totalAgotados} agotados hoy
          </p>
        </div>

        <div className="page-actions">
          <button type="button" className="hor-btn ghost">Nueva categoría</button>
          <button
            type="button"
            className="hor-btn primary"
            onClick={() => navigate('/local/carta/nuevo')}
          >
            Nuevo producto
          </button>
        </div>
      </div>

      <div className="carta-layout">
        {/* ---------- CATEGORÍAS ---------- */}
        <div className="cat-list">
          {CATEGORIAS.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`cat-item ${c.id === categoriaId ? 'active' : ''}`}
              onClick={() => elegirCategoria(c.id)}
            >
              <span>{c.nombre}</span>
              <span className="cat-count">{conteo(c.id)}</span>
            </button>
          ))}
        </div>

        {/* ---------- PRODUCTOS ---------- */}
        <div>
          <div className="carta-toolbar">
            <input
              type="text"
              className="carta-search"
              placeholder="Buscar producto en mi carta..."
              value={busqueda}
              onChange={(e) => {
                setBusqueda(e.target.value);
                setPagina(1);
              }}
            />
            <select
              className="carta-select"
              value={filtro}
              onChange={(e) => {
                setFiltro(e.target.value);
                setPagina(1);
              }}
            >
              <option value="todas">Disponibilidad: todas</option>
              <option value="disponibles">Disponibilidad: disponibles</option>
              <option value="agotados">Disponibilidad: agotados</option>
            </select>
          </div>

          {visibles.map((p) => (
            <div key={p.id} className={`prod-card ${p.disponible ? '' : 'agotado'}`}>
              {p.foto ? (
                <img src={p.foto} alt="" className="prod-thumb" style={{ objectFit: 'cover' }} />
              ) : (
                <div className="stripe prod-thumb"></div>
              )}

              <div>
                <div className="prod-nombre">{p.nombre}</div>
                <div className="prod-desc">{p.descripcion}</div>
              </div>

              <span className={`estado-badge ${p.disponible ? 'disp' : 'agot'}`}>
                {p.disponible ? 'Disponible' : 'Agotado'}
              </span>

              <span className="prod-precio">S/ {p.precio.toFixed(2)}</span>

              <div className="prod-acciones">
                <button type="button" className="link-accion" onClick={() => editar(p)}>Editar</button>
                <button type="button" className="link-accion" onClick={() => quitar(p)}>Quitar</button>
              </div>
            </div>
          ))}

          {/* categoría sin productos */}
          {deLaCategoria.length === 0 && (
            <div className="carta-vacio">
              <strong>Esta categoría todavía no tiene productos.</strong>
              <span>Usa «Nuevo producto» para agregar el primero a «{categoria.nombre}».</span>
            </div>
          )}

          {/* hay productos, pero el buscador/filtro no encuentra ninguno */}
          {deLaCategoria.length > 0 && filtrados.length === 0 && (
            <div className="carta-vacio">
              <strong>Ningún producto coincide con tu búsqueda.</strong>
              <span>Prueba con otro nombre o cambia el filtro de disponibilidad.</span>
            </div>
          )}

          {filtrados.length > 0 && (
            <div className="carta-pie">
              <span>
                Mostrando los {visibles.length} productos de «{categoria.nombre}»
              </span>

              <div className="paginacion">
                <button
                  type="button"
                  className="pag-btn"
                  disabled={paginaActual === 1}
                  onClick={() => setPagina(paginaActual - 1)}
                >
                  ‹
                </button>

                {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`pag-btn ${n === paginaActual ? 'active' : ''}`}
                    onClick={() => setPagina(n)}
                  >
                    {n}
                  </button>
                ))}

                <button
                  type="button"
                  className="pag-btn"
                  disabled={paginaActual === totalPaginas}
                  onClick={() => setPagina(paginaActual + 1)}
                >
                  ›
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}