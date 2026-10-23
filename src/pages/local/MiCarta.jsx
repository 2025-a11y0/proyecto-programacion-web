// src/pages/local/MiCarta.jsx
import { useLocalActivo } from '../../data/estadoLocal';
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useProductos, quitarProducto, retirarProducto, reponerProducto } from '../../data/productosCarta';
import { rutaLocal } from '../../routes/localRoutes';
import {
  useCategorias, agregarCategoria, renombrarCategoria,
  eliminarCategoria, validarNombreCategoria,
} from '../../data/categoriasCarta';
import ModalConfirmar from '../../widgets/ModalConfirmar';
import { mostrarAviso } from '../../widgets/Avisos';

const POR_PAGINA = 5;

export default function MiCarta() {
  const navigate = useNavigate();
  const { state } = useLocation(); // NuevoProducto indica qué categoría mostrar al volver

  const idLocal = useLocalActivo();
  const productos = useProductos(idLocal);

  const categorias = useCategorias(idLocal);
  const [categoriaId, setCategoriaId] = useState(state?.categoria ?? 'desayunos');
  const [busqueda, setBusqueda] = useState('');
  const [filtro, setFiltro] = useState('todas'); // todas | disponibles | agotados | retirados
  const [pagina, setPagina] = useState(1);
  const [editorCat, setEditorCat] = useState(null); // null | { modo: 'nueva' | 'editar', nombre }
  const [errorCat, setErrorCat] = useState('');
  const [confirmar, setConfirmar] = useState(null); // { titulo, texto, boton, peligro, onSi }

  // si la categoría activa ya no existe (se eliminó), se usa la primera
  const categoria = categorias.find((c) => c.id === categoriaId) ?? categorias[0];
  const conteo = (id) => productos.filter((p) => p.categoria === id).length;
  const totalAgotados = productos.filter((p) => !p.disponible && !p.retirado).length;
  const totalRetirados = productos.filter((p) => p.retirado).length;

  // productos de la categoría activa, aplicando buscador y filtro
  const deLaCategoria = productos.filter((p) => p.categoria === categoria.id);
  const filtrados = deLaCategoria.filter((p) => {
    const texto = `${p.nombre} ${p.descripcion}`.toLowerCase();
    const coincideTexto = texto.includes(busqueda.trim().toLowerCase());
    const coincideDisp =
      filtro === 'todas' ||
      (filtro === 'disponibles' && p.disponible && !p.retirado) ||
      (filtro === 'agotados' && !p.disponible && !p.retirado) ||
      (filtro === 'retirados' && p.retirado);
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

  /* ---------- categorías: crear, renombrar, eliminar ---------- */
  const abrirNueva = () => { setEditorCat({ modo: 'nueva', nombre: '' }); setErrorCat(''); };
  const abrirEditar = () => { setEditorCat({ modo: 'editar', nombre: categoria.nombre }); setErrorCat(''); };

  const guardarCategoria = () => {
    const idActual = editorCat.modo === 'editar' ? categoria.id : null;

    const error = validarNombreCategoria(editorCat.nombre, idActual, idLocal);

    if (error) return setErrorCat(error);
    if (editorCat.modo === 'nueva') {
      elegirCategoria(agregarCategoria(editorCat.nombre, idLocal));
      mostrarAviso(`Categoría «${editorCat.nombre.trim()}» creada.`);
    } else {
      renombrarCategoria(categoria.id, editorCat.nombre, idLocal);
      mostrarAviso(`La categoría ahora se llama «${editorCat.nombre.trim()}».`);
    }
    setEditorCat(null);
  };

  const borrarCategoria = () => setConfirmar({
    titulo: `Eliminar la categoría «${categoria.nombre}»`,
    texto: 'Solo se puede eliminar si no tiene productos. Esta acción no se puede deshacer.',
    boton: 'Eliminar categoría',
    peligro: true,
    onSi: () => {
      const siguiente = categorias.find((c) => c.id !== categoria.id);

      const motivo = eliminarCategoria(categoria.id, idLocal);

      if (motivo) return mostrarAviso(motivo, 'error');
      elegirCategoria(siguiente.id);
      mostrarAviso(`Categoría «${categoria.nombre}» eliminada.`);
    },
  });

  /* ---------- productos ---------- */
  const quitar = (producto) => setConfirmar({
    titulo: `Quitar «${producto.nombre}» de tu carta`,
    texto: 'Se elimina del todo, con su foto y sus opciones. Si solo quieres ocultarlo por un tiempo, usa «Retirar».',
    boton: 'Quitar producto',
    peligro: true,
    onSi: () => {
      quitarProducto(producto.id);
      mostrarAviso(`«${producto.nombre}» se quitó de tu carta.`);
    },
  });

  // Retirar: deja de verlo el comensal, pero el producto se conserva y se puede reponer
  const alternarRetiro = (producto) => {
    if (producto.retirado) {
      reponerProducto(producto.id);
      mostrarAviso(`«${producto.nombre}» volvió a tu carta.`);
      return;
    }
    setConfirmar({
      titulo: `Retirar «${producto.nombre}» de la carta`,
      texto: 'El comensal dejará de verlo. Lo conservas aquí con su foto y sus opciones y puedes reponerlo cuando quieras.',
      boton: 'Retirar de la carta',
      onSi: () => {
        retirarProducto(producto.id);
        mostrarAviso(`«${producto.nombre}» se retiró de la carta.`);
      },
    });
  };

  const editar = (producto) => {
    navigate(`/local/carta/${producto.id}/editar`, { state: { categoriaInicial: categoria.id } });
  };

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">Carta › Mi carta › {categoria.nombre}</div>
          <h1 className="page-title">Mi carta</h1>
          <p className="page-sub">
            {productos.length} productos en {categorias.length} categorías · {totalAgotados} agotados hoy · {totalRetirados} retirados
          </p>
        </div>

        <div className="page-actions">
          <button type="button" className="hor-btn ghost" onClick={abrirNueva}>Nueva categoría</button>
          <button
            type="button"
            className="hor-btn primary"
            onClick={() => navigate('/local/carta/nuevo', { state: { categoriaInicial: categoria.id } })}
          >
            Nuevo producto
          </button>
        </div>
      </div>

      <div className="carta-layout">
        {/* ---------- CATEGORÍAS ---------- */}
        <div>
          <div className="cat-list">
            {categorias.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`cat-item ${c.id === categoria.id ? 'active' : ''}`}
                onClick={() => elegirCategoria(c.id)}
              >
                <span>{c.nombre}</span>
                <span className="cat-count">{conteo(c.id)}</span>
              </button>
            ))}
          </div>

          {editorCat ? (
            <div className="cat-editor">
              <label className="sr-only" htmlFor="cat-nombre">Nombre de la categoría</label>
              <input
                id="cat-nombre"
                className={`hor-input ${errorCat ? 'error' : ''}`}
                value={editorCat.nombre}
                maxLength={30}
                autoFocus
                placeholder="Nombre de la categoría"
                onChange={(e) => { setEditorCat({ ...editorCat, nombre: e.target.value }); setErrorCat(''); }}
                onKeyDown={(e) => e.key === 'Enter' && guardarCategoria()}
              />
              {errorCat && <p className="np-error" role="alert">{errorCat}</p>}
              <div className="cat-editor-botones">
                <button type="button" className="hor-btn ghost" onClick={() => setEditorCat(null)}>Cancelar</button>
                <button type="button" className="hor-btn primary" onClick={guardarCategoria}>
                  {editorCat.modo === 'nueva' ? 'Crear categoría' : 'Guardar nombre'}
                </button>
              </div>
            </div>
          ) : (
            <div className="cat-editor-botones">
              <button type="button" className="link-accion" onClick={abrirEditar}>Renombrar «{categoria.nombre}»</button>
              <button type="button" className="link-accion" onClick={borrarCategoria}>Eliminar</button>
            </div>
          )}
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
              <option value="retirados">Disponibilidad: retirados</option>
            </select>
          </div>

          {visibles.map((p) => (
            <div key={p.id} className={`prod-card ${p.disponible && !p.retirado ? '' : 'agotado'}`}>
              {p.foto ? (
                <img src={p.foto} alt="" className="prod-thumb" style={{ objectFit: 'cover' }} />
              ) : (
                <div className="stripe prod-thumb"></div>
              )}

              <div>
                <div className="prod-nombre">{p.nombre}</div>
                <div className="prod-desc">{p.descripcion}</div>
              </div>

              <span className={`estado-badge ${p.retirado ? 'ret' : p.disponible ? 'disp' : 'agot'}`}>
                {p.retirado ? 'Retirado' : p.disponible ? 'Disponible' : 'Agotado'}
              </span>

              <span className="prod-precio">S/ {p.precio.toFixed(2)}</span>

              <div className="prod-acciones">
                <button type="button" className="link-accion" onClick={() => editar(p)}>Editar</button>
                <button
                  type="button"
                  className="link-accion"
                  onClick={() => navigate(rutaLocal('opciones'), { state: { productoId: p.id } })}
                >
                  Opciones
                </button>
                <button type="button" className="link-accion" onClick={() => alternarRetiro(p)}>
                  {p.retirado ? 'Reponer' : 'Retirar'}
                </button>
                <button type="button" className="link-accion" onClick={() => quitar(p)}>Quitar</button>
              </div>
            </div>
          ))}

          {/* categoría sin productos */}
          {deLaCategoria.length === 0 && (
            <div className="carta-vacio">
              <strong>La categoría «{categoria.nombre}» aún no tiene productos</strong>
              <span>Agrega el primero para que aparezca en la carta que ve el comensal.</span>
              <button
                type="button"
                className="hor-btn primary"
                style={{ marginTop: 12 }}
                onClick={() => navigate('/local/carta/nuevo', { state: { categoriaInicial: categoria.id } })}
              >
                Agregar producto a {categoria.nombre}
              </button>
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

      {confirmar && (
        <ModalConfirmar
          titulo={confirmar.titulo}
          texto={confirmar.texto}
          boton={confirmar.boton}
          peligro={confirmar.peligro}
          onCancelar={() => setConfirmar(null)}
          onConfirmar={() => { confirmar.onSi(); setConfirmar(null); }}
        />
      )}
    </>
  );
}