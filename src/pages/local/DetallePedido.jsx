// src/pages/local/DetallePedido.jsx
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ModalRechazo from '../../widgets/ModalRechazo';
import {
  usePedidos, acciones, soles, totalPedido, minutosHasta, nivel,
  ESTADOS, FECHA, RUTAS,
} from '../../data/pedidosTienda';

const PASOS = [['recibido', 'Recibido'], ['preparacion', 'En preparación'], ['listo', 'Listo'], ['entregado', 'Entregado']];
const CERRADOS = ['entregado', 'rechazado', 'no_recogido'];
const AYUDA = {
  recibido: 'Al preparar el pedido, el comensal ve «En preparación» en su detalle.',
  preparacion: 'Al marcar «listo» el comensal recibe el aviso en su detalle de pedido.',
  listo: 'Entrega el pedido contra el código que te muestre el comensal.',
  vencido: 'El comensal no recogió a tiempo. Entrégalo igual o márcalo como no recogido.',
  entregado: 'Pedido entregado. Ya no se puede modificar.',
  rechazado: 'El comensal ve el motivo del rechazo en su detalle de pedido.',
  no_recogido: 'El pedido quedó registrado como no recogido.',
};

function tiempo(p) {
  if (p.estado === 'entregado') return `entregado a las ${p.historial.entregado}`;
  if (p.estado === 'rechazado') return `rechazado a las ${p.historial.cierre}`;
  if (p.estado === 'no_recogido') return `no recogido (${p.historial.cierre})`;
  if (p.estado === 'vencido') return `venció hace ${p.vencidoMin} minutos`;
  const m = minutosHasta(p.recojo);
  return m >= 0 ? `faltan ${m} minutos` : `pasó hace ${-m} minutos`;
}

