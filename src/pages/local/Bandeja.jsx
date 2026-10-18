// src/pages/local/Bandeja.jsx
import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ModalRechazo from '../../widgets/ModalRechazo';
import EstadoVacio from '../../widgets/EstadoVacio';
import {
  usePedidos, acciones, soles, totalPedido, minutosHasta, nombreCorto,
  ESTADOS, FECHA, HORA_ACTUAL, RUTAS,
} from '../../data/pedidosTienda';

const COLUMNAS = [
  { id: 'recibido', titulo: 'RECIBIDOS', tono: 'info' },
  { id: 'preparacion', titulo: 'EN PREPARACIÓN', tono: 'warn' },
  { id: 'listo', titulo: 'LISTOS', tono: 'ok' },
  { id: 'entregado', titulo: 'ENTREGADOS', tono: 'done' },
];
const ACTIVOS = ['recibido', 'preparacion', 'listo'];
const txtItems = (p) => `${p.items.length} ${p.items.length === 1 ? 'ítem' : 'ítems'}`;
const porRecojo = (a, b) => a.recojo.localeCompare(b.recojo) || a.codigo.localeCompare(b.codigo);

function PedidoCard({ p, agrupar, onVer, onRechazar, onEntregar }) {
  const notas = p.items.filter((i) => i.nota).length;
  let derecha = p.recojo;
  let linea1 = `${txtItems(p)} · ${soles(totalPedido(p))}`;
  let linea2 = nombreCorto(p.comensal);

  if (p.estado === 'preparacion') {
    const m = minutosHasta(p.recojo);
    derecha = m >= 0 ? `en ${m} min` : `hace ${-m} min`;
    linea1 = `${txtItems(p)} · recojo ${p.recojo}`;
    if (notas) linea2 += ` · ${notas} ${notas === 1 ? 'nota' : 'notas'}`;
  }
  if (p.estado === 'entregado') linea2 += ` · entregado ${p.historial.entregado}`;

  return (
    <article className={`bd-card ${p.estado}`}>
      <header className="bd-card-head">
        <button type="button" className="bd-codigo" onClick={() => onVer(p.codigo)}>{p.codigo}</button>
        <span className="bd-hora">{derecha}</span>
      </header>
      {agrupar === 'franja' && <span className={`est-badge ${p.estado} bd-tag`}>{ESTADOS[p.estado]}</span>}
      <p className="bd-linea">{linea1}</p>
      <p className="bd-linea">{linea2}</p>

      {p.estado === 'recibido' && (
        <div className="bd-card-acc">
          <button type="button" className="ped-btn primary" onClick={() => acciones.preparar(p.codigo)}>Preparar</button>
          <button type="button" className="ped-btn sm" onClick={() => onRechazar(p.codigo)}>Rechazar</button>
        </div>
      )}
      {p.estado === 'preparacion' && (
        <div className="bd-card-acc">
          <button type="button" className="ped-btn green" onClick={() => acciones.marcarListo(p.codigo)}>Marcar listo</button>
        </div>
      )}
      {p.estado === 'listo' && (
        <div className="bd-card-acc">
          <button type="button" className="ped-btn dark" onClick={() => onEntregar(p.codigo)}>Entregar</button>
        </div>
      )}
    </article>
  );
}

