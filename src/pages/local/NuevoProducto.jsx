// src/pages/local/NuevoProducto.jsx
import React, { useState, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CATEGORIAS } from '../../data/categoriasCarta';

const PRECIO_MIN = 3.5;
const PRECIO_MAX = 18;
const MAX_DESC = 160;
const LADO_MIN = 800; // la foto debe ser cuadrada, mínimo 800 × 800 px

export default function NuevoProducto() {
  const navigate = useNavigate();
  const location = useLocation();

  const categoriaInicial = location.state?.categoriaInicial ?? 'desayunos';
  const categorias = CATEGORIAS;

  const onCancelar = () => navigate('/local/carta');
  
  const inputFoto = useRef(null);

  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    categoria: categoriaInicial ?? categorias[0].id,
    precio: '',
    tiempo: '5',
    disponible: 'si',
  });
  const [foto, setFoto] = useState(null);
  const [errorFoto, setErrorFoto] = useState('');
  const [intentoGuardar, setIntentoGuardar] = useState(false);

  const cambiar = (campo, valor) => setForm((prev) => ({ ...prev, [campo]: valor }));

  /* ---------- validaciones ---------- */
  const precioNum = parseFloat(form.precio.replace(',', '.'));
  const tiempoNum = parseInt(form.tiempo, 10);

  const errores = {
    nombre: form.nombre.trim() === '' ? 'Escribe el nombre del producto.' : '',
    precio:
      isNaN(precioNum) || precioNum < PRECIO_MIN || precioNum > PRECIO_MAX
        ? `Ingresa un precio entre S/ ${PRECIO_MIN.toFixed(2)} y S/ ${PRECIO_MAX.toFixed(2)}.`
        : '',
    tiempo:
      isNaN(tiempoNum) || tiempoNum < 1 || tiempoNum > 60
        ? 'Indica un tiempo entre 1 y 60 minutos.'
        : '',
  };
  const hayErrores = Object.values(errores).some(Boolean);
  const mostrar = (campo) => (intentoGuardar ? errores[campo] : '');

  /* ---------- fotografía ---------- */
  const elegirFoto = (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;

    if (!archivo.type.startsWith('image/')) {
      setErrorFoto('El archivo debe ser una imagen.');
      return;
    }

    const url = URL.createObjectURL(archivo);
    const img = new Image();
    img.onload = () => {
      const cuadrada = img.naturalWidth === img.naturalHeight;
      if (!cuadrada || img.naturalWidth < LADO_MIN) {
        setErrorFoto(`La imagen debe ser cuadrada y de al menos ${LADO_MIN} × ${LADO_MIN} px.`);
        URL.revokeObjectURL(url);
        return;
      }
      setErrorFoto('');
      setFoto(url);
    };
    img.src = url;
  };

  /* ---------- guardar ---------- */
  const guardar = () => {
    setIntentoGuardar(true);
    if (hayErrores) return;

    const descripcion = form.descripcion.trim();
    onGuardar({
      categoria: form.categoria,
      nombre: form.nombre.trim(),
      descripcion: `${descripcion ? descripcion + ' · ' : ''}${tiempoNum} min`,
      precio: precioNum,
      disponible: form.disponible === 'si',
      foto,
    });
  };

  /* ---------- vista previa ---------- */
  const nombrePrev = form.nombre.trim() || 'Nombre del producto';
  const descPrev = form.descripcion.trim() || 'La descripción aparecerá aquí.';
  const precioPrev = isNaN(precioNum) ? '0.00' : precioNum.toFixed(2);

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">
            Carta ›{' '}
            <button type="button" className="crumb-link" onClick={onCancelar}>Mi carta</button>
            {' '}› Nuevo producto
          </div>
          <h1 className="page-title">Nuevo producto</h1>
        </div>
      </div>

      <div className="card card-body np-card">
        <div className="np-layout">
          {/* ---------- FORMULARIO ---------- */}
          <div className="np-form">
            <label className="np-label">NOMBRE DEL PRODUCTO</label>
            <input
              type="text"
              className={`np-input ${mostrar('nombre') ? 'error' : ''}`}
              value={form.nombre}
              onChange={(e) => cambiar('nombre', e.target.value)}
              placeholder="Ej. Jugo surtido"
            />
            {mostrar('nombre') && <p className="np-error">{errores.nombre}</p>}

            <label className="np-label">DESCRIPCIÓN</label>
            <textarea
              className="np-input"
              rows={4}
              maxLength={MAX_DESC}
              value={form.descripcion}
              onChange={(e) => cambiar('descripcion', e.target.value)}
              placeholder="Ej. Papaya, plátano y naranja licuados al momento. Vaso de 16 oz."
            />
            <p className="np-hint">
              Menciona los ingredientes y el tamaño. Máximo {MAX_DESC} caracteres.
              Van {form.descripcion.length}.
            </p>

            <div className="np-row">
              <div>
                <label className="np-label">CATEGORÍA</label>
                <select
                  className="np-input"
                  value={form.categoria}
                  onChange={(e) => cambiar('categoria', e.target.value)}
                >
                  {categorias.map((c) => (
                    <option key={c.id} value={c.id}>{c.nombre}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="np-label">PRECIO (S/)</label>
                <input
                  type="text"
                  inputMode="decimal"
                  className={`np-input ${mostrar('precio') ? 'error' : ''}`}
                  value={form.precio}
                  onChange={(e) => cambiar('precio', e.target.value.replace(/[^\d.,]/g, ''))}
                  placeholder="6.50"
                />
                {mostrar('precio') ? (
                  <p className="np-error">{errores.precio}</p>
                ) : (
                  <p className="np-hint">
                    Entre S/ {PRECIO_MIN.toFixed(2)} y S/ {PRECIO_MAX.toFixed(2)}.
                  </p>
                )}
              </div>
            </div>

            <div className="np-row">
              <div>
                <label className="np-label">TIEMPO DE PREPARACIÓN (MIN)</label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  className={`np-input ${mostrar('tiempo') ? 'error' : ''}`}
                  value={form.tiempo}
                  onChange={(e) => cambiar('tiempo', e.target.value)}
                />
                {mostrar('tiempo') && <p className="np-error">{errores.tiempo}</p>}
              </div>

              <div>
                <label className="np-label">DISPONIBILIDAD</label>
                <select
                  className="np-input"
                  value={form.disponible}
                  onChange={(e) => cambiar('disponible', e.target.value)}
                >
                  <option value="si">Disponible</option>
                  <option value="no">Agotado</option>
                </select>
              </div>
            </div>

            <label className="np-label">FOTOGRAFÍA DEL PRODUCTO</label>
            <div className="np-foto-row">
              {foto ? (
                <img src={foto} alt="Vista previa" className="np-foto-mini" />
              ) : (
                <div className="stripe np-foto-mini">foto 1:1</div>
              )}

              <div>
                <button type="button" className="np-btn-foto" onClick={() => inputFoto.current.click()}>
                  {foto ? 'Cambiar fotografía' : 'Subir fotografía'}
                </button>
                <input
                  ref={inputFoto}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={elegirFoto}
                />
                {errorFoto ? (
                  <p className="np-error">{errorFoto}</p>
                ) : (
                  <p className="np-hint">
                    Cuadrada, mínimo {LADO_MIN} × {LADO_MIN} px. La imagen manda en la tarjeta.
                  </p>
                )}
              </div>
            </div>

            <div className="np-acciones">
              <button type="button" className="hor-btn ghost" onClick={onCancelar}>Cancelar</button>
              <button type="button" className="hor-btn primary" onClick={guardar}>Guardar producto</button>
            </div>
          </div>

          {/* ---------- VISTA PREVIA ---------- */}
          <aside>
            <label className="np-label">VISTA PREVIA DEL COMENSAL</label>
            <div className="np-prev">
              {foto ? (
                <img src={foto} alt="" className="np-prev-foto" />
              ) : (
                <div className="stripe np-prev-foto">foto 1:1</div>
              )}
              <div className="np-prev-body">
                <div className="np-prev-nombre">{nombrePrev}</div>
                <div className="np-prev-desc">{descPrev}</div>
                <div className="np-prev-pie">
                  <span className="np-prev-precio">S/ {precioPrev}</span>
                  <button type="button" className="np-prev-agregar" tabIndex={-1}>Agregar</button>
                </div>
              </div>
            </div>
            <p className="np-hint">Así se verá la tarjeta en la carta del local.</p>
          </aside>
        </div>
      </div>
    </>
  );
}