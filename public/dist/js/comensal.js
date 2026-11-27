import { u as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link, d as useParams, e as useLocation, c as client, R as React, B as BrowserRouter, a as Routes, b as Route, N as Navigate } from "./chunk-62JRHF6Z.js";
import { u as useCarrito, E as EstadoVacioCatalogo, F as FotoProducto, r as rutaProducto, s as soles, a as rutaCarta, C as ConfirmacionCatalogo, b as CarritoProvider, M as MarcoCatalogo, c as CabeceraCarrito, D as DetalleProducto, d as CartaLocal, L as ListadoLocales } from "./DetalleProducto.js";
import "./bootstrap.bundle.min.js";
import { f as franjasRecojo, e as evaluarCarrito, c as crearPedido, u as usePedidosComensal, E as ESTADOS_PEDIDO, r as repetirPedido, p as puedeCancelar, M as MINUTOS_CANCELACION, a as cancelarPedido } from "./pedidosComensal.js";
function AlertasCarrito() {
  const { lineas } = useCarrito();
  const afectadas = lineas.filter((item) => item.errores.length);
  if (!afectadas.length) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-contenedor hu3-alerta", role: "alert", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Tu carrito necesita una revisión." }),
    " ",
    afectadas.map((item) => {
      var _a;
      return ((_a = item.producto) == null ? void 0 : _a.nombre) || "Producto retirado";
    }).join(", "),
    ": hay productos agotados, retirados u opciones que cambiaron. ",
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/comensal/carrito", children: "Revisar carrito" })
  ] });
}
function Carrito() {
  var _a;
  const carrito = useCarrito();
  const navigate = useNavigate();
  const [confirmacion, setConfirmacion] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const local = (_a = carrito.lineas[0]) == null ? void 0 : _a.local;
  if (!carrito.items.length) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-contenedor", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Tu carrito" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(EstadoVacioCatalogo, { titulo: "Tu carrito está vacío", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Explora los locales del campus y añade tu primer producto." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn", to: "/comensal/locales", children: "Explorar locales" })
    ] })
  ] });
  const continuar = () => {
    if (!carrito.prepararConfirmacion()) return setError("No se puede continuar. Revisa la disponibilidad y las opciones de tus productos.");
    navigate("/comensal/confirmar");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hu3-contenedor", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-miga", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/comensal/locales", children: "Locales" }),
      " › Carrito"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-titulo", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Tu carrito" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          (local == null ? void 0 : local.nombre) || "Local no disponible",
          " · ",
          carrito.cantidad,
          " unidades"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hu3-texto-btn", onClick: () => setConfirmacion({ titulo: "¿Vaciar el carrito?", texto: "Se quitarán todos los productos y sus notas.", accion: carrito.vaciar }), children: "Vaciar carrito" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-carrito-layout", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hu3-lista-carrito", children: carrito.lineas.map((item) => {
        var _a2, _b;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "hu3-linea", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-linea-superior", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FotoProducto, { producto: item.producto || { nombre: "Producto retirado" } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-crecer", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: item.producto && !item.producto.retirado ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: rutaProducto(item.producto, false), children: item.producto.nombre }) : "Producto retirado" }),
              item.opciones.map((opcion) => /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "hu3-opcion-resumen", children: [
                opcion.grupo,
                ": ",
                opcion.nombre,
                opcion.precio ? ` (+ ${soles(opcion.precio)})` : ""
              ] }, `${opcion.grupo}-${opcion.nombre}`)),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                soles(item.unitario),
                " por unidad"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: soles(item.importe) })
          ] }),
          item.errores.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "hu3-alerta", children: item.errores.map((texto, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: texto }, i)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-fila hu3-ajustes", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "hu3-campo", children: [
              "Cantidad",
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "hu3-cantidad", type: "number", min: "1", max: "99", step: "1", value: item.cantidad, onChange: (e) => carrito.cambiarCantidad(item.key, Number(e.target.value)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "hu3-campo hu3-crecer", children: [
              "Nota para ",
              ((_a2 = item.producto) == null ? void 0 : _a2.nombre) || "este producto",
              /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: "2", maxLength: "240", value: item.nota, onChange: (e) => carrito.cambiarNota(item.key, e.target.value) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
                item.nota.length,
                "/240"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hu3-texto-btn", "aria-label": `Quitar ${((_b = item.producto) == null ? void 0 : _b.nombre) || "producto"}`, onClick: () => {
              var _a3;
              return setConfirmacion({ titulo: "¿Quitar este producto?", texto: ((_a3 = item.producto) == null ? void 0 : _a3.nombre) || "Producto retirado", accion: () => carrito.quitar(item.key) });
            }, children: "Quitar" })
          ] })
        ] }, item.key);
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "hu3-resumen", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Resumen" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: local == null ? void 0 : local.nombre }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-fila", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Unidades" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: carrito.cantidad })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-fila hu3-total", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Subtotal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: soles(carrito.subtotal) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "El pago se realiza en el punto de recojo." }),
        carrito.errores.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hu3-error", children: "Resuelve los avisos del carrito para continuar." }),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hu3-error", role: "alert", children: error }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "hu3-btn", type: "button", disabled: carrito.errores.length > 0, onClick: continuar, children: "Continuar a confirmar" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn secundario", to: local ? rutaCarta(local.id, false) : "/comensal/locales", children: "Seguir eligiendo" })
      ] })
    ] }),
    confirmacion && /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmacionCatalogo, { titulo: confirmacion.titulo, confirmar: "Sí, quitar", onCancelar: () => setConfirmacion(null), onConfirmar: () => {
      confirmacion.accion();
      setConfirmacion(null);
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: confirmacion.texto }) })
  ] });
}
function ConfirmarPedido() {
  var _a, _b;
  const carrito = useCarrito();
  const navigate = useNavigate();
  const [hora, setHora] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const local = (_a = carrito.lineas[0]) == null ? void 0 : _a.local;
  const franjas = franjasRecojo(local);
  const usuario = (_b = document.getElementById("root")) == null ? void 0 : _b.dataset;
  const usuarioId = (usuario == null ? void 0 : usuario.usuarioId) || "demo";
  if (!carrito.items.length) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hu3-contenedor hu4-pagina", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Confirmar pedido" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-vacio", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Tu carrito está vacío." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn", to: "/comensal/locales", children: "Ver locales" })
      ] })
    ] });
  }
  const confirmar = () => {
    setError("");
    const lineas = evaluarCarrito(carrito.items, carrito.catalogo);
    if (lineas.some((item) => item.errores.length)) {
      setError("Algunos productos o el local cambiaron. Revisa el carrito antes de continuar.");
      return;
    }
    if (!franjasRecojo(local).includes(hora)) {
      setError("Elige una hora de recojo disponible.");
      return;
    }
    const pedido = crearPedido(usuarioId, local, lineas, hora, /* @__PURE__ */ new Date(), {
      nombre: usuario == null ? void 0 : usuario.usuarioNombre,
      telefono: usuario == null ? void 0 : usuario.usuarioTelefono,
      email: usuario == null ? void 0 : usuario.usuarioEmail
    });
    if (!pedido) {
      setError("No se pudo confirmar el pedido. Revisa el horario y vuelve a intentarlo.");
      return;
    }
    carrito.vaciar();
    navigate(`/comensal/pedidos/${pedido.codigo}`, { state: { recienCreado: true } });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hu3-contenedor hu4-pagina", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-miga", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/comensal/carrito", children: "Carrito" }),
      " › Confirmar pedido"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hu3-titulo", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Confirmar pedido" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Revisa tu pedido antes de enviarlo a ",
        local == null ? void 0 : local.nombre,
        "."
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-columnas", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-tarjeta", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Hora de recojo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          local == null ? void 0 : local.nombre,
          " · ",
          local == null ? void 0 : local.ubicacion
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          "Atención de ",
          local == null ? void 0 : local.apertura,
          " a ",
          local == null ? void 0 : local.cierre,
          ". Preparación estimada: ",
          local == null ? void 0 : local.preparacion,
          " min."
        ] }),
        franjas.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "horaRecojo", children: "Elige una franja disponible" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { id: "horaRecojo", value: franjas.includes(hora) ? hora : "", onChange: (e) => setHora(e.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Selecciona una hora" }),
            franjas.map((franja) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: franja, children: franja }, franja))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "La última franja es 30 minutos antes del cierre." })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hu4-aviso", role: "alert", children: (local == null ? void 0 : local.estado) === "suspendido" ? "El local suspendió la recepción de pedidos. Tu carrito se conservará." : (local == null ? void 0 : local.estado) === "cerrado" ? "El local está cerrado. Tu carrito se conservará." : (local == null ? void 0 : local.sinHorarioHoy) ? "El local no atiende hoy. Tu carrito se conservará." : local ? `Ahora no quedan horas de recojo para hoy. El local atiende de ${local.apertura} a ${local.cierre}; vuelve durante ese horario. Tu carrito se conservará.` : "El local ya no está disponible. Tu carrito se conservará." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "hu4-tarjeta", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Resumen" }),
        carrito.lineas.map((item) => {
          var _a2;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-item", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
                item.cantidad,
                " × ",
                ((_a2 = item.producto) == null ? void 0 : _a2.nombre) || "Producto retirado"
              ] }),
              item.opciones.map((opcion) => /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
                opcion.grupo,
                ": ",
                opcion.nombre
              ] }, `${opcion.grupo}-${opcion.nombre}`)),
              item.nota && /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
                "Nota: ",
                item.nota
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: soles(item.importe) })
          ] }, item.key);
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-total", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: soles(carrito.subtotal) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hu4-ayuda", children: "Pagas en el punto de recojo. No hay cobro en línea." }),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hu4-error", role: "alert", children: error }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hu3-btn hu4-boton", onClick: confirmar, disabled: !franjas.length || carrito.errores.length > 0, children: "Confirmar pedido" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn secundario hu4-boton", to: "/comensal/carrito", children: "Volver al carrito" })
      ] })
    ] })
  ] });
}
const fechaCorta = (fecha) => new Date(fecha).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" });
const fechaFiltro$1 = (fecha) => {
  const dia = new Date(fecha);
  return `${dia.getFullYear()}-${String(dia.getMonth() + 1).padStart(2, "0")}-${String(dia.getDate()).padStart(2, "0")}`;
};
function AccionRepetir({ pedido }) {
  const carrito = useCarrito();
  const navigate = useNavigate();
  const [confirmar, setConfirmar] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const repetir = () => {
    setConfirmar(false);
    const resultado = repetirPedido(pedido, carrito);
    if (resultado.ok) navigate("/comensal/carrito");
    else setError(resultado.mensaje);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hu4-enlace", onClick: () => carrito.items.length ? setConfirmar(true) : repetir(), children: "Repetir pedido" }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hu4-error", role: "alert", children: error }),
    confirmar && /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmacionCatalogo, { titulo: "¿Reemplazar el carrito?", confirmar: "Sí, repetir", onCancelar: () => setConfirmar(false), onConfirmar: repetir, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
      "Los productos que tienes en el carrito se reemplazarán por los de ",
      pedido.codigo,
      "."
    ] }) })
  ] });
}
function TarjetaPedido({ pedido }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "hu4-tarjeta hu4-pedido", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-pedido-cabecera", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `hu4-estado ${pedido.estado}`, children: ESTADOS_PEDIDO[pedido.estado] || pedido.estado }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: pedido.codigo })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: soles(pedido.total) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
      pedido.localNombre,
      " · ",
      fechaCorta(pedido.fechaRecojo),
      " · recojo ",
      pedido.horaRecojo
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
      pedido.items.length,
      " ",
      pedido.items.length === 1 ? "producto" : "productos"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-acciones", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn secundario", to: `/comensal/pedidos/${pedido.codigo}`, children: "Ver detalle" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AccionRepetir, { pedido })
    ] })
  ] });
}
function MisPedidos() {
  var _a;
  const usuarioId = ((_a = document.getElementById("root")) == null ? void 0 : _a.dataset.usuarioId) || "demo";
  const pedidos = usePedidosComensal(usuarioId);
  const [estado, setEstado] = reactExports.useState("todos");
  const [desde, setDesde] = reactExports.useState("");
  const [hasta, setHasta] = reactExports.useState("");
  const visibles = pedidos.filter((pedido) => {
    const fecha = fechaFiltro$1(pedido.fechaRecojo);
    return (estado === "todos" || pedido.estado === estado) && (!desde || fecha >= desde) && (!hasta || fecha <= hasta);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hu3-contenedor hu4-pagina", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hu3-miga", children: "Comensal › Pedidos" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-titulo", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Mis pedidos" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Consulta su avance y ten a mano el código para recogerlos." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn secundario", to: "/comensal/pedidos/historial", children: "Ver historial" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-filtros", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "Estado",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: estado, onChange: (e) => setEstado(e.target.value), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "todos", children: "Todos" }),
          Object.entries(ESTADOS_PEDIDO).map(([id, texto]) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: id, children: texto }, id))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "Desde",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: desde, onChange: (e) => setDesde(e.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "Hasta",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", min: desde, value: hasta, onChange: (e) => setHasta(e.target.value) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "hu4-ayuda", role: "status", children: [
      visibles.length,
      " ",
      visibles.length === 1 ? "pedido encontrado" : "pedidos encontrados"
    ] }),
    !pedidos.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-vacio", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Aún no tienes pedidos" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Cuando pidas en un local del campus, verás aquí su avance y su código de recojo." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn", to: "/comensal/locales", children: "Ver locales abiertos" })
    ] }) : !visibles.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-vacio", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "No hay pedidos con esos filtros" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Prueba otro estado o rango de fechas." })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hu4-lista", children: visibles.map((pedido) => /* @__PURE__ */ jsxRuntimeExports.jsx(TarjetaPedido, { pedido }, pedido.codigo)) })
  ] });
}
const CERRADOS = ["entregado", "cancelado", "rechazado", "no_recogido"];
const fechaFiltro = (fecha) => {
  const dia = new Date(fecha);
  return `${dia.getFullYear()}-${String(dia.getMonth() + 1).padStart(2, "0")}-${String(dia.getDate()).padStart(2, "0")}`;
};
function HistorialPedidos() {
  var _a;
  const usuarioId = ((_a = document.getElementById("root")) == null ? void 0 : _a.dataset.usuarioId) || "demo";
  const pedidos = usePedidosComensal(usuarioId).filter((pedido) => CERRADOS.includes(pedido.estado));
  const [desde, setDesde] = reactExports.useState("");
  const [hasta, setHasta] = reactExports.useState("");
  const visibles = pedidos.filter((pedido) => {
    const fecha = fechaFiltro(pedido.fechaRecojo);
    return (!desde || fecha >= desde) && (!hasta || fecha <= hasta);
  });
  const gastado = visibles.filter((pedido) => pedido.estado === "entregado").reduce((total, pedido) => total + pedido.total, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hu3-contenedor hu4-pagina", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-miga", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/comensal/pedidos", children: "Mis pedidos" }),
      " › Historial"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hu3-titulo", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Historial de pedidos" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Revisa tus pedidos anteriores y lo que gastaste en el periodo." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-filtros", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "Desde",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: desde, onChange: (e) => setDesde(e.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "Hasta",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", min: desde, value: hasta, onChange: (e) => setHasta(e.target.value) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-tarjeta hu4-resumen-periodo", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Pedidos del periodo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: visibles.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total gastado" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: soles(gastado) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hu4-ayuda", children: "El total gastado cuenta únicamente los pedidos entregados. Los cancelados y rechazados no se cobran." }),
    !visibles.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-vacio", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "No hay pedidos en este periodo" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Cuando completes pedidos, aparecerán aquí." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn", to: "/comensal/locales", children: "Ver locales" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hu4-lista", children: visibles.map((pedido) => /* @__PURE__ */ jsxRuntimeExports.jsx(TarjetaPedido, { pedido }, pedido.codigo)) })
  ] });
}
const PASOS = ["recibido", "preparacion", "listo", "entregado"];
const fechaTexto = (fecha) => new Date(fecha).toLocaleDateString("es-PE", { weekday: "long", day: "numeric", month: "long" });
function DetallePedido() {
  var _a;
  const { codigo } = useParams();
  const { state } = useLocation();
  const usuarioId = ((_a = document.getElementById("root")) == null ? void 0 : _a.dataset.usuarioId) || "demo";
  const pedidos = usePedidosComensal(usuarioId);
  const pedido = pedidos.find((item) => item.codigo === codigo);
  const [confirmar, setConfirmar] = reactExports.useState(false);
  const [mensaje, setMensaje] = reactExports.useState("");
  const [ahora, setAhora] = reactExports.useState(() => /* @__PURE__ */ new Date());
  reactExports.useEffect(() => {
    const reloj = setInterval(() => setAhora(/* @__PURE__ */ new Date()), 15e3);
    return () => clearInterval(reloj);
  }, []);
  if (!pedido) return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hu3-contenedor hu4-pagina", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Pedido no encontrado" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Revisa el código o vuelve a tu lista de pedidos." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn", to: "/comensal/pedidos", children: "Mis pedidos" })
  ] });
  const cancelar = () => {
    const resultado = cancelarPedido(usuarioId, pedido.codigo);
    setConfirmar(false);
    setMensaje(resultado.mensaje);
  };
  const pasoActual = PASOS.indexOf(pedido.estado);
  const cancelable = puedeCancelar(pedido, ahora);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hu3-contenedor hu4-pagina", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-miga", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/comensal/pedidos", children: "Mis pedidos" }),
      " › ",
      pedido.codigo
    ] }),
    (state == null ? void 0 : state.recienCreado) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-exito", role: "status", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "¡Pedido confirmado!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Presenta este código al recogerlo. Pagas en el local." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-detalle-cabecera", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `hu4-estado ${pedido.estado}`, children: ESTADOS_PEDIDO[pedido.estado] || pedido.estado }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: pedido.codigo }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          pedido.localNombre,
          " · ",
          pedido.localUbicacion
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-hora", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Recojo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: pedido.horaRecojo }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: fechaTexto(pedido.fechaRecojo) })
      ] })
    ] }),
    pedido.estado === "rechazado" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-aviso", role: "alert", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "El local rechazó el pedido." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: pedido.motivoRechazo || "Consulta al local para conocer el motivo." }),
      pedido.detalleRechazo && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: pedido.detalleRechazo }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "No se realizó ningún cobro." })
    ] }),
    pedido.estado === "cancelado" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hu4-aviso", role: "status", children: "Este pedido fue cancelado. No se realizó ningún cobro." }),
    pedido.estado === "no_recogido" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hu4-aviso", role: "status", children: "Este pedido quedó como no recogido. Consulta al local si tienes alguna duda." }),
    PASOS.includes(pedido.estado) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-tarjeta", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Avance del pedido" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "hu4-pasos", children: PASOS.map((paso, indice) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: indice <= pasoActual ? "hecho" : "", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: indice + 1 }),
        ESTADOS_PEDIDO[paso]
      ] }, paso)) }),
      pedido.estado === "listo" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "hu4-aviso", children: [
        "Tu pedido está listo. Muestra el código ",
        pedido.codigo,
        " en el mostrador."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-tarjeta", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Productos" }),
      pedido.items.map((item, indice) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-item", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
            item.cantidad,
            " × ",
            item.nombre
          ] }),
          item.opciones.map((opcion) => /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
            opcion.grupo,
            ": ",
            opcion.nombre
          ] }, `${opcion.grupo}-${opcion.nombre}`)),
          item.nota && /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
            "Nota: ",
            item.nota
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: soles(item.importe) })
      ] }, `${item.idProducto}-${indice}`)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-total", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total a pagar al recoger" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: soles(pedido.total) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu4-acciones", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn secundario", to: "/comensal/pedidos", children: "Volver a mis pedidos" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AccionRepetir, { pedido }),
      cancelable && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hu4-enlace peligro", onClick: () => setConfirmar(true), children: "Cancelar pedido" })
    ] }),
    pedido.estado === "recibido" && !cancelable && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "hu4-ayuda", children: [
      "La ventana de cancelación de ",
      MINUTOS_CANCELACION,
      " minutos ya terminó."
    ] }),
    mensaje && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hu4-aviso", role: "status", children: mensaje }),
    confirmar && /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmacionCatalogo, { titulo: `¿Cancelar ${pedido.codigo}?`, confirmar: "Sí, cancelar", onCancelar: () => setConfirmar(false), onConfirmar: cancelar, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
      "Esta acción solo está disponible durante los primeros ",
      MINUTOS_CANCELACION,
      " minutos y antes de que el local empiece a preparar el pedido."
    ] }) })
  ] });
}
function SeccionPendiente({ titulo }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container py-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "crumb", children: [
      "Comensal › ",
      titulo
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "page-title", children: titulo }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Esta sección está pendiente de implementación." })
  ] });
}
const SECCIONES_COMENSAL = [
  // HU-3 · Catálogo y carrito
  { id: "locales", ruta: "/comensal/locales", titulo: "Locales abiertos" },
  { id: "carta", ruta: "/comensal/locales/:idLocal", titulo: "Carta del local" },
  { id: "producto", ruta: "/comensal/locales/:idLocal/productos/:idProducto", titulo: "Detalle del producto" },
  { id: "carrito", ruta: "/comensal/carrito", titulo: "Carrito" },
  // HU-4 · Pedidos
  { id: "confirmar", ruta: "/comensal/confirmar", titulo: "Confirmar pedido" },
  { id: "pedidos", ruta: "/comensal/pedidos", titulo: "Mis pedidos" },
  { id: "historial", ruta: "/comensal/pedidos/historial", titulo: "Historial de pedidos" },
  { id: "detallePedido", ruta: "/comensal/pedidos/:codigo", titulo: "Detalle del pedido" },
  // HU-6 · Valoraciones
  { id: "calificar", ruta: "/comensal/pedidos/:codigo/calificar", titulo: "Calificar pedido" },
  { id: "calificaciones", ruta: "/comensal/calificaciones", titulo: "Mis calificaciones" }
  // HU-1 · Mi cuenta (/comensal/cuenta) no está aquí: es una vista EJS (views/comensal/cuenta.ejs)
];
function rutaComensal(id, params = {}) {
  const seccion = SECCIONES_COMENSAL.find((s) => s.id === id);
  return seccion.ruta.replace(/:(\w+)/g, (_, nombre) => params[nombre]);
}
const PREFIJO = "/comensal/";
const rel = (ruta) => ruta.slice(PREFIJO.length);
const PANTALLAS = {
  locales: /* @__PURE__ */ jsxRuntimeExports.jsx(ListadoLocales, {}),
  carta: /* @__PURE__ */ jsxRuntimeExports.jsx(CartaLocal, {}),
  producto: /* @__PURE__ */ jsxRuntimeExports.jsx(DetalleProducto, {}),
  carrito: /* @__PURE__ */ jsxRuntimeExports.jsx(Carrito, {}),
  confirmar: /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmarPedido, {}),
  pedidos: /* @__PURE__ */ jsxRuntimeExports.jsx(MisPedidos, {}),
  historial: /* @__PURE__ */ jsxRuntimeExports.jsx(HistorialPedidos, {}),
  detallePedido: /* @__PURE__ */ jsxRuntimeExports.jsx(DetallePedido, {})
};
function NotFound() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container py-5 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "h3", children: "Página no encontrada" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "El enlace no existe o la página fue retirada." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: rutaComensal("locales"), className: "btn btn-success", children: "Volver a los locales" })
  ] });
}
function App() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Routes, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Route, { path: "/comensal", element: /* @__PURE__ */ jsxRuntimeExports.jsxs(MarcoCatalogo, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CabeceraCarrito, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertasCarrito, {})
    ] }), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { index: true, element: /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: rutaComensal("locales"), replace: true }) }),
      SECCIONES_COMENSAL.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Route,
        {
          path: rel(item.ruta),
          element: PANTALLAS[item.id] || /* @__PURE__ */ jsxRuntimeExports.jsx(SeccionPendiente, { titulo: item.titulo })
        },
        item.id
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "*", element: /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, {}) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "*", element: /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, {}) })
  ] });
}
const container = typeof document !== "undefined" ? document.getElementById("root") : null;
if (container) {
  client.createRoot(container).render(/* @__PURE__ */ jsxRuntimeExports.jsx(React.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CarritoProvider, { usuarioId: container.dataset.usuarioId || "demo", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BrowserRouter, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) }) }) }));
}