export default function DetallePedido() {
  const { codigo } = useParams();
  const navigate = useNavigate();
  const pedidos = usePedidos();
  const [rechazando, setRechazando] = useState(false);
  const p = pedidos.find((x) => x.codigo === codigo);

  if (!p) {
    return (
      <section className="bd-vacio card">
        <h2>No encontramos el pedido {codigo}</h2>
        <p>Puede que el código sea incorrecto o que no pertenezca a tu local.</p>
        <button type="button" className="ped-btn pill" onClick={() => navigate(RUTAS.bandeja)}>Volver a la bandeja</button>
      </section>
    );
  }

  const cerrado = CERRADOS.includes(p.estado);
  const n = nivel(p);
  const notas = p.items.filter((i) => i.nota).length;
  const iniciales = p.comensal.split(' ').slice(0, 2).map((w) => w[0]).join('');

  return (
    <section>
      <header className="page-head">
        <div>
          <p className="crumb">
            Atención › <button type="button" className="crumb-link" onClick={() => navigate(RUTAS.bandeja)}>Bandeja del día</button> › {p.codigo}
          </p>
          <h1 className="page-title">Pedido {p.codigo}</h1>
          <p className="page-sub">
            Recibido {p.historial.recibido} · recojo {p.recojo} del {FECHA} · {tiempo(p)}
          </p>
        </div>
        <span className={`est-badge ${p.estado}`}>{ESTADOS[p.estado]}</span>
      </header>

      <div className="dp-layout">
        <div>
          <div className="card dp-items">
            <div className="dp-row dp-head"><span>CANT.</span><span>PRODUCTO Y OPCIONES</span><span>IMPORTE</span></div>
            {p.items.map((i, idx) => (
              <div key={idx} className="dp-row">
                <strong className="dp-cant">{i.cant} ×</strong>
                <div>
                  <p className="dp-nombre">{i.nombre}</p>
                  {i.opciones && <p className="dp-opc">{i.opciones}</p>}
                  {i.nota && <p className="dp-nota">Nota del comensal: {i.nota}</p>}
                </div>
                <strong className="dp-importe">{soles(i.importe)}</strong>
              </div>
            ))}
            <div className="dp-total">
              <span>Total a cobrar en el mostrador</span>
              <strong>{soles(totalPedido(p))}</strong>
            </div>
          </div>

          <div className="dp-acciones">
            {p.estado === 'recibido' && <>
              <button type="button" className="ped-btn primary" onClick={() => acciones.preparar(p.codigo)}>Preparar pedido</button>
              <button type="button" className="ped-btn danger-line" onClick={() => setRechazando(true)}>Rechazar pedido</button>
            </>}
            {p.estado === 'preparacion' && <>
              <button type="button" className="ped-btn green" onClick={() => acciones.marcarListo(p.codigo)}>Marcar como listo</button>
              <button type="button" className="ped-btn" onClick={() => acciones.volverARecibido(p.codigo)}>Volver a recibido</button>
              <button type="button" className="ped-btn danger-line" onClick={() => setRechazando(true)}>Rechazar pedido</button>
            </>}
            {p.estado === 'listo' && <>
              <button type="button" className="ped-btn dark" onClick={() => navigate(`${RUTAS.entrega}?codigo=${p.codigo}`)}>Entregar contra código</button>
              <button type="button" className="ped-btn" onClick={() => acciones.volverAPreparacion(p.codigo)}>Volver a preparación</button>
            </>}
            {p.estado === 'vencido' && <>
              <button type="button" className="ped-btn dark" onClick={() => acciones.entregar(p.codigo)}>Entregar igual</button>
              <button type="button" className="ped-btn danger-line" onClick={() => acciones.noRecogido(p.codigo)}>No recogido</button>
            </>}
            {cerrado && <button type="button" className="ped-btn" onClick={() => navigate(RUTAS.bandeja)}>Volver a la bandeja</button>}
          </div>

          {p.estado === 'rechazado' && (
            <div className="card dp-motivo">
              <p className="dp-side-title">MOTIVO DEL RECHAZO</p>
              <p><strong>{p.motivo}</strong></p>
              {p.detalle && <p className="dp-opc">{p.detalle}</p>}
            </div>
          )}
        </div>

        <aside className="dp-side">
          <div className="card dp-side-card">
            <p className="dp-side-title">COMENSAL</p>
            <div className="dp-comensal">
              <span className="dp-avatar">{iniciales}</span>
              <div>
                <p className="dp-nombre">{p.comensal}</p>
                <p className="dp-opc">{p.pedidosTotal} pedidos · {p.noRecogidos} no recogidos</p>
              </div>
            </div>
            <p className="dp-contacto">{p.telefono}</p>
            <p className="dp-contacto">{p.email}</p>
          </div>

          <div className="card dp-side-card">
            <p className="dp-side-title">AVANCE DEL ESTADO</p>
            <ol className="dp-pasos">
              {PASOS.map(([k, label], i) => {
                const hecho = i < n || (cerrado && i <= n);
                const actual = !hecho && i === n;
                return (
                  <li key={k} className={`dp-paso ${hecho ? 'hecho' : ''} ${actual ? 'actual' : ''}`}>
                    <span className="dp-dot">{hecho ? '✓' : i + 1}</span>
                    <span className="dp-paso-label">{label}</span>
                    <time>{p.historial[k] || ''}</time>
                  </li>
                );
              })}
              {(p.estado === 'rechazado' || p.estado === 'no_recogido') && (
                <li className="dp-paso cierre">
                  <span className="dp-dot">✕</span>
                  <span className="dp-paso-label">{ESTADOS[p.estado]}</span>
                  <time>{p.historial.cierre}</time>
                </li>
              )}
            </ol>
            <p className="dp-ayuda">{AYUDA[p.estado]}</p>
            {notas > 0 && <p className="dp-ayuda aviso">Este pedido tiene {notas} {notas === 1 ? 'nota' : 'notas'} del comensal.</p>}
          </div>
        </aside>
      </div>

      {rechazando && (
        <ModalRechazo
          codigo={p.codigo}
          onCancelar={() => setRechazando(false)}
          onConfirmar={(motivo, detalle) => { acciones.rechazar(p.codigo, motivo, detalle); setRechazando(false); }}
        />
      )}
    </section>
  );
}
