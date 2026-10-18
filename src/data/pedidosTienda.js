// src/data/pedidosTienda.js
// Store en memoria con los pedidos del día (datos de prueba) + acciones.
// Todas las pantallas de la H5 leen y escriben aquí, así el flujo completo
// (preparar → listo → entregar → resumen) funciona sin backend.
// Cuando exista la API, solo hay que reemplazar el cuerpo de `acciones` y de `pedidos`.
import { useSyncExternalStore } from 'react';

/* ---- Constantes que conviene tener en un solo lugar ---- */
// Ajusta estas rutas si en src/routes/localRoutes.js se llaman distinto.
export const RUTAS = {
  bandeja: '/local/bandeja',
  entrega: '/local/entrega',
  resumen: '/local/resumen',
  carta: '/local/carta',
};
export const FECHA = '15/09/2026';
export const FECHA_ISO = '2026-09-15';
export const HORA_ACTUAL = '11:24'; // fija para que la demo coincida con el mockup

export const ESTADOS = {
  recibido: 'Recibido',
  preparacion: 'En preparación',
  listo: 'Listo',
  entregado: 'Entregado',
  rechazado: 'Rechazado',
  no_recogido: 'No recogido',
  vencido: 'Vencido',
};

export const MOTIVOS_RECHAZO = [
  { id: 'agotado', texto: 'Producto agotado' },
  { id: 'horario', texto: 'Fuera del horario de atención' },
  { id: 'capacidad', texto: 'Capacidad de preparación llena' },
  { id: 'otro', texto: 'Otro motivo' },
];

/* ---- Helpers ---- */
export const soles = (n) => `S/ ${Number(n).toFixed(2)}`;
export const totalPedido = (p) => p.items.reduce((s, i) => s + i.importe, 0);
export const nombreCorto = (n) => n.split(' ').slice(0, 2).join(' ');
const aMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
export const minutosHasta = (hhmm) => aMin(hhmm) - aMin(HORA_ACTUAL);
const ORDEN = ['recibido', 'preparacion', 'listo', 'entregado'];
// Último paso del avance que tiene hora registrada (0..3)
export const nivel = (p) => ORDEN.reduce((n, k, i) => (p.historial[k] ? i : n), 0);

/* ---- Datos de prueba ---- */
const it = (cant, nombre, opciones, importe, nota) => ({ cant, nombre, opciones, importe, nota });
const c = (comensal, telefono, email, pedidosTotal, noRecogidos) =>
  ({ comensal, telefono, email, pedidosTotal, noRecogidos });