export default function BandejaDia() {
  const navigate = useNavigate();
  const pedidos = usePedidos();
  const [agrupar, setAgrupar] = useState('estado');
  const [aRechazar, setARechazar] = useState(null);

  const vencidos = pedidos.filter((p) => p.estado === 'vencido');
  const enCola = pedidos.filter((p) => ACTIVOS.includes(p.estado)).length;
  const sinActivos = enCola === 0 && vencidos.length === 0; // nada que atender ahora
  const entregados = pedidos.filter((p) => p.estado === 'entregado').sort(porRecojo);

  const columnas = useMemo(() => {
    if (agrupar === 'estado') {
      return COLUMNAS.map((c) => ({ ...c, items: pedidos.filter((p) => p.estado === c.id).sort(porRecojo) }));
    }
    const activos = pedidos.filter((p) => ACTIVOS.includes(p.estado));
    return [...new Set(activos.map((p) => p.recojo))].sort().map((f) => ({
      id: f, titulo: `FRANJA ${f}`, tono: 'neutral', items: activos.filter((p) => p.recojo === f).sort(porRecojo),
    }));
  }, [pedidos, agrupar]);

  const ver = (codigo) => navigate(`${RUTAS.bandeja}/${codigo}`);
  const entregar = (codigo) => navigate(`${RUTAS.entrega}?codigo=${codigo}`);

  return (
    <section>
      <header className="page-head">
        <div>
          <p className="crumb">Atención › Bandeja del día</p>
          <h1 className="page-title">Bandeja del día</h1>
          <p className="page-sub">
            {FECHA} · {pedidos.length} pedidos de la jornada · {enCola} en cola · hora actual {HORA_ACTUAL}
          </p>
        </div>
        <div className="page-actions">
          <label className="sr-only" htmlFor="bd-agrupar">Agrupar por</label>
          <select id="bd-agrupar" className="bd-select" value={agrupar} onChange={(e) => setAgrupar(e.target.value)}>
            <option value="estado">Agrupar por: estado</option>
            <option value="franja">Agrupar por: franja de recojo</option>
          </select>
          <button type="button" className="ped-btn primary pill" onClick={() => navigate(RUTAS.entrega)}>
            Entregar contra código
          </button>
        </div>
      </header>

      {vencidos.length > 0 && (
        <div className="bd-vencidos">
          <p className="bd-alerta" role="alert">
            <strong>!</strong>
            {vencidos.length} {vencidos.length === 1 ? 'pedido pasó' : 'pedidos pasaron'} su franja de recojo hace más de 15 minutos. Revisa si el comensal ya no vendrá.
          </p>
          <div className="bd-vencidos-grid">
            {vencidos.map((p) => (
              <article key={p.codigo} className="bd-venc">
                <header className="bd-card-head">
                  <button type="button" className="bd-codigo" onClick={() => ver(p.codigo)}>{p.codigo}</button>
                  <span className="est-badge vencido">Vencido {p.vencidoMin} min</span>
                </header>
                <p className="bd-linea">Recojo {p.recojo} · {txtItems(p)} · {soles(totalPedido(p))}</p>
                <div className="bd-card-acc">
                  <button type="button" className="ped-btn dark" onClick={() => acciones.entregar(p.codigo)}>Entregar igual</button>
                  <button type="button" className="ped-btn danger sm" onClick={() => acciones.noRecogido(p.codigo)}>No recogido</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {sinActivos ? (
        <>
          <EstadoVacio
            titulo="Sin pedidos por ahora"
            texto="Cuando llegue un pedido aparecerá aquí ordenado por su hora de recojo."
            accion={(
              <button type="button" className="ped-btn pill" onClick={() => navigate(RUTAS.carta)}>
                Revisar mi carta
              </button>
            )}
          />
          {entregados.length > 0 && (
            <div className="bd-board" style={{ gridTemplateColumns: 'minmax(0, 420px)' }}>
              <div className="bd-col">
                <div className="bd-col-head done">
                  <span>ENTREGADOS</span><span>{entregados.length}</span>
                </div>
                {entregados.map((p) => (
                  <PedidoCard key={p.codigo} p={p} agrupar="estado"
                    onVer={ver} onRechazar={setARechazar} onEntregar={entregar} />
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="bd-board" style={{ gridTemplateColumns: `repeat(${Math.max(columnas.length, 1)}, minmax(0, 1fr))` }}>
          {columnas.map((col) => (
            <div key={col.id} className="bd-col">
              <div className={`bd-col-head ${col.tono}`}>
                <span>{col.titulo}</span><span>{col.items.length}</span>
              </div>
              {col.items.length === 0 && <p className="bd-col-vacia">Sin pedidos</p>}
              {col.items.map((p) => (
                <PedidoCard key={p.codigo} p={p} agrupar={agrupar}
                  onVer={ver} onRechazar={setARechazar} onEntregar={entregar} />
              ))}
            </div>
          ))}
        </div>
      )}

      {aRechazar && (
        <ModalRechazo
          codigo={aRechazar}
          onCancelar={() => setARechazar(null)}
          onConfirmar={(motivo, detalle) => { acciones.rechazar(aRechazar, motivo, detalle); setARechazar(null); }}
        />
      )}
    </section>
  );
}