let pedidos = [
  { codigo: 'PED-4842', ...c('Mateo Rojas Ibáñez', '987 654 321', 'mateo.rojas@aloe.ulima.edu.pe', 24, 0),
    recojo: '11:30', estado: 'recibido', historial: { recibido: '11:20' },
    items: [it(2, 'Menú ejecutivo', 'Entrada del día · sin ají', 28), it(1, 'Agua mineral', 'Sin gas', 4), it(1, 'Brownie', '', 4)] },
  { codigo: 'PED-4843', ...c('Lucía Farfán Delgado', '986 112 340', 'lucia.farfan@aloe.ulima.edu.pe', 11, 1),
    recojo: '11:30', estado: 'recibido', historial: { recibido: '11:21' },
    items: [it(1, 'Alfajor de maicena', '', 3.5)] },
  { codigo: 'PED-4845', ...c('Diego Salazar Trigoso', '955 301 872', 'diego.salazar@aloe.ulima.edu.pe', 7, 0),
    recojo: '12:00', estado: 'recibido', historial: { recibido: '11:22' },
    items: [it(1, 'Menú ejecutivo', 'Segundo: lomo saltado', 14), it(1, 'Gaseosa', 'Personal · helada', 4)] },
  { codigo: 'PED-4821', ...c('Mateo Rojas Ibáñez', '987 654 321', 'mateo.rojas@aloe.ulima.edu.pe', 24, 0),
    recojo: '11:30', estado: 'preparacion', historial: { recibido: '11:02', preparacion: '11:14' },
    items: [it(2, 'Sándwich de pollo deshilachado', 'Pan francés · agregar queso · en el local', 23, 'sin cebolla, por favor.'),
            it(1, 'Jugo surtido', 'Tamaño grande · sin azúcar', 9), it(1, 'Café pasado', 'Empaque para llevar', 4)] },
  { codigo: 'PED-4830', ...c('Camila Ayala Prado', '944 210 118', 'camila.ayala@aloe.ulima.edu.pe', 15, 0),
    recojo: '12:00', estado: 'preparacion', historial: { recibido: '11:10', preparacion: '11:18' },
    items: [it(1, 'Wrap de pollo', 'Salsa criolla', 11), it(1, 'Jugo de naranja', 'Sin azúcar', 6), it(1, 'Brownie', '', 4.5), it(1, 'Café americano', '', 3.5)] },
  { codigo: 'PED-4835', ...c('Andrea Núñez Lozano', '933 876 120', 'andrea.nunez@aloe.ulima.edu.pe', 9, 0),
    recojo: '11:00', estado: 'listo', historial: { recibido: '10:41', preparacion: '10:48', listo: '11:10' },
    items: [it(1, 'Café pasado', 'Empaque para llevar', 4), it(1, 'Alfajor de maicena', '', 3.5)] },
  { codigo: 'PED-4838', ...c('Joaquín Bravo Mena', '922 118 604', 'joaquin.bravo@aloe.ulima.edu.pe', 3, 0),
    recojo: '11:00', estado: 'listo', historial: { recibido: '10:44', preparacion: '10:52', listo: '11:12' },
    items: [it(1, 'Sándwich mixto', 'Pan ciabatta', 9), it(1, 'Gaseosa', 'Personal', 4)] },
  { codigo: 'PED-4805', ...c('Renzo Vílchez Paredes', '911 440 275', 'renzo.vilchez@aloe.ulima.edu.pe', 31, 2),
    recojo: '10:30', estado: 'entregado', historial: { recibido: '10:05', preparacion: '10:12', listo: '10:28', entregado: '10:34' },
    items: [it(1, 'Pan con pollo', '', 8.5), it(1, 'Café americano', '', 4)] },
  { codigo: 'PED-4808', ...c('Paula Zegarra Ruiz', '977 530 019', 'paula.zegarra@aloe.ulima.edu.pe', 12, 0),
    recojo: '10:30', estado: 'entregado', historial: { recibido: '10:08', preparacion: '10:15', listo: '10:30', entregado: '10:41' },
    items: [it(1, 'Empanada de queso', '', 4.5)] },
  { codigo: 'PED-4812', ...c('Sofía Cárdenas Loayza', '966 204 713', 'sofia.cardenas@aloe.ulima.edu.pe', 18, 0),
    recojo: '11:00', estado: 'entregado', historial: { recibido: '10:20', preparacion: '10:30', listo: '10:58', entregado: '11:05' },
    items: [it(1, 'Menú ejecutivo', '', 14), it(1, 'Jugo surtido', '', 4), it(1, 'Brownie', '', 3)] },
  { codigo: 'PED-4790', ...c('Lucía Farfán Delgado', '986 112 340', 'lucia.farfan@aloe.ulima.edu.pe', 11, 1),
    recojo: '10:30', estado: 'vencido', vencidoMin: 22, historial: { recibido: '10:05', preparacion: '10:12', listo: '10:25' },
    items: [it(1, 'Wrap de pollo', '', 8), it(1, 'Gaseosa', '', 4)] },
  { codigo: 'PED-4795', ...c('Valeria Quispe Mena', '955 667 201', 'valeria.quispe@aloe.ulima.edu.pe', 5, 0),
    recojo: '10:30', estado: 'vencido', vencidoMin: 18, historial: { recibido: '10:10', preparacion: '10:15', listo: '10:28' },
    items: [it(1, 'Tequeños', 'x6', 5)] },
];

/* ---- Suscripción (useSyncExternalStore) ---- */
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l); };
const getSnapshot = () => pedidos;
export const usePedidos = () => useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

const actualizar = (codigo, fn) => {
  pedidos = pedidos.map((p) => (p.codigo === codigo ? fn(p) : p));
  emit();
};

export const acciones = {
  preparar: (codigo) => actualizar(codigo, (p) => ({ ...p, estado: 'preparacion', historial: { ...p.historial, preparacion: HORA_ACTUAL } })),
  marcarListo: (codigo) => actualizar(codigo, (p) => ({ ...p, estado: 'listo', historial: { ...p.historial, listo: HORA_ACTUAL } })),
  volverARecibido: (codigo) => actualizar(codigo, (p) => ({ ...p, estado: 'recibido', historial: { recibido: p.historial.recibido } })),
  volverAPreparacion: (codigo) => actualizar(codigo, (p) => {
    const { listo, ...resto } = p.historial; // quita la hora de "listo"
    return { ...p, estado: 'preparacion', historial: resto };
  }),
  rechazar: (codigo, motivo, detalle) => actualizar(codigo, (p) => ({
    ...p, estado: 'rechazado', motivo, detalle, historial: { ...p.historial, cierre: HORA_ACTUAL },
  })),
  entregar: (codigo) => actualizar(codigo, (p) => ({ ...p, estado: 'entregado', historial: { ...p.historial, entregado: HORA_ACTUAL } })),
  noRecogido: (codigo) => actualizar(codigo, (p) => ({ ...p, estado: 'no_recogido', historial: { ...p.historial, cierre: HORA_ACTUAL } })),
};

// Pedidos "en cola": recibidos + en preparación + listos (igual que el subtítulo de la bandeja)
export const useEnCola = () => {
  const pedidos = usePedidos();
  return pedidos.filter((p) => ['recibido', 'preparacion', 'listo'].includes(p.estado)).length;
};
