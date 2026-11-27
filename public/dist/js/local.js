import { j as jsxRuntimeExports, u as useNavigate, r as reactExports, e as useLocation, O as Outlet, d as useParams, f as useSearchParams, c as client, R as React, B as BrowserRouter, a as Routes, b as Route } from "./chunk-62JRHF6Z.js";
import { b as useLocalActivo, d as useEstadosLocales, g as usePerfilesLocales, h as ESTADOS_LOCAL, i as useEstadoLocal, j as cambiarLocalActivo, k as cambiarEstadoLocal, l as leerTodosPedidos, s as suscribirPedidos, m as actualizarEstadoPedido, n as useAgotados, o as usePerfilLocal, q as MAX_GALERIA, v as verPerfilLocal, t as guardarPerfilLocal, w as useHorario, x as guardarHorario, y as useProductos, z as useCategorias, A as validarNombreCategoria, B as agregarCategoria, C as renombrarCategoria, D as eliminarCategoria, F as quitarProducto, G as reponerProducto, H as retirarProducto, I as buscarProducto, J as actualizarProducto, K as agregarProducto, L as useGrupos, N as guardarGrupos, O as fijarGruposOpciones, P as cambiarDisponibilidad, Q as restablecerDisponibilidad } from "./pedidosComensal.js";
const URL_LOGOUT = "/sign-out";
const RUTA_PERFIL = "/local/perfil";
const LOCALES = [
  { id: 1, nombre: "Cafetería Central" },
  { id: 2, nombre: "Sanguchería pabellón E" },
  { id: 3, nombre: "Café de Biblioteca" },
  { id: 4, nombre: "Juguería La Fuente" }
];
function useMenu() {
  const [abierto, setAbierto] = reactExports.useState(false);
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!abierto) return void 0;
    const fuera = (e) => ref.current && !ref.current.contains(e.target) && setAbierto(false);
    const esc = (e) => e.key === "Escape" && setAbierto(false);
    document.addEventListener("mousedown", fuera);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", fuera);
      document.removeEventListener("keydown", esc);
    };
  }, [abierto]);
  return { abierto, setAbierto, ref };
}
function SelectorLocal() {
  const { abierto, setAbierto, ref } = useMenu();
  const localId = useLocalActivo();
  const estados = useEstadosLocales();
  const perfiles = usePerfilesLocales();
  const locales = LOCALES.map((local) => {
    var _a;
    return {
      ...local,
      nombre: ((_a = perfiles[local.id]) == null ? void 0 : _a.nombre) ?? local.nombre
    };
  });
  const actual = locales.find((local) => local.id === localId) || locales[0];
  const elegir = (id) => {
    cambiarLocalActivo(id);
    setAbierto(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tb-wrap", ref, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "selector",
        "aria-haspopup": "menu",
        "aria-expanded": abierto,
        onClick: () => setAbierto(!abierto),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "square" }),
          actual.nombre,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "caret" })
        ]
      }
    ),
    abierto && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tb-menu tb-menu-izq", role: "menu", children: locales.map((local) => {
      const estado = estados[local.id];
      const informacion = ESTADOS_LOCAL.find((opcion) => opcion.id === estado);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          role: "menuitemradio",
          "aria-checked": local.id === localId,
          className: `tb-item ${local.id === localId ? "sel" : ""}`,
          onClick: () => elegir(local.id),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `tb-punto ${estado}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: local.nombre }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: (informacion == null ? void 0 : informacion.texto) || "Cerrado" })
            ] })
          ]
        },
        local.id
      );
    }) })
  ] });
}
function EstadoLocal() {
  const { abierto, setAbierto, ref } = useMenu();
  const localId = useLocalActivo();
  const estado = useEstadoLocal(localId);
  const actual = ESTADOS_LOCAL.find((e) => e.id === estado) || ESTADOS_LOCAL[0];
  const elegir = (idEstado) => {
    cambiarEstadoLocal(idEstado, localId);
    setAbierto(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tb-wrap", ref, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: `status-btn ${estado}`,
        "aria-haspopup": "menu",
        "aria-expanded": abierto,
        onClick: () => setAbierto(!abierto),
        children: [
          actual.texto,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "caret" })
        ]
      }
    ),
    abierto && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tb-menu", role: "menu", children: ESTADOS_LOCAL.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        role: "menuitemradio",
        "aria-checked": e.id === estado,
        className: `tb-item ${e.id === estado ? "sel" : ""}`,
        onClick: () => elegir(e.id),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `tb-punto ${e.id}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: e.texto }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: e.desc })
          ] })
        ]
      },
      e.id
    )) })
  ] });
}
function MenuUsuario() {
  const navigate = useNavigate();
  const { abierto, setAbierto, ref } = useMenu();
  const cerrarSesion = () => {
    window.location.href = URL_LOGOUT;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tb-wrap", ref, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "user-pill",
        "aria-haspopup": "menu",
        "aria-expanded": abierto,
        onClick: () => setAbierto(!abierto),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "avatar", children: "CC" }),
          "Encargado",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "caret" })
        ]
      }
    ),
    abierto && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tb-menu", role: "menu", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "menuitem", className: "tb-item", onClick: () => {
        setAbierto(false);
        navigate(RUTA_PERFIL);
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Perfil del local" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "menuitem", className: "tb-item peligro", onClick: cerrarSesion, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Cerrar sesión" }) }) })
    ] })
  ] });
}
function NavbarLocal() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "topbar", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "topbar-left", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "brand", children: [
        "Campus Pide ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "· panel del local" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectorLocal, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "topbar-right", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-label", children: "Estado del local:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(EstadoLocal, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(MenuUsuario, {})
    ] })
  ] });
}
const SECCIONES_LOCAL = [
  {
    id: "perfil",
    ruta: "/local/perfil",
    titulo: "Perfil del local"
  },
  {
    "id": "editar",
    "ruta": "/local/perfil/editar",
    "titulo": "Editar perfil del local"
  },
  {
    "id": "bandeja",
    "ruta": "/local/bandeja",
    "titulo": "Bandeja del día"
  },
  {
    "id": "entrega",
    "ruta": "/local/entrega",
    "titulo": "Entrega contra código"
  },
  {
    "id": "resumen",
    "ruta": "/local/resumen",
    "titulo": "Resumen del día"
  },
  {
    "id": "carta",
    "ruta": "/local/carta",
    "titulo": "Mi carta"
  },
  {
    id: "nuevoProducto",
    ruta: "/local/carta/nuevo",
    titulo: "Nuevo producto"
  },
  {
    "id": "opciones",
    "ruta": "/local/opciones",
    "titulo": "Opciones y agregados"
  },
  {
    "id": "agotados",
    "ruta": "/local/agotados",
    "titulo": "Agotados del día"
  },
  {
    "id": "horario",
    "ruta": "/local/horario",
    "titulo": "Horario de atención"
  },
  {
    "id": "reseñas",
    "ruta": "/local/resenas",
    "titulo": "Reseñas"
  }
];
function rutaLocal(id) {
  return SECCIONES_LOCAL.find((seccion) => seccion.id === id).ruta;
}
const RUTAS = {
  bandeja: "/local/bandeja",
  entrega: "/local/entrega",
  resumen: "/local/resumen",
  carta: "/local/carta"
};
const fechaLocal = (fecha) => {
  const dia = new Date(fecha);
  return `${dia.getFullYear()}-${String(dia.getMonth() + 1).padStart(2, "0")}-${String(dia.getDate()).padStart(2, "0")}`;
};
const horaActual = () => (/* @__PURE__ */ new Date()).toTimeString().slice(0, 5);
const hoyLocal = () => fechaLocal(/* @__PURE__ */ new Date());
const ESTADOS = {
  recibido: "Recibido",
  preparacion: "En preparación",
  listo: "Listo para recoger",
  entregado: "Entregado",
  rechazado: "Rechazado",
  cancelado: "Cancelado",
  no_recogido: "No recogido",
  vencido: "Vencido"
};
const MOTIVOS_RECHAZO = [
  { id: "agotado", texto: "Producto agotado" },
  { id: "horario", texto: "Fuera del horario de atención" },
  { id: "capacidad", texto: "Capacidad de preparación llena" },
  { id: "otro", texto: "Otro motivo" }
];
const soles = (n) => `S/ ${Number(n).toFixed(2)}`;
const totalPedido = (p) => p.items.reduce((s, i) => s + i.importe, 0);
const nombreCorto = (n) => n.split(" ").slice(0, 2).join(" ");
const aMin = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const minutosHasta = (hhmm) => aMin(hhmm) - aMin(horaActual());
const ORDEN = ["recibido", "preparacion", "listo", "entregado"];
const nivel = (p) => ORDEN.reduce((n, k, i) => p.historial[k] ? i : n, 0);
const it = (cant, nombre, opciones, importe, nota) => ({ cant, nombre, opciones, importe, nota });
const c = (comensal, telefono, email, pedidosTotal, noRecogidos) => ({ comensal, telefono, email, pedidosTotal, noRecogidos });
let pedidosSemilla = [
  {
    codigo: "PED-4842",
    ...c("Mateo Rojas Ibáñez", "987 654 321", "mateo.rojas@aloe.ulima.edu.pe", 24, 0),
    recojo: "11:30",
    estado: "recibido",
    historial: { recibido: "11:20" },
    items: [it(2, "Menú ejecutivo", "Entrada del día · sin ají", 28), it(1, "Agua mineral", "Sin gas", 4), it(1, "Brownie", "", 4)]
  },
  {
    codigo: "PED-4843",
    ...c("Lucía Farfán Delgado", "986 112 340", "lucia.farfan@aloe.ulima.edu.pe", 11, 1),
    recojo: "11:30",
    estado: "recibido",
    historial: { recibido: "11:21" },
    items: [it(1, "Alfajor de maicena", "", 3.5)]
  },
  {
    codigo: "PED-4845",
    ...c("Diego Salazar Trigoso", "955 301 872", "diego.salazar@aloe.ulima.edu.pe", 7, 0),
    recojo: "12:00",
    estado: "recibido",
    historial: { recibido: "11:22" },
    items: [it(1, "Menú ejecutivo", "Segundo: lomo saltado", 14), it(1, "Gaseosa", "Personal · helada", 4)]
  },
  {
    codigo: "PED-4821",
    ...c("Mateo Rojas Ibáñez", "987 654 321", "mateo.rojas@aloe.ulima.edu.pe", 24, 0),
    recojo: "11:30",
    estado: "preparacion",
    historial: { recibido: "11:02", preparacion: "11:14" },
    items: [
      it(2, "Sándwich de pollo deshilachado", "Pan francés · agregar queso · en el local", 23, "sin cebolla, por favor."),
      it(1, "Jugo surtido", "Tamaño grande · sin azúcar", 9),
      it(1, "Café pasado", "Empaque para llevar", 4)
    ]
  },
  {
    codigo: "PED-4830",
    ...c("Camila Ayala Prado", "944 210 118", "camila.ayala@aloe.ulima.edu.pe", 15, 0),
    recojo: "12:00",
    estado: "preparacion",
    historial: { recibido: "11:10", preparacion: "11:18" },
    items: [it(1, "Wrap de pollo", "Salsa criolla", 11), it(1, "Jugo de naranja", "Sin azúcar", 6), it(1, "Brownie", "", 4.5), it(1, "Café americano", "", 3.5)]
  },
  {
    codigo: "PED-4835",
    ...c("Andrea Núñez Lozano", "933 876 120", "andrea.nunez@aloe.ulima.edu.pe", 9, 0),
    recojo: "11:00",
    estado: "listo",
    historial: { recibido: "10:41", preparacion: "10:48", listo: "11:10" },
    items: [it(1, "Café pasado", "Empaque para llevar", 4), it(1, "Alfajor de maicena", "", 3.5)]
  },
  {
    codigo: "PED-4838",
    ...c("Joaquín Bravo Mena", "922 118 604", "joaquin.bravo@aloe.ulima.edu.pe", 3, 0),
    recojo: "11:00",
    estado: "listo",
    historial: { recibido: "10:44", preparacion: "10:52", listo: "11:12" },
    items: [it(1, "Sándwich mixto", "Pan ciabatta", 9), it(1, "Gaseosa", "Personal", 4)]
  },
  {
    codigo: "PED-4805",
    ...c("Renzo Vílchez Paredes", "911 440 275", "renzo.vilchez@aloe.ulima.edu.pe", 31, 2),
    recojo: "10:30",
    estado: "entregado",
    historial: { recibido: "10:05", preparacion: "10:12", listo: "10:28", entregado: "10:34" },
    items: [it(1, "Pan con pollo", "", 8.5), it(1, "Café americano", "", 4)]
  },
  {
    codigo: "PED-4808",
    ...c("Paula Zegarra Ruiz", "977 530 019", "paula.zegarra@aloe.ulima.edu.pe", 12, 0),
    recojo: "10:30",
    estado: "entregado",
    historial: { recibido: "10:08", preparacion: "10:15", listo: "10:30", entregado: "10:41" },
    items: [it(1, "Empanada de queso", "", 4.5)]
  },
  {
    codigo: "PED-4812",
    ...c("Sofía Cárdenas Loayza", "966 204 713", "sofia.cardenas@aloe.ulima.edu.pe", 18, 0),
    recojo: "11:00",
    estado: "entregado",
    historial: { recibido: "10:20", preparacion: "10:30", listo: "10:58", entregado: "11:05" },
    items: [it(1, "Menú ejecutivo", "", 14), it(1, "Jugo surtido", "", 4), it(1, "Brownie", "", 3)]
  },
  {
    codigo: "PED-4790",
    ...c("Lucía Farfán Delgado", "986 112 340", "lucia.farfan@aloe.ulima.edu.pe", 11, 1),
    recojo: "10:30",
    estado: "vencido",
    vencidoMin: 22,
    historial: { recibido: "10:05", preparacion: "10:12", listo: "10:25" },
    items: [it(1, "Wrap de pollo", "", 8), it(1, "Gaseosa", "", 4)]
  },
  {
    codigo: "PED-4795",
    ...c("Valeria Quispe Mena", "955 667 201", "valeria.quispe@aloe.ulima.edu.pe", 5, 0),
    recojo: "10:30",
    estado: "vencido",
    vencidoMin: 18,
    historial: { recibido: "10:10", preparacion: "10:15", listo: "10:28" },
    items: [it(1, "Tequeños", "x6", 5)]
  }
].map((pedido) => ({ ...pedido, idLocal: 1, fecha: "2026-09-15" }));
function estadoEnLocal(pedido, ahora = /* @__PURE__ */ new Date()) {
  if (pedido.estado !== "listo") return pedido.estado;
  const minutosPasados = Math.floor((ahora.getTime() - new Date(pedido.fechaRecojo).getTime()) / 6e4);
  return minutosPasados > 15 ? "vencido" : "listo";
}
function adaptarPedido(pedido) {
  const estado = estadoEnLocal(pedido);
  const vencidoMin = estado === "vencido" ? Math.floor((Date.now() - new Date(pedido.fechaRecojo).getTime()) / 6e4) : 0;
  const historial = Object.fromEntries(pedido.historial.map((paso) => [
    paso.estado,
    new Date(paso.fecha).toTimeString().slice(0, 5)
  ]));
  if (pedido.estado === "rechazado" || pedido.estado === "cancelado" || pedido.estado === "no_recogido") {
    historial.cierre = historial[pedido.estado];
  }
  return {
    codigo: pedido.codigo,
    idLocal: pedido.idLocal,
    fecha: fechaLocal(pedido.fechaRecojo),
    recojo: pedido.horaRecojo,
    estado,
    vencidoMin,
    historial,
    comensal: pedido.comensal || `Comensal ${pedido.usuarioId}`,
    telefono: pedido.telefono || "",
    email: pedido.email || "",
    pedidosTotal: 1,
    noRecogidos: 0,
    motivo: pedido.motivoRechazo || "",
    detalle: pedido.detalleRechazo || "",
    items: pedido.items.map((item) => ({
      cant: item.cantidad,
      nombre: item.nombre,
      opciones: item.opciones.map((opcion) => `${opcion.grupo}: ${opcion.nombre}`).join(" · "),
      importe: item.importe,
      nota: item.nota
    }))
  };
}
let pedidos = [...leerTodosPedidos().map(adaptarPedido), ...pedidosSemilla];
const listeners$1 = /* @__PURE__ */ new Set();
const emit$1 = () => listeners$1.forEach((l) => l());
const subscribe$1 = (l) => {
  listeners$1.add(l);
  return () => listeners$1.delete(l);
};
const getSnapshot$1 = () => pedidos;
const usePedidos = () => reactExports.useSyncExternalStore(subscribe$1, getSnapshot$1, getSnapshot$1);
const sincronizar = () => {
  pedidos = [...leerTodosPedidos().map(adaptarPedido), ...pedidosSemilla];
  emit$1();
};
suscribirPedidos(sincronizar);
if (typeof window !== "undefined") setInterval(sincronizar, 6e4);
const actualizar = (codigo, estado, fn, motivo = "", detalle = "") => {
  if (leerTodosPedidos().some((pedido) => pedido.codigo === codigo)) {
    return actualizarEstadoPedido(codigo, estado, motivo, detalle);
  }
  const anterior = pedidosSemilla.find((pedido) => pedido.codigo === codigo);
  if (!anterior) return false;
  pedidosSemilla = pedidosSemilla.map((pedido) => pedido.codigo === codigo ? fn(pedido) : pedido);
  sincronizar();
  return true;
};
const acciones = {
  preparar: (codigo) => actualizar(codigo, "preparacion", (p) => ({ ...p, estado: "preparacion", historial: { ...p.historial, preparacion: horaActual() } })),
  marcarListo: (codigo) => actualizar(codigo, "listo", (p) => ({ ...p, estado: "listo", historial: { ...p.historial, listo: horaActual() } })),
  volverARecibido: (codigo) => actualizar(codigo, "recibido", (p) => ({ ...p, estado: "recibido", historial: { recibido: p.historial.recibido } })),
  volverAPreparacion: (codigo) => actualizar(codigo, "preparacion", (p) => {
    const { listo, ...resto } = p.historial;
    return { ...p, estado: "preparacion", historial: resto };
  }),
  rechazar: (codigo, motivo, detalle) => {
    var _a;
    return actualizar(codigo, "rechazado", (p) => ({
      ...p,
      estado: "rechazado",
      motivo,
      detalle,
      historial: { ...p.historial, cierre: horaActual() }
    }), ((_a = MOTIVOS_RECHAZO.find((opcion) => opcion.id === motivo)) == null ? void 0 : _a.texto) || motivo, detalle);
  },
  entregar: (codigo) => actualizar(codigo, "entregado", (p) => ({ ...p, estado: "entregado", historial: { ...p.historial, entregado: horaActual() } })),
  noRecogido: (codigo) => actualizar(codigo, "no_recogido", (p) => ({ ...p, estado: "no_recogido", historial: { ...p.historial, cierre: horaActual() } }))
};
const useEnCola = () => {
  const idLocal = useLocalActivo();
  const pedidos2 = usePedidos();
  return pedidos2.filter((p) => p.idLocal === idLocal && p.fecha === hoyLocal() && ["recibido", "preparacion", "listo"].includes(p.estado)).length;
};
function SidebarLocal() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const enCola = useEnCola();
  const idLocal = useLocalActivo();
  const agotados = useAgotados(idLocal);
  const link = (id, texto, extra = null) => {
    const ruta = rutaLocal(id);
    const activa = id === "perfil" ? pathname === "/local" || pathname.startsWith("/local/perfil") : pathname.replace(/\/$/, "") === ruta;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => navigate(ruta),
        className: `side-link ${activa ? "active" : ""}`,
        "aria-current": activa ? "page" : void 0,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: texto }),
          extra
        ]
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "sidebar", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "side-group", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "side-title", children: "ATENCIÓN" }),
      link("bandeja", "Bandeja del día", enCola > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "count pill", children: enCola })),
      link("entrega", "Entrega contra código"),
      link("resumen", "Resumen del día")
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "side-group", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "side-title", children: "CARTA" }),
      link("carta", "Mi carta"),
      link("opciones", "Opciones y agregados"),
      link("agotados", "Agotados del día", agotados > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "count", children: agotados }))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "side-group", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "side-title", children: "LOCAL" }),
      link("perfil", "Perfil del local"),
      link("horario", "Horario de atención"),
      link("reseñas", "Reseñas")
    ] })
  ] });
}
function FooterLocal() {
  const idLocal = useLocalActivo();
  const perfil = usePerfilLocal(idLocal);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "footer", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "footer-left", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Campus Pide · panel del local" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Soporte: campuspide@ulima.edu.pe" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Anexo 1180" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      "Local seleccionado: ",
      perfil.nombre
    ] })
  ] });
}
const DURACION_MS = 4e3;
let avisos = [];
let siguiente = 1;
const listeners = /* @__PURE__ */ new Set();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const getSnapshot = () => avisos;
function cerrarAviso(id) {
  avisos = avisos.filter((a) => a.id !== id);
  emit();
}
function mostrarAviso(texto, tipo = "ok") {
  const id = siguiente++;
  avisos = [...avisos, { id, texto, tipo }];
  emit();
  setTimeout(() => cerrarAviso(id), DURACION_MS);
}
function Avisos() {
  const lista = reactExports.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "av-pila", role: "status", "aria-live": "polite", children: lista.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `av-aviso ${a.tipo}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "av-icono", "aria-hidden": "true", children: a.tipo === "error" ? "✕" : "✓" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: a.texto }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "av-cerrar", "aria-label": "Cerrar aviso", onClick: () => cerrarAviso(a.id), children: "×" })
  ] }, a.id)) });
}
function LocalLayout() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "app", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(NavbarLocal, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "body", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SidebarLocal, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "main", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FooterLocal, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Avisos, {})
  ] });
}
function PerfilLocal() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const idLocal = useLocalActivo();
  const perfil = usePerfilLocal(idLocal);
  const estado = useEstadoLocal(idLocal);
  const actual = ESTADOS_LOCAL.find((e) => e.id === estado);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "page-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "crumb", children: "Local › Perfil del local" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "page-title", children: "Perfil del local" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "btn-edit", onClick: () => navigate(rutaLocal("editar")), children: "Editar perfil" })
    ] }),
    (state == null ? void 0 : state.guardado) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ag-aviso", role: "status", style: { marginTop: 0, marginBottom: 14 }, children: "✔ Guardamos los cambios del perfil." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "profile", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card", children: [
      perfil.galeria[0] ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: "cover", src: perfil.galeria[0], alt: `Portada de ${perfil.nombre}` }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stripe cover", children: "foto de portada del local" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-body", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "biz", children: [
          perfil.logo ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: "logo", src: perfil.logo, alt: `Logotipo de ${perfil.nombre}` }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stripe logo", "aria-label": "Sin logotipo" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "biz-name-row", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "biz-name", children: perfil.nombre }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `badge ${estado === "abierto" ? "open" : estado}`, children: actual.texto }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge pub", children: "Publicado en el directorio" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "biz-meta", children: [
              perfil.ubicacion,
              " · ",
              perfil.sede,
              " · RUC ",
              perfil.ruc
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "biz-desc", children: perfil.descripcion })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "gallery", children: Array.from({ length: MAX_GALERIA }, (_, i) => perfil.galeria[i] ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: perfil.galeria[i], alt: `Foto ${i + 1} de ${perfil.nombre}` }, i) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stripe", children: i === MAX_GALERIA - 1 && perfil.galeria.length === 0 ? "galería del local" : "" }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "meta", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "meta-label", children: "CORREO" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "meta-value", children: perfil.correo })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "meta-label", children: "TELÉFONO" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "meta-value", children: perfil.telefono })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "meta-label", children: "PREPARACIÓN PROMEDIO" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "meta-value", children: perfil.preparacion })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "meta-label", children: "CALIFICACIÓN" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "meta-value", children: perfil.calificacion })
          ] })
        ] })
      ] })
    ] }) })
  ] });
}
const MAX_DESC$1 = 240;
const LADO_LOGO_MIN = 400;
const ANCHO_FOTO_MIN = 800;
const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ETIQUETAS$1 = {
  nombre: "nombre comercial",
  ubicacion: "ubicación",
  descripcion: "descripción",
  correo: "correo",
  telefono: "teléfono"
};
function cargarImagen(archivo) {
  return new Promise((resolve, reject) => {
    if (!archivo.type.startsWith("image/")) return reject(new Error("El archivo debe ser una imagen."));
    const url = URL.createObjectURL(archivo);
    const img = new Image();
    img.onload = () => resolve({ url, ancho: img.naturalWidth, alto: img.naturalHeight });
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("No se pudo leer la imagen."));
    };
    img.src = url;
  });
}
const formatearTelefono = (t) => t.replace(/\D/g, "").replace(/(\d{3})(?=\d)/g, "$1 ");
const MINIATURA = { width: 90, height: 65, borderRadius: 8, objectFit: "cover" };
function FormularioPerfil({ idLocal }) {
  const navigate = useNavigate();
  const inicial = reactExports.useRef(verPerfilLocal(idLocal)).current;
  const [form, setForm] = reactExports.useState({
    nombre: inicial.nombre,
    ubicacion: inicial.ubicacion,
    descripcion: inicial.descripcion,
    correo: inicial.correo,
    telefono: inicial.telefono
  });
  const [logo, setLogo] = reactExports.useState(inicial.logo);
  const [galeria, setGaleria] = reactExports.useState(inicial.galeria);
  const [errorLogo, setErrorLogo] = reactExports.useState("");
  const [errorGaleria, setErrorGaleria] = reactExports.useState("");
  const [intento, setIntento] = reactExports.useState(false);
  const [tocados, setTocados] = reactExports.useState({});
  const inputLogo = reactExports.useRef(null);
  const inputGaleria = reactExports.useRef(null);
  const cambiar = (campo, valor) => setForm((prev) => ({ ...prev, [campo]: valor }));
  const tocar = (campo) => setTocados((prev) => ({ ...prev, [campo]: true }));
  const telefonoDigitos = form.telefono.replace(/\D/g, "");
  const errores = {
    nombre: form.nombre.trim().length < 3 ? "Ingresa el nombre comercial (mínimo 3 caracteres)." : "",
    ubicacion: form.ubicacion.trim() === "" ? "Indica dónde queda tu local en el campus." : "",
    descripcion: form.descripcion.trim() === "" ? "Escribe una descripción breve del local." : form.descripcion.length > MAX_DESC$1 ? `Máximo ${MAX_DESC$1} caracteres.` : "",
    correo: !REGEX_CORREO.test(form.correo.trim()) ? "Ingresa un correo válido." : "",
    telefono: telefonoDigitos.length !== 9 ? "El teléfono debe tener 9 dígitos." : ""
  };
  const faltantes = Object.keys(errores).filter((c2) => errores[c2]).map((c2) => ETIQUETAS$1[c2]);
  const hayErrores = faltantes.length > 0;
  const mostrar = (campo) => intento || tocados[campo] ? errores[campo] : "";
  const mostrarAviso2 = (intento || Object.keys(tocados).length > 0) && hayErrores;
  const cambios = [];
  if (form.nombre !== inicial.nombre || form.ubicacion !== inicial.ubicacion || form.correo !== inicial.correo || form.telefono !== inicial.telefono) cambios.push("los datos");
  if (form.descripcion !== inicial.descripcion) cambios.push("la descripción");
  if (JSON.stringify(galeria) !== JSON.stringify(inicial.galeria)) cambios.push("la galería");
  if (logo !== inicial.logo) cambios.push("el logotipo");
  const textoCambios = cambios.length > 1 ? `${cambios.slice(0, -1).join(", ")} y ${cambios[cambios.length - 1]}` : cambios[0];
  const elegirLogo = async (e) => {
    const archivo = e.target.files[0];
    e.target.value = "";
    if (!archivo) return;
    try {
      const img = await cargarImagen(archivo);
      if (img.ancho !== img.alto || img.ancho < LADO_LOGO_MIN) {
        URL.revokeObjectURL(img.url);
        setErrorLogo(`El logotipo debe ser cuadrado y de al menos ${LADO_LOGO_MIN} × ${LADO_LOGO_MIN} px.`);
        return;
      }
      setErrorLogo("");
      setLogo(img.url);
    } catch (err) {
      setErrorLogo(err.message);
    }
  };
  const agregarFotos = async (e) => {
    const archivos = Array.from(e.target.files);
    e.target.value = "";
    if (archivos.length === 0) return;
    let lista = galeria;
    let aviso = "";
    for (const archivo of archivos) {
      if (lista.length >= MAX_GALERIA) {
        aviso = `Máximo ${MAX_GALERIA} fotografías.`;
        break;
      }
      try {
        const img = await cargarImagen(archivo);
        if (img.ancho < ANCHO_FOTO_MIN) {
          URL.revokeObjectURL(img.url);
          aviso = `Cada foto debe tener al menos ${ANCHO_FOTO_MIN} px de ancho.`;
          continue;
        }
        lista = [...lista, img.url];
      } catch (err) {
        aviso = err.message;
      }
    }
    setGaleria(lista);
    setErrorGaleria(aviso);
  };
  const quitarFoto = (i) => {
    setGaleria((prev) => prev.filter((_, idx) => idx !== i));
    setErrorGaleria("");
  };
  const cancelar = () => {
    if (cambios.length > 0 && !window.confirm("Tienes cambios sin guardar. ¿Salir de todos modos?")) return;
    navigate(rutaLocal("perfil"));
  };
  const guardar = () => {
    setIntento(true);
    if (hayErrores) return;
    guardarPerfilLocal({
      nombre: form.nombre.trim(),
      ubicacion: form.ubicacion.trim(),
      descripcion: form.descripcion.trim(),
      correo: form.correo.trim(),
      telefono: formatearTelefono(form.telefono),
      logo,
      galeria
    }, idLocal);
    navigate(rutaLocal("perfil"), { state: { guardado: true } });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "page-head", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "crumb", children: [
        "Local ›",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "crumb-link", onClick: cancelar, children: "Perfil del local" }),
        " ",
        "› Editar"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "page-title", children: "Editar perfil del local" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card card-body np-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-layout", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-form", children: [
        mostrarAviso2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-banner", role: "alert", children: [
          "Revisa ",
          faltantes.length,
          " ",
          faltantes.length === 1 ? "campo" : "campos",
          " antes de guardar.",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "np-banner-detalle", children: [
            "Falta: ",
            faltantes.join(", "),
            "."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", htmlFor: "ep-nombre", children: "NOMBRE COMERCIAL" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "ep-nombre",
                type: "text",
                className: `np-input ${mostrar("nombre") ? "error" : ""}`,
                value: form.nombre,
                onChange: (e) => cambiar("nombre", e.target.value),
                onBlur: () => tocar("nombre")
              }
            ),
            mostrar("nombre") && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", children: errores.nombre })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", htmlFor: "ep-ubicacion", children: "UBICACIÓN EN EL CAMPUS" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "ep-ubicacion",
                type: "text",
                className: `np-input ${mostrar("ubicacion") ? "error" : ""}`,
                value: form.ubicacion,
                onChange: (e) => cambiar("ubicacion", e.target.value),
                onBlur: () => tocar("ubicacion")
              }
            ),
            mostrar("ubicacion") && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", children: errores.ubicacion })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", htmlFor: "ep-desc", children: "DESCRIPCIÓN" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            id: "ep-desc",
            rows: 4,
            className: `np-input ${mostrar("descripcion") ? "error" : ""}`,
            maxLength: MAX_DESC$1,
            value: form.descripcion,
            onChange: (e) => cambiar("descripcion", e.target.value),
            onBlur: () => tocar("descripcion")
          }
        ),
        mostrar("descripcion") ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", children: errores.descripcion }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "np-hint", children: [
          "Máximo ",
          MAX_DESC$1,
          " caracteres. Van ",
          form.descripcion.length,
          "."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", htmlFor: "ep-correo", children: "CORREO DE CONTACTO" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "ep-correo",
                type: "email",
                className: `np-input ${mostrar("correo") ? "error" : ""}`,
                value: form.correo,
                onChange: (e) => cambiar("correo", e.target.value),
                onBlur: () => tocar("correo")
              }
            ),
            mostrar("correo") && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", children: errores.correo })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", htmlFor: "ep-telefono", children: "TELÉFONO" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "ep-telefono",
                type: "text",
                inputMode: "tel",
                className: `np-input ${mostrar("telefono") ? "error" : ""}`,
                value: form.telefono,
                onChange: (e) => cambiar("telefono", e.target.value.replace(/[^\d\s]/g, "")),
                onBlur: () => tocar("telefono")
              }
            ),
            mostrar("telefono") && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", children: errores.telefono })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", children: "FOTOGRAFÍAS DEL LOCAL" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 12, marginTop: 10, alignItems: "center", flexWrap: "wrap" }, children: [
          galeria.map((url, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "relative", ...MINIATURA }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: url, alt: `Foto ${i + 1} del local`, style: MINIATURA }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "aria-label": `Quitar foto ${i + 1}`,
                onClick: () => quitarFoto(i),
                style: {
                  position: "absolute",
                  top: -6,
                  right: -6,
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  border: "none",
                  background: "#d32f2f",
                  color: "#fff",
                  fontSize: 12,
                  cursor: "pointer"
                },
                children: "✕"
              }
            )
          ] }, url)),
          galeria.length < MAX_GALERIA && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Agregar fotografía",
              onClick: () => inputGaleria.current.click(),
              style: {
                ...MINIATURA,
                border: "2px dashed #e0e0e0",
                background: "#fff",
                color: "#d32f2f",
                fontSize: 20,
                fontWeight: "bold",
                cursor: "pointer"
              },
              children: "+"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: inputGaleria, type: "file", accept: "image/*", multiple: true, hidden: true, onChange: agregarFotos })
        ] }),
        errorGaleria ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", children: errorGaleria }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "np-hint", children: [
          "Hasta ",
          MAX_GALERIA,
          " fotos, de al menos ",
          ANCHO_FOTO_MIN,
          " px de ancho. Van ",
          galeria.length,
          "."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-acciones", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hor-btn ghost", onClick: cancelar, children: "Cancelar" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hor-btn primary", onClick: guardar, disabled: intento && hayErrores, children: "Guardar cambios" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", children: "LOGOTIPO" }),
        logo ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logo, alt: "Logotipo del local", className: "np-prev-foto", style: { borderRadius: 12 } }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stripe np-prev-foto", style: { borderRadius: 12 }, children: "logotipo 1:1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "np-btn-foto",
            style: { width: "100%", marginTop: 12 },
            onClick: () => inputLogo.current.click(),
            children: logo ? "Cambiar logotipo" : "Subir logotipo"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: inputLogo, type: "file", accept: "image/*", hidden: true, onChange: elegirLogo }),
        errorLogo ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", children: errorLogo }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "np-hint", children: [
          "Cuadrado, mínimo ",
          LADO_LOGO_MIN,
          " × ",
          LADO_LOGO_MIN,
          " px."
        ] }),
        cambios.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            role: "status",
            style: {
              marginTop: 20,
              background: "#fff8e1",
              border: "1px solid #ffe082",
              borderRadius: 8,
              padding: "12px 14px",
              fontSize: 12,
              color: "#8d6e63",
              lineHeight: 1.4
            },
            children: [
              "Tienes cambios sin guardar en ",
              textoCambios,
              "."
            ]
          }
        )
      ] })
    ] }) })
  ] });
}
function EditarPerfil() {
  const idLocal = useLocalActivo();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    FormularioPerfil,
    {
      idLocal
    },
    idLocal
  );
}
function SeccionPendiente({ titulo }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "crumb", children: [
      "Local › ",
      titulo
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "page-title", children: titulo }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Esta sección está pendiente de implementación." })
  ] });
}
const PASO = 30;
const FORMATO = /^([01]\d|2[0-3]):[0-5]\d$/;
const aMinutos = (h) => {
  const [hh, mm] = h.split(":").map(Number);
  return hh * 60 + mm;
};
const aHora = (min) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
const copiar = (lista) => lista.map((d) => ({ ...d }));
const horasValidas = (d) => FORMATO.test(d.apertura) && FORMATO.test(d.cierre);
const rangoValido = (d) => horasValidas(d) && aMinutos(d.cierre) - aMinutos(d.apertura) >= PASO;
const filaInvalida = (d) => d.abierto && !rangoValido(d);
function generarFranjas(d) {
  const franjas = [];
  for (let t = aMinutos(d.apertura); t + PASO <= aMinutos(d.cierre); t += PASO) {
    franjas.push(aHora(t));
  }
  return franjas;
}
function CampoHora({ valor, deshabilitado, cambiado, error, onChange, onFocus }) {
  const normalizar2 = (v) => {
    const solo = v.replace(/\D/g, "");
    if (/^\d{3,4}$/.test(solo)) {
      const s = solo.padStart(4, "0");
      return `${s.slice(0, 2)}:${s.slice(2)}`;
    }
    return v;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type: "text",
      inputMode: "numeric",
      maxLength: 5,
      placeholder: "HH:MM",
      className: `hor-input ${cambiado ? "cambiado" : ""} ${error ? "error" : ""}`,
      value: deshabilitado ? "" : valor,
      disabled: deshabilitado,
      onChange: (e) => onChange(e.target.value.replace(/[^\d:]/g, "")),
      onBlur: (e) => onChange(normalizar2(e.target.value)),
      onFocus
    }
  );
}
function HorarioAtencion() {
  const guardado = useHorario();
  const [dias, setDias] = reactExports.useState(() => copiar(guardado));
  const [diaVista, setDiaVista] = reactExports.useState(4);
  const [guardadoOk, setGuardadoOk] = reactExports.useState(false);
  const hayCambios = JSON.stringify(dias) !== JSON.stringify(guardado);
  const hayErrores = dias.some(filaInvalida);
  const cambiar = (i, campo, valor) => {
    setDias((prev) => prev.map((d2, idx) => idx === i ? { ...d2, [campo]: valor } : d2));
    setDiaVista(i);
    setGuardadoOk(false);
  };
  const descartar = () => {
    setDias(copiar(guardado));
    setGuardadoOk(false);
  };
  const guardar = () => {
    guardarHorario(dias);
    setGuardadoOk(true);
  };
  const d = dias[diaVista];
  const original = guardado[diaVista];
  const franjas = d.abierto && rangoValido(d) ? generarFranjas(d) : [];
  let chips = [];
  if (franjas.length > 0) {
    const visibles = franjas.length > 11 ? [...franjas.slice(0, 8), "...", ...franjas.slice(-2)] : franjas;
    chips = [
      ...visibles.map((t) => ({ texto: t, tipo: t === "..." ? "puntos" : "normal" })),
      { texto: d.cierre, tipo: "cerrada" }
      // la hora de cierre ya no se ofrece
    ];
  }
  const cierreAdelantado = d.abierto && original.abierto && horasValidas(d) && d.cierre !== original.cierre && aMinutos(d.cierre) < aMinutos(original.cierre);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "page-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "crumb", children: "Local › Horario de atención" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "page-title", children: "Horario de atención" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "page-sub", children: "Las franjas de recojo se generan cada 30 minutos dentro de tu horario." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "page-actions", children: [
        guardadoOk && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hor-ok", children: "Horario guardado" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "hor-btn ghost",
            onClick: descartar,
            disabled: !hayCambios,
            children: "Descartar"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "hor-btn primary",
            onClick: guardar,
            disabled: !hayCambios || hayErrores,
            children: "Guardar horario"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hor-layout", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card card-body", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hor-row hor-head", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "DÍA" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "APERTURA" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "CIERRE" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "ESTADO" })
        ] }),
        dias.map((fila, i) => {
          const aperturaMal = fila.abierto && !FORMATO.test(fila.apertura);
          const cierreMal = fila.abierto && (!FORMATO.test(fila.cierre) || horasValidas(fila) && !rangoValido(fila));
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `hor-row ${fila.abierto ? "" : "cerrado"}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hor-dia", children: fila.dia }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CampoHora,
              {
                valor: fila.apertura,
                deshabilitado: !fila.abierto,
                cambiado: fila.apertura !== guardado[i].apertura,
                error: aperturaMal,
                onChange: (v) => cambiar(i, "apertura", v),
                onFocus: () => setDiaVista(i)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CampoHora,
              {
                valor: fila.cierre,
                deshabilitado: !fila.abierto,
                cambiado: fila.cierre !== guardado[i].cierre,
                error: cierreMal,
                onChange: (v) => cambiar(i, "cierre", v),
                onFocus: () => setDiaVista(i)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "hor-switch", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "checkbox",
                  role: "switch",
                  checked: fila.abierto,
                  onChange: (e) => cambiar(i, "abierto", e.target.checked)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hor-slider" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `hor-estado ${fila.abierto ? "on" : ""}`, children: fila.abierto ? "Abierto" : "Cerrado" })
            ] })
          ] }, fila.dia);
        })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "card card-body hor-prev", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hor-prev-title", children: [
          "VISTA PREVIA · FRANJAS DEL ",
          d.dia.toUpperCase()
        ] }),
        !d.abierto && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hor-nota", children: "Este día está cerrado: no se generan franjas." }),
        d.abierto && franjas.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hor-nota error", children: "Revisa las horas: usa el formato HH:MM y deja al menos 30 minutos entre la apertura y el cierre." }),
        chips.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hor-chips", children: chips.map((c2, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `hor-chip ${c2.tipo}`, children: c2.texto }, idx)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "hor-nota", children: [
            "Se generan ",
            franjas.length,
            " franjas de ",
            PASO,
            " minutos entre ",
            franjas[0],
            " y",
            " ",
            franjas[franjas.length - 1],
            ". La última franja cierra ",
            PASO,
            " minutos antes del cierre."
          ] })
        ] }),
        cierreAdelantado && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hor-aviso", children: [
          "Cambiaste el cierre del ",
          d.dia.toLowerCase(),
          " de ",
          original.cierre,
          " a ",
          d.cierre,
          ". Los pedidos ya aceptados para franjas posteriores se mantienen."
        ] })
      ] })
    ] })
  ] });
}
function ModalConfirmar({
  titulo,
  texto,
  boton = "Confirmar",
  peligro = false,
  onCancelar,
  onConfirmar
}) {
  reactExports.useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onCancelar();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onCancelar]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mr-overlay", onMouseDown: (e) => e.target === e.currentTarget && onCancelar(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mr-modal", role: "alertdialog", "aria-modal": "true", "aria-labelledby": "mc-titulo", "aria-describedby": "mc-texto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "mc-titulo", className: "mr-titulo", children: titulo }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { id: "mc-texto", className: "mr-sub", children: texto }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mr-acciones", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn", onClick: onCancelar, children: "Volver" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: `ped-btn ${peligro ? "danger" : "dark"}`, onClick: onConfirmar, autoFocus: true, children: boton })
    ] })
  ] }) });
}
const POR_PAGINA$1 = 5;
function MiCarta() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const idLocal = useLocalActivo();
  const productos = useProductos(idLocal);
  const categorias = useCategorias(idLocal);
  const [categoriaId, setCategoriaId] = reactExports.useState((state == null ? void 0 : state.categoria) ?? "desayunos");
  const [busqueda, setBusqueda] = reactExports.useState("");
  const [filtro, setFiltro] = reactExports.useState("todas");
  const [pagina, setPagina] = reactExports.useState(1);
  const [editorCat, setEditorCat] = reactExports.useState(null);
  const [errorCat, setErrorCat] = reactExports.useState("");
  const [confirmar, setConfirmar] = reactExports.useState(null);
  const categoria = categorias.find((c2) => c2.id === categoriaId) ?? categorias[0];
  const conteo = (id) => productos.filter((p) => p.categoria === id).length;
  const totalAgotados = productos.filter((p) => !p.disponible && !p.retirado).length;
  const totalRetirados = productos.filter((p) => p.retirado).length;
  const deLaCategoria = productos.filter((p) => p.categoria === categoria.id);
  const filtrados = deLaCategoria.filter((p) => {
    const texto = `${p.nombre} ${p.descripcion}`.toLowerCase();
    const coincideTexto = texto.includes(busqueda.trim().toLowerCase());
    const coincideDisp = filtro === "todas" || filtro === "disponibles" && p.disponible && !p.retirado || filtro === "agotados" && !p.disponible && !p.retirado || filtro === "retirados" && p.retirado;
    return coincideTexto && coincideDisp;
  });
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA$1));
  const paginaActual = Math.min(pagina, totalPaginas);
  const visibles = filtrados.slice(
    (paginaActual - 1) * POR_PAGINA$1,
    paginaActual * POR_PAGINA$1
  );
  const elegirCategoria = (id) => {
    setCategoriaId(id);
    setBusqueda("");
    setFiltro("todas");
    setPagina(1);
  };
  const abrirNueva = () => {
    setEditorCat({ modo: "nueva", nombre: "" });
    setErrorCat("");
  };
  const abrirEditar = () => {
    setEditorCat({ modo: "editar", nombre: categoria.nombre });
    setErrorCat("");
  };
  const guardarCategoria = () => {
    const idActual = editorCat.modo === "editar" ? categoria.id : null;
    const error = validarNombreCategoria(editorCat.nombre, idActual, idLocal);
    if (error) return setErrorCat(error);
    if (editorCat.modo === "nueva") {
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
    texto: "Solo se puede eliminar si no tiene productos. Esta acción no se puede deshacer.",
    boton: "Eliminar categoría",
    peligro: true,
    onSi: () => {
      const siguiente2 = categorias.find((c2) => c2.id !== categoria.id);
      const motivo = eliminarCategoria(categoria.id, idLocal);
      if (motivo) return mostrarAviso(motivo, "error");
      elegirCategoria(siguiente2.id);
      mostrarAviso(`Categoría «${categoria.nombre}» eliminada.`);
    }
  });
  const quitar = (producto) => setConfirmar({
    titulo: `Quitar «${producto.nombre}» de tu carta`,
    texto: "Se elimina del todo, con su foto y sus opciones. Si solo quieres ocultarlo por un tiempo, usa «Retirar».",
    boton: "Quitar producto",
    peligro: true,
    onSi: () => {
      quitarProducto(producto.id);
      mostrarAviso(`«${producto.nombre}» se quitó de tu carta.`);
    }
  });
  const alternarRetiro = (producto) => {
    if (producto.retirado) {
      reponerProducto(producto.id);
      mostrarAviso(`«${producto.nombre}» volvió a tu carta.`);
      return;
    }
    setConfirmar({
      titulo: `Retirar «${producto.nombre}» de la carta`,
      texto: "El comensal dejará de verlo. Lo conservas aquí con su foto y sus opciones y puedes reponerlo cuando quieras.",
      boton: "Retirar de la carta",
      onSi: () => {
        retirarProducto(producto.id);
        mostrarAviso(`«${producto.nombre}» se retiró de la carta.`);
      }
    });
  };
  const editar = (producto) => {
    navigate(`/local/carta/${producto.id}/editar`, { state: { categoriaInicial: categoria.id } });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "page-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "crumb", children: [
          "Carta › Mi carta › ",
          categoria.nombre
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "page-title", children: "Mi carta" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "page-sub", children: [
          productos.length,
          " productos en ",
          categorias.length,
          " categorías · ",
          totalAgotados,
          " agotados hoy · ",
          totalRetirados,
          " retirados"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "page-actions", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hor-btn ghost", onClick: abrirNueva, children: "Nueva categoría" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "hor-btn primary",
            onClick: () => navigate("/local/carta/nuevo", { state: { categoriaInicial: categoria.id } }),
            children: "Nuevo producto"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "carta-layout", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cat-list", children: categorias.map((c2) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: `cat-item ${c2.id === categoria.id ? "active" : ""}`,
            onClick: () => elegirCategoria(c2.id),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: c2.nombre }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cat-count", children: conteo(c2.id) })
            ]
          },
          c2.id
        )) }),
        editorCat ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cat-editor", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "sr-only", htmlFor: "cat-nombre", children: "Nombre de la categoría" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "cat-nombre",
              className: `hor-input ${errorCat ? "error" : ""}`,
              value: editorCat.nombre,
              maxLength: 30,
              autoFocus: true,
              placeholder: "Nombre de la categoría",
              onChange: (e) => {
                setEditorCat({ ...editorCat, nombre: e.target.value });
                setErrorCat("");
              },
              onKeyDown: (e) => e.key === "Enter" && guardarCategoria()
            }
          ),
          errorCat && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", role: "alert", children: errorCat }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cat-editor-botones", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hor-btn ghost", onClick: () => setEditorCat(null), children: "Cancelar" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hor-btn primary", onClick: guardarCategoria, children: editorCat.modo === "nueva" ? "Crear categoría" : "Guardar nombre" })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cat-editor-botones", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", className: "link-accion", onClick: abrirEditar, children: [
            "Renombrar «",
            categoria.nombre,
            "»"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "link-accion", onClick: borrarCategoria, children: "Eliminar" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "carta-toolbar", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              className: "carta-search",
              placeholder: "Buscar producto en mi carta...",
              value: busqueda,
              onChange: (e) => {
                setBusqueda(e.target.value);
                setPagina(1);
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              className: "carta-select",
              value: filtro,
              onChange: (e) => {
                setFiltro(e.target.value);
                setPagina(1);
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "todas", children: "Disponibilidad: todas" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "disponibles", children: "Disponibilidad: disponibles" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "agotados", children: "Disponibilidad: agotados" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "retirados", children: "Disponibilidad: retirados" })
              ]
            }
          )
        ] }),
        visibles.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `prod-card ${p.disponible && !p.retirado ? "" : "agotado"}`, children: [
          p.foto ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.foto, alt: "", className: "prod-thumb", style: { objectFit: "cover" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stripe prod-thumb" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "prod-nombre", children: p.nombre }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "prod-desc", children: p.descripcion })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `estado-badge ${p.retirado ? "ret" : p.disponible ? "disp" : "agot"}`, children: p.retirado ? "Retirado" : p.disponible ? "Disponible" : "Agotado" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "prod-precio", children: [
            "S/ ",
            p.precio.toFixed(2)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "prod-acciones", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "link-accion", onClick: () => editar(p), children: "Editar" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "link-accion",
                onClick: () => navigate(rutaLocal("opciones"), { state: { productoId: p.id } }),
                children: "Opciones"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "link-accion", onClick: () => alternarRetiro(p), children: p.retirado ? "Reponer" : "Retirar" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "link-accion", onClick: () => quitar(p), children: "Quitar" })
          ] })
        ] }, p.id)),
        deLaCategoria.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "carta-vacio", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
            "La categoría «",
            categoria.nombre,
            "» aún no tiene productos"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Agrega el primero para que aparezca en la carta que ve el comensal." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "hor-btn primary",
              style: { marginTop: 12 },
              onClick: () => navigate("/local/carta/nuevo", { state: { categoriaInicial: categoria.id } }),
              children: [
                "Agregar producto a ",
                categoria.nombre
              ]
            }
          )
        ] }),
        deLaCategoria.length > 0 && filtrados.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "carta-vacio", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Ningún producto coincide con tu búsqueda." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Prueba con otro nombre o cambia el filtro de disponibilidad." })
        ] }),
        filtrados.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "carta-pie", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "Mostrando los ",
            visibles.length,
            " productos de «",
            categoria.nombre,
            "»"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "paginacion", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "pag-btn",
                disabled: paginaActual === 1,
                onClick: () => setPagina(paginaActual - 1),
                children: "‹"
              }
            ),
            Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: `pag-btn ${n === paginaActual ? "active" : ""}`,
                onClick: () => setPagina(n),
                children: n
              },
              n
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "pag-btn",
                disabled: paginaActual === totalPaginas,
                onClick: () => setPagina(paginaActual + 1),
                children: "›"
              }
            )
          ] })
        ] })
      ] })
    ] }),
    confirmar && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ModalConfirmar,
      {
        titulo: confirmar.titulo,
        texto: confirmar.texto,
        boton: confirmar.boton,
        peligro: confirmar.peligro,
        onCancelar: () => setConfirmar(null),
        onConfirmar: () => {
          confirmar.onSi();
          setConfirmar(null);
        }
      }
    )
  ] });
}
const PRECIO_MIN = 3.5;
const PRECIO_MAX$1 = 18;
const MAX_DESC = 160;
const LADO_MIN = 800;
const ETIQUETAS = {
  nombre: "nombre",
  precio: "precio",
  tiempo: "tiempo de preparación",
  foto: "fotografía"
};
function separarDescripcion(descripcion = "") {
  const partes = descripcion.split(" · ");
  const iMin = partes.findIndex((t) => /^\d+ min$/.test(t));
  const tiempo2 = iMin >= 0 ? parseInt(partes[iMin], 10) : 5;
  const texto = (iMin >= 0 ? partes.slice(0, iMin) : partes).join(" · ");
  const resto = iMin >= 0 ? partes.slice(iMin + 1) : [];
  return { texto, tiempo: tiempo2, resto };
}
function FormularioProducto({ idLocal }) {
  var _a;
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const encontrado = id ? buscarProducto(id) : null;
  const existente = (encontrado == null ? void 0 : encontrado.idLocal) === idLocal ? encontrado : null;
  const editando = Boolean(existente);
  const base = existente ? separarDescripcion(existente.descripcion) : null;
  const categorias = useCategorias(idLocal);
  const categoriaSolicitada = (existente == null ? void 0 : existente.categoria) ?? ((_a = location.state) == null ? void 0 : _a.categoriaInicial);
  const categoriaInicial = categorias.some(
    (categoria) => categoria.id === categoriaSolicitada
  ) ? categoriaSolicitada : categorias[0].id;
  const onCancelar = () => navigate("/local/carta", { state: { categoria: categoriaInicial } });
  const inputFoto = reactExports.useRef(null);
  const [form, setForm] = reactExports.useState({
    nombre: (existente == null ? void 0 : existente.nombre) ?? "",
    descripcion: (base == null ? void 0 : base.texto) ?? "",
    categoria: categoriaInicial ?? categorias[0].id,
    precio: existente ? String(existente.precio) : "",
    tiempo: base ? String(base.tiempo) : "5",
    disponible: existente && !existente.disponible ? "no" : "si"
  });
  const [foto, setFoto] = reactExports.useState((existente == null ? void 0 : existente.foto) ?? null);
  const [errorFoto, setErrorFoto] = reactExports.useState("");
  const [intentoGuardar, setIntentoGuardar] = reactExports.useState(false);
  const [tocados, setTocados] = reactExports.useState({});
  const cambiar = (campo, valor) => setForm((prev) => ({ ...prev, [campo]: valor }));
  const tocar = (campo) => setTocados((prev) => ({ ...prev, [campo]: true }));
  const precioNum = parseFloat(form.precio.replace(",", "."));
  const tiempoNum = parseInt(form.tiempo, 10);
  const errores = {
    nombre: form.nombre.trim() === "" ? "Ingresa el nombre del producto." : "",
    precio: isNaN(precioNum) || precioNum < PRECIO_MIN || precioNum > PRECIO_MAX$1 ? `El precio debe estar entre S/ ${PRECIO_MIN.toFixed(2)} y S/ ${PRECIO_MAX$1.toFixed(2)}.` : "",
    tiempo: isNaN(tiempoNum) || tiempoNum < 1 || tiempoNum > 60 ? "Indica un tiempo entre 1 y 60 minutos." : "",
    // al editar no se exige: los productos de ejemplo todavía no tienen foto
    foto: foto || editando ? "" : "La fotografía es obligatoria."
  };
  const faltantes = Object.keys(errores).filter((campo) => errores[campo]).map((campo) => ETIQUETAS[campo]);
  const hayErrores = faltantes.length > 0;
  const mostrar = (campo) => intentoGuardar || tocados[campo] ? errores[campo] : "";
  const empezo = intentoGuardar || Object.keys(tocados).length > 0;
  const mostrarAviso2 = empezo && hayErrores;
  const bloqueado = intentoGuardar && hayErrores;
  const elegirFoto = (e) => {
    tocar("foto");
    const archivo = e.target.files[0];
    if (!archivo) return;
    if (!archivo.type.startsWith("image/")) {
      setErrorFoto("El archivo debe ser una imagen.");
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
      const lienzo = document.createElement("canvas");
      lienzo.width = LADO_MIN;
      lienzo.height = LADO_MIN;
      lienzo.getContext("2d").drawImage(img, 0, 0, LADO_MIN, LADO_MIN);
      setErrorFoto("");
      setFoto(lienzo.toDataURL("image/jpeg", 0.8));
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      setErrorFoto("No se pudo leer la imagen.");
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };
  const guardar = () => {
    setIntentoGuardar(true);
    if (hayErrores) return;
    const descripcion = form.descripcion.trim();
    const datos = {
      idLocal,
      categoria: form.categoria,
      nombre: form.nombre.trim(),
      descripcion: [
        ...descripcion ? [descripcion] : [],
        `${tiempoNum} min`,
        ...base ? base.resto : []
        // conserva «3 grupos de opciones»
      ].join(" · "),
      precio: precioNum,
      disponible: form.disponible === "si",
      foto
    };
    if (editando) actualizarProducto(existente.id, datos);
    else agregarProducto(datos);
    navigate("/local/carta", { state: { categoria: form.categoria } });
  };
  if (id && !existente) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card card-body", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "page-title", children: "Producto no encontrado" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Ese producto ya no está en tu carta." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hor-btn primary", onClick: () => navigate("/local/carta"), children: "Volver a Mi carta" })
    ] });
  }
  const nombrePrev = form.nombre.trim() || "Nombre del producto";
  const descPrev = form.descripcion.trim() || "La descripción aparecerá aquí.";
  const precioPrev = isNaN(precioNum) ? "0.00" : precioNum.toFixed(2);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "page-head", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "crumb", children: [
        "Carta ›",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "crumb-link", onClick: onCancelar, children: "Mi carta" }),
        " ",
        "› ",
        editando ? "Editar producto" : "Nuevo producto"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "page-title", children: editando ? "Editar producto" : "Nuevo producto" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card card-body np-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-layout", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-form", children: [
        mostrarAviso2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-banner", role: "alert", children: [
          "Revisa ",
          faltantes.length,
          " ",
          faltantes.length === 1 ? "campo" : "campos",
          " antes de guardar.",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "np-banner-detalle", children: [
            "Falta: ",
            faltantes.join(", "),
            "."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", children: "NOMBRE DEL PRODUCTO" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            onBlur: () => tocar("nombre"),
            type: "text",
            className: `np-input ${mostrar("nombre") ? "error" : ""}`,
            value: form.nombre,
            onChange: (e) => cambiar("nombre", e.target.value),
            placeholder: "Ej. Jugo surtido"
          }
        ),
        mostrar("nombre") && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", children: errores.nombre }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", children: "DESCRIPCIÓN" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            className: "np-input",
            rows: 4,
            maxLength: MAX_DESC,
            value: form.descripcion,
            onChange: (e) => cambiar("descripcion", e.target.value),
            placeholder: "Ej. Papaya, plátano y naranja licuados al momento. Vaso de 16 oz."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "np-hint", children: [
          "Menciona los ingredientes y el tamaño. Máximo ",
          MAX_DESC,
          " caracteres. Van ",
          form.descripcion.length,
          "."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", children: "CATEGORÍA" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                className: "np-input",
                value: form.categoria,
                onChange: (e) => cambiar("categoria", e.target.value),
                children: categorias.map((c2) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c2.id, children: c2.nombre }, c2.id))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", children: "PRECIO (S/)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                onBlur: () => tocar("precio"),
                type: "text",
                inputMode: "decimal",
                className: `np-input ${mostrar("precio") ? "error" : ""}`,
                value: form.precio,
                onChange: (e) => cambiar("precio", e.target.value.replace(/[^\d.,]/g, "")),
                placeholder: "6.50"
              }
            ),
            mostrar("precio") ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", children: errores.precio }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "np-hint", children: [
              "Entre S/ ",
              PRECIO_MIN.toFixed(2),
              " y S/ ",
              PRECIO_MAX$1.toFixed(2),
              "."
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-row", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", children: "TIEMPO DE PREPARACIÓN (MIN)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                onBlur: () => tocar("tiempo"),
                type: "number",
                min: "1",
                max: "60",
                className: `np-input ${mostrar("tiempo") ? "error" : ""}`,
                value: form.tiempo,
                onChange: (e) => cambiar("tiempo", e.target.value)
              }
            ),
            mostrar("tiempo") && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", children: errores.tiempo })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", children: "DISPONIBILIDAD" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "select",
              {
                className: "np-input",
                value: form.disponible,
                onChange: (e) => cambiar("disponible", e.target.value),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "si", children: "Disponible" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "no", children: "Agotado" })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", children: "FOTOGRAFÍA DEL PRODUCTO" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `np-foto-row ${mostrar("foto") || errorFoto ? "error" : ""}`, children: [
          foto ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: foto, alt: "Vista previa", className: "np-foto-mini" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stripe np-foto-mini", children: "foto 1:1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "np-btn-foto", onClick: () => inputFoto.current.click(), children: foto ? "Cambiar fotografía" : "Subir fotografía" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: inputFoto,
                type: "file",
                accept: "image/*",
                hidden: true,
                onChange: elegirFoto
              }
            ),
            errorFoto ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", children: errorFoto }) : mostrar("foto") ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", children: errores.foto }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "np-hint", children: [
              "Cuadrada, mínimo ",
              LADO_MIN,
              " × ",
              LADO_MIN,
              " px. La imagen manda en la tarjeta."
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-acciones", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hor-btn ghost", onClick: onCancelar, children: "Cancelar" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hor-btn primary", onClick: guardar, disabled: bloqueado, children: editando ? "Guardar cambios" : "Guardar producto" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", children: "VISTA PREVIA DEL COMENSAL" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-prev", children: [
          foto ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: foto, alt: "", className: "np-prev-foto" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "stripe np-prev-foto", children: "foto 1:1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-prev-body", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "np-prev-nombre", children: nombrePrev }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "np-prev-desc", children: descPrev }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "np-prev-pie", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "np-prev-precio", children: [
                "S/ ",
                precioPrev
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "np-prev-agregar", tabIndex: -1, children: "Agregar" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-hint", children: "Así se verá la tarjeta en la carta del local." })
      ] })
    ] }) })
  ] });
}
function NuevoProducto() {
  const idLocal = useLocalActivo();
  const { id } = useParams();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    FormularioProducto,
    {
      idLocal
    },
    `${idLocal}-${id || "nuevo"}`
  );
}
const MAX = 160;
function ModalRechazo({ codigo, onCancelar, onConfirmar }) {
  const [motivo, setMotivo] = reactExports.useState("");
  const [detalle, setDetalle] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  reactExports.useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onCancelar();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onCancelar]);
  const confirmar = () => {
    if (!motivo) return setError("Selecciona un motivo para continuar.");
    if (motivo === "otro" && !detalle.trim()) return setError("Cuéntale al comensal cuál es el motivo.");
    const texto = MOTIVOS_RECHAZO.find((m) => m.id === motivo).texto;
    onConfirmar(texto, detalle.trim());
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mr-overlay", onMouseDown: (e) => e.target === e.currentTarget && onCancelar(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mr-modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "mr-titulo", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { id: "mr-titulo", className: "mr-titulo", children: [
      "Rechazar el pedido ",
      codigo
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mr-sub", children: "El motivo será visible para el comensal en el detalle de su pedido." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "mr-fieldset", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "np-label", children: "MOTIVO · OBLIGATORIO" }),
      MOTIVOS_RECHAZO.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "mr-radio", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "radio",
            name: "motivo",
            value: m.id,
            checked: motivo === m.id,
            onChange: () => {
              setMotivo(m.id);
              setError("");
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: m.texto })
      ] }, m.id))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", htmlFor: "mr-detalle", children: "DETALLE PARA EL COMENSAL" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        id: "mr-detalle",
        className: "np-input",
        rows: 3,
        maxLength: MAX,
        value: detalle,
        onChange: (e) => {
          setDetalle(e.target.value);
          setError("");
        },
        placeholder: "Ej.: Se terminó el menú ejecutivo antes de tu franja de recojo."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "np-hint", children: [
      "Máximo ",
      MAX,
      " caracteres. Van ",
      detalle.length,
      "."
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", role: "alert", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mr-acciones", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn", onClick: onCancelar, children: "Volver" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn danger", onClick: confirmar, children: "Rechazar pedido" })
    ] })
  ] }) });
}
function EstadoVacio({ titulo, texto, accion }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ev-caja", role: "status", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ev-icono", "aria-hidden": "true", children: "▤" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "ev-titulo", children: titulo }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "ev-texto", children: texto }),
    accion
  ] });
}
const COLUMNAS = [
  { id: "recibido", titulo: "RECIBIDOS", tono: "info" },
  { id: "preparacion", titulo: "EN PREPARACIÓN", tono: "warn" },
  { id: "listo", titulo: "LISTOS", tono: "ok" },
  { id: "entregado", titulo: "ENTREGADOS", tono: "done" }
];
const ACTIVOS = ["recibido", "preparacion", "listo"];
const txtItems = (p) => `${p.items.length} ${p.items.length === 1 ? "ítem" : "ítems"}`;
const porRecojo = (a, b) => a.recojo.localeCompare(b.recojo) || a.codigo.localeCompare(b.codigo);
const normalizar = (texto) => texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
function PedidoCard({ p, agrupar, onVer, onRechazar, onEntregar, onPreparar, onListo }) {
  const notas = p.items.filter((i) => i.nota).length;
  let derecha = p.recojo;
  let linea1 = `${txtItems(p)} · ${soles(totalPedido(p))}`;
  let linea2 = nombreCorto(p.comensal);
  if (p.estado === "preparacion") {
    const m = minutosHasta(p.recojo);
    derecha = m >= 0 ? `en ${m} min` : `hace ${-m} min`;
    linea1 = `${txtItems(p)} · recojo ${p.recojo}`;
    if (notas) linea2 += ` · ${notas} ${notas === 1 ? "nota" : "notas"}`;
  }
  if (p.estado === "entregado") linea2 += ` · entregado ${p.historial.entregado}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: `bd-card ${p.estado}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bd-card-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "bd-codigo", onClick: () => onVer(p.codigo), children: p.codigo }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bd-hora", children: derecha })
    ] }),
    agrupar === "franja" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `est-badge ${p.estado} bd-tag`, children: ESTADOS[p.estado] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "bd-linea", children: linea1 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "bd-linea", children: linea2 }),
    p.estado === "recibido" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bd-card-acc", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn primary", onClick: () => onPreparar(p.codigo), children: "Preparar" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn sm", onClick: () => onRechazar(p.codigo), children: "Rechazar" })
    ] }),
    p.estado === "preparacion" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bd-card-acc", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn green", onClick: () => onListo(p.codigo), children: "Marcar listo" }) }),
    p.estado === "listo" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bd-card-acc", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn dark", onClick: () => onEntregar(p.codigo), children: "Entregar" }) })
  ] });
}
function BandejaDia() {
  const idLocal = useLocalActivo();
  const estadoLocal = useEstadoLocal(idLocal);
  const navigate = useNavigate();
  const todos = usePedidos();
  const fechaHoy = hoyLocal();
  const [busqueda, setBusqueda] = reactExports.useState("");
  const pedidosDia = todos.filter((p) => p.idLocal === idLocal && p.fecha === fechaHoy && ["recibido", "preparacion", "listo", "entregado", "vencido"].includes(p.estado));
  const textoBuscado = normalizar(busqueda.trim());
  const pedidos2 = textoBuscado ? pedidosDia.filter((p) => normalizar(`${p.codigo} ${p.comensal}`).includes(textoBuscado)) : pedidosDia;
  const [agrupar, setAgrupar] = reactExports.useState("estado");
  const [aRechazar, setARechazar] = reactExports.useState(null);
  const [confirmar, setConfirmar] = reactExports.useState(null);
  const vencidos = pedidos2.filter((p) => p.estado === "vencido");
  const proximos = pedidosDia.filter((p) => ACTIVOS.includes(p.estado) && minutosHasta(p.recojo) >= 0 && minutosHasta(p.recojo) <= 15);
  const enCola = pedidos2.filter((p) => ACTIVOS.includes(p.estado)).length;
  const sinActivos = enCola === 0 && vencidos.length === 0;
  const entregados = pedidos2.filter((p) => p.estado === "entregado").sort(porRecojo);
  const columnas = reactExports.useMemo(() => {
    if (agrupar === "estado") {
      return COLUMNAS.map((c2) => ({ ...c2, items: pedidos2.filter((p) => p.estado === c2.id).sort(porRecojo) }));
    }
    const activos = pedidos2.filter((p) => ACTIVOS.includes(p.estado));
    return [...new Set(activos.map((p) => p.recojo))].sort().map((f) => ({
      id: f,
      titulo: `FRANJA ${f}`,
      tono: "neutral",
      items: activos.filter((p) => p.recojo === f).sort(porRecojo)
    }));
  }, [pedidos2, agrupar]);
  const ver = (codigo) => navigate(`${RUTAS.bandeja}/${codigo}`);
  const entregar = (codigo) => navigate(`${RUTAS.entrega}?codigo=${codigo}`);
  const preparar = (codigo) => {
    acciones.preparar(codigo);
    mostrarAviso(`${codigo} pasó a «En preparación».`);
  };
  const marcarListo = (codigo) => {
    acciones.marcarListo(codigo);
    mostrarAviso(`${codigo} está listo para recoger.`);
  };
  const rechazar = (codigo, motivo, detalle) => {
    acciones.rechazar(codigo, motivo, detalle);
    mostrarAviso(`${codigo} fue rechazado. El comensal verá el motivo.`);
  };
  const entregarIgual = (p) => setConfirmar({
    titulo: `Entregar ${p.codigo} igual`,
    texto: `El recojo era a las ${p.recojo}. Confirma que el comensal está en el mostrador: el pedido quedará como entregado.`,
    boton: "Entregar igual",
    onSi: () => {
      acciones.entregar(p.codigo);
      mostrarAviso(`${p.codigo} entregado a ${nombreCorto(p.comensal)}.`);
    }
  });
  const noRecogido = (p) => setConfirmar({
    titulo: `Marcar ${p.codigo} como no recogido`,
    texto: "El pedido se cerrará y quedará registrado como no recogido. Esta acción no se puede deshacer.",
    boton: "No recogido",
    peligro: true,
    onSi: () => {
      acciones.noRecogido(p.codigo);
      mostrarAviso(`${p.codigo} quedó como no recogido.`);
    }
  });
  const handlers = { onVer: ver, onRechazar: setARechazar, onEntregar: entregar, onPreparar: preparar, onListo: marcarListo };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "page-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "crumb", children: "Atención › Bandeja del día" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "page-title", children: "Bandeja del día" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "page-sub", children: [
          fechaHoy.split("-").reverse().join("/"),
          " · ",
          pedidosDia.length,
          " pedidos de la jornada · ",
          pedidosDia.filter((p) => ACTIVOS.includes(p.estado)).length,
          " en cola · hora actual ",
          horaActual()
        ] })
      ] }),
      estadoLocal !== "abierto" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "bd-alerta", role: "status", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "!" }),
        estadoLocal === "suspendido" ? "La recepción está suspendida: no entrarán pedidos nuevos, pero los ya aceptados siguen aquí." : "El local figura como cerrado: no entrarán pedidos nuevos."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "page-actions", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "sr-only", htmlFor: "bd-buscar", children: "Buscar pedido" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "bd-buscar",
            className: "bd-select",
            type: "search",
            value: busqueda,
            placeholder: "Código o comensal",
            onChange: (e) => setBusqueda(e.target.value)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "sr-only", htmlFor: "bd-agrupar", children: "Agrupar por" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { id: "bd-agrupar", className: "bd-select", value: agrupar, onChange: (e) => setAgrupar(e.target.value), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "estado", children: "Agrupar por: estado" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "franja", children: "Agrupar por: franja de recojo" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn primary pill", onClick: () => navigate(RUTAS.entrega), children: "Entregar contra código" })
      ] })
    ] }),
    proximos.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "bd-alerta", role: "status", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "!" }),
      " ",
      proximos.length,
      " ",
      proximos.length === 1 ? "pedido tiene" : "pedidos tienen",
      " su hora de recojo en los próximos 15 minutos."
    ] }),
    vencidos.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bd-vencidos", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "bd-alerta", role: "alert", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "!" }),
        vencidos.length,
        " ",
        vencidos.length === 1 ? "pedido pasó" : "pedidos pasaron",
        " su franja de recojo hace más de 15 minutos. Revisa si el comensal ya no vendrá."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bd-vencidos-grid", children: vencidos.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "bd-venc", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bd-card-head", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "bd-codigo", onClick: () => ver(p.codigo), children: p.codigo }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "est-badge vencido", children: [
            "Vencido ",
            p.vencidoMin,
            " min"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "bd-linea", children: [
          "Recojo ",
          p.recojo,
          " · ",
          txtItems(p),
          " · ",
          soles(totalPedido(p))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bd-card-acc", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn dark", onClick: () => entregarIgual(p), children: "Entregar igual" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn danger sm", onClick: () => noRecogido(p), children: "No recogido" })
        ] })
      ] }, p.codigo)) })
    ] }),
    sinActivos ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        EstadoVacio,
        {
          titulo: busqueda && !pedidos2.length ? "Sin resultados" : "Sin pedidos por atender",
          texto: busqueda && !pedidos2.length ? "Prueba otro código o nombre de comensal." : "Cuando llegue un pedido aparecerá aquí ordenado por su hora de recojo.",
          accion: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn pill", onClick: () => busqueda ? setBusqueda("") : navigate(RUTAS.carta), children: busqueda ? "Limpiar búsqueda" : "Revisar mi carta" })
        }
      ),
      entregados.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bd-board", style: { gridTemplateColumns: "minmax(0, 420px)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bd-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bd-col-head done", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "ENTREGADOS" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: entregados.length })
        ] }),
        entregados.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PedidoCard, { p, agrupar: "estado", ...handlers }, p.codigo))
      ] }) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bd-board", style: { gridTemplateColumns: `repeat(${Math.max(columnas.length, 1)}, minmax(0, 1fr))` }, children: columnas.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bd-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `bd-col-head ${col.tono}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: col.titulo }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: col.items.length })
      ] }),
      col.items.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "bd-col-vacia", children: "Sin pedidos" }),
      col.items.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(PedidoCard, { p, agrupar, ...handlers }, p.codigo))
    ] }, col.id)) }),
    aRechazar && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ModalRechazo,
      {
        codigo: aRechazar,
        onCancelar: () => setARechazar(null),
        onConfirmar: (motivo, detalle) => {
          rechazar(aRechazar, motivo, detalle);
          setARechazar(null);
        }
      }
    ),
    confirmar && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ModalConfirmar,
      {
        titulo: confirmar.titulo,
        texto: confirmar.texto,
        boton: confirmar.boton,
        peligro: confirmar.peligro,
        onCancelar: () => setConfirmar(null),
        onConfirmar: () => {
          confirmar.onSi();
          setConfirmar(null);
        }
      }
    )
  ] });
}
const PASOS = [["recibido", "Recibido"], ["preparacion", "En preparación"], ["listo", "Listo"], ["entregado", "Entregado"]];
const CERRADOS = ["entregado", "rechazado", "cancelado", "no_recogido"];
const AYUDA = {
  recibido: "Al preparar el pedido, el comensal ve «En preparación» en su detalle.",
  preparacion: "Al marcar «listo» el comensal recibe el aviso en su detalle de pedido.",
  listo: "Entrega el pedido contra el código que te muestre el comensal.",
  vencido: "El comensal no recogió a tiempo. Entrégalo igual o márcalo como no recogido.",
  entregado: "Pedido entregado. Ya no se puede modificar.",
  rechazado: "El comensal ve el motivo del rechazo en su detalle de pedido.",
  cancelado: "El comensal canceló este pedido. Ya no se puede preparar ni entregar.",
  no_recogido: "El pedido quedó registrado como no recogido."
};
function tiempo(p) {
  if (p.estado === "entregado") return `entregado a las ${p.historial.entregado}`;
  if (p.estado === "rechazado") return `rechazado a las ${p.historial.cierre}`;
  if (p.estado === "cancelado") return `cancelado a las ${p.historial.cierre}`;
  if (p.estado === "no_recogido") return `no recogido (${p.historial.cierre})`;
  if (p.estado === "vencido") return `venció hace ${p.vencidoMin} minutos`;
  const m = minutosHasta(p.recojo);
  return m >= 0 ? `faltan ${m} minutos` : `pasó hace ${-m} minutos`;
}
function DetallePedido() {
  const { codigo } = useParams();
  const navigate = useNavigate();
  const idLocal = useLocalActivo();
  const pedidos2 = usePedidos();
  const [rechazando, setRechazando] = reactExports.useState(false);
  const [confirmar, setConfirmar] = reactExports.useState(null);
  const p = pedidos2.find((x) => x.codigo === codigo && x.idLocal === idLocal);
  if (!p) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bd-vacio card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { children: [
        "No encontramos el pedido ",
        codigo
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Puede que el código sea incorrecto o que no pertenezca a tu local." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn pill", onClick: () => navigate(RUTAS.bandeja), children: "Volver a la bandeja" })
    ] });
  }
  const cerrado = CERRADOS.includes(p.estado);
  const n = nivel(p);
  const notas = p.items.filter((i) => i.nota).length;
  const iniciales = p.comensal.split(" ").slice(0, 2).map((w) => w[0]).join("");
  const preparar = () => {
    acciones.preparar(p.codigo);
    mostrarAviso(`${p.codigo} pasó a «En preparación».`);
  };
  const marcarListo = () => {
    acciones.marcarListo(p.codigo);
    mostrarAviso(`${p.codigo} está listo para recoger.`);
  };
  const volverARecibido = () => {
    acciones.volverARecibido(p.codigo);
    mostrarAviso(`${p.codigo} volvió a «Recibido».`);
  };
  const volverAPreparacion = () => {
    acciones.volverAPreparacion(p.codigo);
    mostrarAviso(`${p.codigo} volvió a «En preparación».`);
  };
  const rechazar = (motivo, detalle) => {
    acciones.rechazar(p.codigo, motivo, detalle);
    mostrarAviso(`${p.codigo} fue rechazado. El comensal verá el motivo.`);
  };
  const entregarIgual = () => setConfirmar({
    titulo: `Entregar ${p.codigo} igual`,
    texto: `El recojo era a las ${p.recojo}. Confirma que el comensal está en el mostrador: el pedido quedará como entregado.`,
    boton: "Entregar igual",
    onSi: () => {
      acciones.entregar(p.codigo);
      mostrarAviso(`${p.codigo} entregado a ${nombreCorto(p.comensal)}.`);
    }
  });
  const noRecogido = () => setConfirmar({
    titulo: `Marcar ${p.codigo} como no recogido`,
    texto: "El pedido se cerrará y quedará registrado como no recogido. Esta acción no se puede deshacer.",
    boton: "No recogido",
    peligro: true,
    onSi: () => {
      acciones.noRecogido(p.codigo);
      mostrarAviso(`${p.codigo} quedó como no recogido.`);
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "page-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "crumb", children: [
          "Atención › ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "crumb-link", onClick: () => navigate(RUTAS.bandeja), children: "Bandeja del día" }),
          " › ",
          p.codigo
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "page-title", children: [
          "Pedido ",
          p.codigo
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "page-sub", children: [
          "Recibido ",
          p.historial.recibido,
          " · recojo ",
          p.recojo,
          " del ",
          p.fecha.split("-").reverse().join("/"),
          " · ",
          tiempo(p)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `est-badge ${p.estado}`, children: ESTADOS[p.estado] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dp-layout", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card dp-items", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dp-row dp-head", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "CANT." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "PRODUCTO Y OPCIONES" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "IMPORTE" })
          ] }),
          p.items.map((i, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dp-row", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { className: "dp-cant", children: [
              i.cant,
              " ×"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "dp-nombre", children: i.nombre }),
              i.opciones && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "dp-opc", children: i.opciones }),
              i.nota && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "dp-nota", children: [
                "Nota del comensal: ",
                i.nota
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "dp-importe", children: soles(i.importe) })
          ] }, idx)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dp-total", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total a cobrar en el mostrador" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: soles(totalPedido(p)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dp-acciones", children: [
          p.estado === "recibido" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn primary", onClick: preparar, children: "Preparar pedido" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn danger-line", onClick: () => setRechazando(true), children: "Rechazar pedido" })
          ] }),
          p.estado === "preparacion" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn green", onClick: marcarListo, children: "Marcar como listo" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn", onClick: volverARecibido, children: "Volver a recibido" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn danger-line", onClick: () => setRechazando(true), children: "Rechazar pedido" })
          ] }),
          p.estado === "listo" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn dark", onClick: () => navigate(`${RUTAS.entrega}?codigo=${p.codigo}`), children: "Entregar contra código" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn", onClick: volverAPreparacion, children: "Volver a preparación" })
          ] }),
          p.estado === "vencido" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn dark", onClick: entregarIgual, children: "Entregar igual" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn danger-line", onClick: noRecogido, children: "No recogido" })
          ] }),
          cerrado && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn", onClick: () => navigate(RUTAS.bandeja), children: "Volver a la bandeja" })
        ] }),
        p.estado === "rechazado" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card dp-motivo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "dp-side-title", children: "MOTIVO DEL RECHAZO" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: p.motivo }) }),
          p.detalle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "dp-opc", children: p.detalle })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "dp-side", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card dp-side-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "dp-side-title", children: "COMENSAL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dp-comensal", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dp-avatar", children: iniciales }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "dp-nombre", children: p.comensal }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "dp-opc", children: [
                p.pedidosTotal,
                " pedidos · ",
                p.noRecogidos,
                " no recogidos"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "dp-contacto", children: p.telefono }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "dp-contacto", children: p.email })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card dp-side-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "dp-side-title", children: "AVANCE DEL ESTADO" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "dp-pasos", children: [
            PASOS.map(([k, label], i) => {
              const hecho = i < n || cerrado && i <= n;
              const actual = !hecho && i === n;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: `dp-paso ${hecho ? "hecho" : ""} ${actual ? "actual" : ""}`, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dp-dot", children: hecho ? "✓" : i + 1 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dp-paso-label", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("time", { children: p.historial[k] || "" })
              ] }, k);
            }),
            ["rechazado", "cancelado", "no_recogido"].includes(p.estado) && /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "dp-paso cierre", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dp-dot", children: "✕" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "dp-paso-label", children: ESTADOS[p.estado] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("time", { children: p.historial.cierre })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "dp-ayuda", children: AYUDA[p.estado] }),
          notas > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "dp-ayuda aviso", children: [
            "Este pedido tiene ",
            notas,
            " ",
            notas === 1 ? "nota" : "notas",
            " del comensal."
          ] })
        ] })
      ] })
    ] }),
    rechazando && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ModalRechazo,
      {
        codigo: p.codigo,
        onCancelar: () => setRechazando(false),
        onConfirmar: (motivo, detalle) => {
          rechazar(motivo, detalle);
          setRechazando(false);
        }
      }
    ),
    confirmar && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ModalConfirmar,
      {
        titulo: confirmar.titulo,
        texto: confirmar.texto,
        boton: confirmar.boton,
        peligro: confirmar.peligro,
        onCancelar: () => setConfirmar(null),
        onConfirmar: () => {
          confirmar.onSi();
          setConfirmar(null);
        }
      }
    )
  ] });
}
function EntregaCodigo() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const idLocal = useLocalActivo();
  const pedidos2 = usePedidos().filter((p) => p.idLocal === idLocal && p.fecha === hoyLocal());
  const [texto, setTexto] = reactExports.useState(params.get("codigo") || "");
  const [consulta, setConsulta] = reactExports.useState(null);
  const [exito, setExito] = reactExports.useState(null);
  const buscar = (valor) => {
    const digitos = valor.replace(/\D/g, "");
    setExito(null);
    if (digitos.length !== 4) {
      setConsulta({ error: "Ingresa los cuatro dígitos del código." });
      return;
    }
    const codigo = `PED-${digitos}`;
    setTexto(codigo);
    setConsulta({ codigo });
  };
  reactExports.useEffect(() => {
    const q = params.get("codigo");
    if (q) buscar(q);
  }, []);
  const pedido = (consulta == null ? void 0 : consulta.codigo) ? pedidos2.find((p) => p.codigo === consulta.codigo) : null;
  const noExiste = Boolean(consulta == null ? void 0 : consulta.codigo) && !pedido;
  const mensajeError = (consulta == null ? void 0 : consulta.error) || (noExiste ? `No existe un pedido con ese código en tu local para hoy. Verifica los cuatro dígitos con el comensal.` : "");
  const entregar = () => {
    acciones.entregar(pedido.codigo);
    setExito(`${pedido.codigo} entregado a ${nombreCorto(pedido.comensal)} a las ${horaActual()}.`);
    setConsulta(null);
    setTexto("");
  };
  const verDetalle = () => navigate(`${RUTAS.bandeja}/${pedido.codigo}`);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "ec-wrap", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "crumb", children: "Atención › Entrega contra código" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "page-title", children: "Entrega contra código" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "page-sub", children: "Pide al comensal los cuatro dígitos de su código y confirma la entrega." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "ec-form", onSubmit: (e) => {
      e.preventDefault();
      buscar(texto);
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", htmlFor: "ec-codigo", children: "CÓDIGO DE PEDIDO" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ec-fila", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "ec-codigo",
            className: `ec-input ${mensajeError ? "error" : ""} ${pedido && ["listo", "vencido"].includes(pedido.estado) ? "ok" : ""}`,
            value: texto,
            maxLength: 8,
            placeholder: "PED-0000",
            autoFocus: true,
            autoComplete: "off",
            "aria-invalid": Boolean(mensajeError),
            onChange: (e) => {
              setTexto(e.target.value.toUpperCase());
              setConsulta(null);
              setExito(null);
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "ped-btn primary ec-buscar", children: "Buscar" })
      ] })
    ] }),
    exito && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "ec-exito", role: "status", children: [
      "✓ ",
      exito
    ] }),
    mensajeError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "ec-msg error", role: "alert", children: mensajeError }),
    pedido && ["listo", "vencido"].includes(pedido.estado) && /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "ec-resultado", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "ec-res-head", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { children: [
          pedido.codigo,
          " · ",
          nombreCorto(pedido.comensal)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "est-badge listo", children: "Listo" })
      ] }),
      pedido.items.map((i, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ec-linea", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          i.cant,
          " × ",
          i.nombre,
          i.opciones ? ` · ${i.opciones.toLowerCase()}` : ""
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: soles(i.importe) })
      ] }, idx)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ec-pie", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Cobrar en el mostrador · recojo ",
          pedido.recojo,
          " del ",
          hoyLocal().split("-").reverse().join("/")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "ec-total", children: soles(totalPedido(pedido)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn green block", onClick: entregar, children: "Marcar como entregado" })
    ] }),
    (pedido == null ? void 0 : pedido.estado) === "entregado" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ec-msg gris", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Este pedido ya fue entregado a las ",
        pedido.historial.entregado,
        " a ",
        nombreCorto(pedido.comensal),
        ". No se puede volver a entregar."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn danger-line block", onClick: verDetalle, children: "Ver detalle del pedido" })
    ] }),
    pedido && ["recibido", "preparacion"].includes(pedido.estado) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ec-msg aviso", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "El pedido ",
        pedido.codigo,
        " aún está en estado «",
        pedido.estado === "recibido" ? "Recibido" : "En preparación",
        "». Márcalo como listo antes de entregarlo."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn block", onClick: verDetalle, children: "Ver detalle del pedido" })
    ] }),
    pedido && ["rechazado", "cancelado", "no_recogido"].includes(pedido.estado) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ec-msg gris", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "Este pedido fue ",
        pedido.estado === "rechazado" ? "rechazado" : pedido.estado === "cancelado" ? "cancelado" : "marcado como no recogido",
        " y no se puede entregar."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn danger-line block", onClick: verDetalle, children: "Ver detalle del pedido" })
    ] })
  ] });
}
const POR_PAGINA = 7;
const fechaLarga = (iso) => iso.split("-").reverse().join("/");
function ResumenDia() {
  var _a;
  const navigate = useNavigate();
  const idLocal = useLocalActivo();
  const perfiles = usePerfilesLocales();
  const todos = usePedidos();
  const [fecha, setFecha] = reactExports.useState(hoyLocal);
  const [pagina, setPagina] = reactExports.useState(1);
  const pedidos2 = reactExports.useMemo(
    () => todos.filter((p) => p.idLocal === idLocal && p.fecha === fecha).sort((a, b) => a.codigo.localeCompare(b.codigo)),
    [todos, fecha, idLocal]
  );
  const k = reactExports.useMemo(() => {
    const entregados = pedidos2.filter((p) => p.estado === "entregado");
    const rechazados = pedidos2.filter((p) => p.estado === "rechazado").length;
    const cancelados = pedidos2.filter((p) => p.estado === "cancelado").length;
    const noRec = pedidos2.filter((p) => p.estado === "no_recogido").length;
    const total = entregados.reduce((s, p) => s + totalPedido(p), 0);
    const franjas = {};
    pedidos2.forEach((p) => {
      franjas[p.recojo] = (franjas[p.recojo] || 0) + 1;
    });
    const top = Object.entries(franjas).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0];
    return {
      recibidos: pedidos2.length,
      atendidos: entregados.length,
      rechazados,
      cancelados,
      noRec,
      total,
      ticket: entregados.length ? total / entregados.length : 0,
      franja: top ? top[0] : "—"
    };
  }, [pedidos2]);
  const paginas = Math.max(1, Math.ceil(pedidos2.length / POR_PAGINA));
  const pag = Math.min(pagina, paginas);
  const desde = (pag - 1) * POR_PAGINA;
  const visibles = pedidos2.slice(desde, desde + POR_PAGINA);
  const exportar = () => {
    const filas = pedidos2.map((p) => [p.codigo, `"${p.comensal}"`, p.recojo, totalPedido(p).toFixed(2), ESTADOS[p.estado]].join(","));
    const csv = ["Código,Comensal,Recojo,Total,Estado", ...filas].join("\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `resumen-${fecha}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    mostrarAviso(`Se descargó resumen-${fecha}.csv.`);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "page-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "crumb", children: "Atención › Resumen del día" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "page-title", children: "Resumen del día" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "page-sub", children: [
          ((_a = perfiles[idLocal]) == null ? void 0 : _a.nombre) || "Local",
          " · ",
          fechaLarga(fecha)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "page-actions", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "rd-fecha", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Fecha:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: fecha, onChange: (e) => {
            setFecha(e.target.value || hoyLocal());
            setPagina(1);
          } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn danger-line pill", onClick: exportar, disabled: !pedidos2.length, children: "Exportar listado" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rd-kpis", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card rd-kpi", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rd-kpi-label", children: "PEDIDOS ATENDIDOS" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rd-kpi-valor", children: k.atendidos }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "rd-kpi-sub", children: [
          "de ",
          k.recibidos,
          " recibidos"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card rd-kpi", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rd-kpi-label", children: "CANCELADOS O RECHAZADOS" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rd-kpi-valor rojo", children: k.cancelados + k.rechazados }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "rd-kpi-sub", children: [
          k.cancelados,
          " cancelados · ",
          k.rechazados,
          " rechazados · ",
          k.noRec,
          " no recogidos"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card rd-kpi", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rd-kpi-label", children: "TOTAL VENDIDO" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rd-kpi-valor verde", children: soles(k.total) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rd-kpi-sub", children: "cobrado en el mostrador" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card rd-kpi", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rd-kpi-label", children: "TICKET PROMEDIO" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rd-kpi-valor", children: soles(k.ticket) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "rd-kpi-sub", children: [
          "franja más activa: ",
          k.franja
        ] })
      ] })
    ] }),
    pedidos2.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bd-vacio card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Sin pedidos en esta fecha" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Elige otra fecha o vuelve a la bandeja del día." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "ped-btn pill", onClick: () => navigate(RUTAS.bandeja), children: "Ir a la bandeja" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card rd-tabla-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "rd-table", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "CÓDIGO" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "COMENSAL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "RECOJO" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "num", children: "TOTAL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "ESTADO" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: visibles.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "bd-codigo", onClick: () => navigate(`${RUTAS.bandeja}/${p.codigo}`), children: p.codigo }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: p.comensal }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "muted", children: p.recojo }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "num", children: /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: soles(totalPedido(p)) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `est-badge ${p.estado}`, children: ESTADOS[p.estado] }) })
        ] }, p.codigo)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "carta-pie", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Mostrando ",
          desde + 1,
          " a ",
          desde + visibles.length,
          " de ",
          pedidos2.length,
          " pedidos de la jornada"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "paginacion", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "pag-btn", disabled: pag === 1, onClick: () => setPagina(pag - 1), "aria-label": "Página anterior", children: "‹" }),
          Array.from({ length: paginas }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: `pag-btn ${pag === i + 1 ? "active" : ""}`, onClick: () => setPagina(i + 1), children: i + 1 }, i)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "pag-btn", disabled: pag === paginas, onClick: () => setPagina(pag + 1), "aria-label": "Página siguiente", children: "›" })
        ] })
      ] })
    ] })
  ] });
}
const PRECIO_MAX = 20;
const formularioVacio = () => ({
  editandoId: null,
  // null = grupo nuevo; si tiene id, se está editando ese grupo
  nombre: "",
  seleccion: "unica",
  obligatorio: false,
  alternativas: [
    { nombre: "", precio: "" },
    { nombre: "", precio: "" }
  ]
});
const aNumero = (texto) => {
  const limpio = String(texto).trim().replace(",", ".");
  return limpio === "" ? 0 : Number(limpio);
};
const textoPrecio = (precio) => precio === 0 ? "Sin costo" : `+ S/ ${precio.toFixed(2)}`;
function OpcionesAgregados() {
  const { state } = useLocation();
  const nombreRef = reactExports.useRef(null);
  const productosCarta = useProductos();
  const gruposPorProducto = useGrupos();
  const [productoId, setProductoId] = reactExports.useState(
    () => {
      var _a;
      return productosCarta.some((p) => p.id === (state == null ? void 0 : state.productoId)) ? state.productoId : (_a = productosCarta[0]) == null ? void 0 : _a.id;
    }
  );
  const [form, setForm] = reactExports.useState(formularioVacio);
  const [intento, setIntento] = reactExports.useState(false);
  const producto = productosCarta.find((p) => p.id === productoId);
  const grupos = gruposPorProducto[productoId] ?? [];
  const totalAlternativas = grupos.reduce((suma, g) => suma + g.alternativas.length, 0);
  const cambiarCampo = (campo, valor) => setForm((prev) => ({ ...prev, [campo]: valor }));
  const cambiarAlternativa = (i, campo, valor) => setForm((prev) => ({
    ...prev,
    alternativas: prev.alternativas.map((a, idx) => idx === i ? { ...a, [campo]: valor } : a)
  }));
  const agregarAlternativa = () => setForm((prev) => ({ ...prev, alternativas: [...prev.alternativas, { nombre: "", precio: "" }] }));
  const quitarAlternativa = (i) => setForm((prev) => ({ ...prev, alternativas: prev.alternativas.filter((_, idx) => idx !== i) }));
  const limpiarFormulario = () => {
    setForm(formularioVacio());
    setIntento(false);
  };
  const cambiarProducto = (id) => {
    setProductoId(id);
    limpiarFormulario();
  };
  const nuevoGrupo = () => {
    var _a;
    limpiarFormulario();
    (_a = nombreRef.current) == null ? void 0 : _a.focus();
  };
  const editarGrupo = (grupo) => {
    var _a;
    setForm({
      editandoId: grupo.id,
      nombre: grupo.nombre,
      seleccion: grupo.seleccion,
      obligatorio: grupo.obligatorio,
      alternativas: grupo.alternativas.map((a) => ({
        nombre: a.nombre,
        precio: a.precio === 0 ? "" : String(a.precio)
      }))
    });
    setIntento(false);
    (_a = nombreRef.current) == null ? void 0 : _a.focus();
  };
  const nombreLimpio = form.nombre.trim();
  const filasUsadas = form.alternativas.filter((a) => a.nombre.trim() || String(a.precio).trim());
  const nombresAlt = filasUsadas.map((a) => a.nombre.trim().toLowerCase());
  const errores = {
    nombre: !nombreLimpio ? "Escribe el nombre del grupo." : grupos.some(
      (g) => g.id !== form.editandoId && g.nombre.toLowerCase() === nombreLimpio.toLowerCase()
    ) ? "Ya existe un grupo con ese nombre en este producto." : "",
    alternativas: filasUsadas.length === 0 ? "Agrega al menos una alternativa." : filasUsadas.some((a) => !a.nombre.trim()) ? "Cada precio necesita el nombre de su alternativa." : new Set(nombresAlt).size !== nombresAlt.length ? "No repitas el nombre de una alternativa." : filasUsadas.some((a) => {
      const n = aNumero(a.precio);
      return isNaN(n) || n < 0 || n > PRECIO_MAX;
    }) ? `Los precios deben estar entre S/ 0.00 y S/ ${PRECIO_MAX.toFixed(2)}.` : ""
  };
  const hayErrores = Object.values(errores).some(Boolean);
  const mostrar = (campo) => intento ? errores[campo] : "";
  const guardar = () => {
    setIntento(true);
    if (hayErrores) return;
    const grupo = {
      id: form.editandoId ?? Date.now(),
      nombre: nombreLimpio,
      seleccion: form.seleccion,
      obligatorio: form.obligatorio,
      alternativas: filasUsadas.map((a) => ({
        nombre: a.nombre.trim(),
        precio: aNumero(a.precio)
      }))
    };
    const nuevos = form.editandoId ? grupos.map((g) => g.id === form.editandoId ? grupo : g) : [...grupos, grupo];
    guardarGrupos(productoId, nuevos);
    fijarGruposOpciones(productoId, nuevos.length);
    limpiarFormulario();
  };
  const eliminarGrupo = () => {
    const grupo = grupos.find((g) => g.id === form.editandoId);
    if (!grupo || !window.confirm(`¿Eliminar el grupo "${grupo.nombre}"?`)) return;
    const nuevos = grupos.filter((g) => g.id !== form.editandoId);
    guardarGrupos(productoId, nuevos);
    fijarGruposOpciones(productoId, nuevos.length);
    limpiarFormulario();
  };
  if (!producto) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "carta-vacio", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "No hay productos en tu carta." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Agrega un producto en «Mi carta» para configurar sus opciones." })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "page-head", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "crumb", children: [
          "Carta › Opciones y agregados › ",
          producto.nombre
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "page-title", children: [
          "Opciones de «",
          producto.nombre,
          "»"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "page-sub", children: [
          grupos.length,
          " ",
          grupos.length === 1 ? "grupo" : "grupos",
          " de opciones ·",
          " ",
          totalAlternativas,
          " ",
          totalAlternativas === 1 ? "alternativa" : "alternativas"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "page-actions", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hor-btn primary", onClick: nuevoGrupo, children: "Nuevo grupo" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "op-producto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "np-label", htmlFor: "op-producto", children: "PRODUCTO" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          id: "op-producto",
          className: "np-input op-select",
          value: productoId,
          onChange: (e) => cambiarProducto(Number(e.target.value)),
          children: productosCarta.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: p.id, children: p.nombre }, p.id))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "op-layout", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        grupos.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "carta-vacio", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Este producto todavía no tiene grupos de opciones." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Usa el formulario de la derecha para crear el primero." })
        ] }),
        grupos.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `op-grupo ${form.editandoId === g.id ? "editando" : ""}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "op-grupo-head", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "op-grupo-nombre", children: g.nombre }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "op-tags", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "op-tag", children: g.seleccion === "unica" ? "Selección única" : "Selección múltiple" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `op-tag ${g.obligatorio ? "" : "neutro"}`, children: g.obligatorio ? "Obligatorio" : "Opcional" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "link-accion", onClick: () => editarGrupo(g), children: "Editar" })
            ] })
          ] }),
          g.alternativas.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "op-alt", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: a.nombre }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: a.precio === 0 ? "op-gratis" : "op-precio", children: textoPrecio(a.precio) })
          ] }, a.nombre))
        ] }, g.id))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "card card-body op-form", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "op-form-titulo", children: form.editandoId ? "EDITAR GRUPO DE OPCIONES" : "NUEVO GRUPO DE OPCIONES" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "op-label", htmlFor: "op-nombre", children: "NOMBRE DEL GRUPO" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "op-nombre",
            ref: nombreRef,
            type: "text",
            maxLength: 40,
            className: `np-input ${mostrar("nombre") ? "error" : ""}`,
            placeholder: "Ej. Tamaño",
            value: form.nombre,
            onChange: (e) => cambiarCampo("nombre", e.target.value)
          }
        ),
        mostrar("nombre") && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", children: errores.nombre }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "op-label", children: "TIPO DE SELECCIÓN" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "op-radio", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "radio",
              name: "seleccion",
              checked: form.seleccion === "unica",
              onChange: () => cambiarCampo("seleccion", "unica")
            }
          ),
          "Única"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "op-radio", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "radio",
              name: "seleccion",
              checked: form.seleccion === "multiple",
              onChange: () => cambiarCampo("seleccion", "multiple")
            }
          ),
          "Múltiple"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "hor-switch op-switch", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              role: "switch",
              checked: form.obligatorio,
              onChange: (e) => cambiarCampo("obligatorio", e.target.checked)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hor-slider" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "op-switch-text", children: "Obligatorio para el comensal" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "op-label", children: "ALTERNATIVAS" }),
        form.alternativas.map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "op-alt-form", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              className: "np-input",
              placeholder: "Nombre",
              maxLength: 40,
              value: a.nombre,
              onChange: (e) => cambiarAlternativa(i, "nombre", e.target.value)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              inputMode: "decimal",
              className: "np-input",
              placeholder: "S/ 0.00",
              value: a.precio,
              onChange: (e) => cambiarAlternativa(i, "precio", e.target.value.replace(/[^\d.,]/g, ""))
            }
          ),
          form.alternativas.length > 1 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "op-quitar-alt",
              "aria-label": "Quitar alternativa",
              onClick: () => quitarAlternativa(i),
              children: "✕"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", {})
        ] }, i)),
        mostrar("alternativas") && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "np-error", children: errores.alternativas }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "link-accion op-agregar", onClick: agregarAlternativa, children: "+ Agregar alternativa" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hor-btn primary op-guardar", onClick: guardar, children: "Guardar grupo" }),
        form.editandoId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "op-editando-acciones", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "link-accion", onClick: limpiarFormulario, children: "Cancelar edición" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "link-accion", onClick: eliminarGrupo, children: "Eliminar grupo" })
        ] })
      ] })
    ] })
  ] });
}
function AgotadosDelDia() {
  const idLocal = useLocalActivo();
  const estado = useEstadoLocal(idLocal);
  const enCurso = useEnCola();
  const todos = useProductos(idLocal);
  const categorias = useCategorias(idLocal);
  const [confirmar, setConfirmar] = reactExports.useState(false);
  const nombreCategoria = (id) => {
    var _a;
    return ((_a = categorias.find((c2) => c2.id === id)) == null ? void 0 : _a.nombre) ?? id;
  };
  const productos = todos.filter((p) => !p.retirado);
  const retirados = todos.length - productos.length;
  const totalAgotados = productos.filter((p) => !p.disponible).length;
  const alternar = (producto) => {
    const quedaAgotado = producto.disponible;
    cambiarDisponibilidad(producto.id, !producto.disponible);
    mostrarAviso(
      quedaAgotado ? `«${producto.nombre}» quedó marcado como agotado. Se muestra atenuado en la carta del comensal.` : `«${producto.nombre}» volvió a estar disponible en la carta del comensal.`
    );
  };
  const restablecer = () => {
    restablecerDisponibilidad(idLocal);
    mostrarAviso("Todos los productos volvieron a estar disponibles.");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "page-head", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "crumb", children: "Carta › Agotados del día" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "page-title", children: "Disponibilidad y estado del local" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ag-layout", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card card-body est-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "est-titulo-card", children: "Estado del local" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "est-sub", children: "Se aplica de inmediato a lo que ve el comensal." }),
        ESTADOS_LOCAL.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "label",
          {
            className: `est-opcion ${estado === e.id ? `activa ${e.id}` : ""}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "radio",
                  name: "estado-local",
                  checked: estado === e.id,
                  onChange: () => cambiarEstadoLocal(e.id, idLocal)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "est-radio" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "est-titulo", children: e.titulo }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "est-detalle", children: e.detalle })
              ] })
            ]
          },
          e.id
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hor-aviso", children: [
          "Tienes ",
          enCurso,
          " pedidos en curso. Suspender la recepción no cancela los pedidos ya aceptados."
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ag-head", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "ag-titulo", children: "Agotados del día" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "ag-sub", children: [
              totalAgotados,
              " de ",
              productos.length,
              " productos marcados como agotados",
              retirados > 0 && ` · ${retirados} retirados de la carta`
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "hor-btn ghost",
              onClick: () => setConfirmar(true),
              disabled: totalAgotados === 0,
              children: "Restablecer todos"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ag-tabla", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ag-fila cab", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "PRODUCTO" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "CATEGORÍA" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "PRECIO" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "AGOTADO HOY" })
          ] }),
          productos.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `ag-fila ${p.disponible ? "" : "agotado"}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ag-nombre", children: p.nombre }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ag-cat", children: nombreCategoria(p.categoria) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ag-precio", children: [
              "S/ ",
              p.precio.toFixed(2)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "hor-switch ag-switch", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "checkbox",
                  role: "switch",
                  "aria-label": `Marcar ${p.nombre} como agotado`,
                  checked: !p.disponible,
                  onChange: () => alternar(p)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hor-slider" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `ag-texto ${p.disponible ? "" : "si"}`, children: p.disponible ? "No" : "Sí" })
            ] })
          ] }, p.id))
        ] })
      ] })
    ] }),
    confirmar && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ModalConfirmar,
      {
        titulo: "Restablecer todos los productos",
        texto: `Los ${totalAgotados} productos agotados volverán a estar disponibles para el comensal.`,
        boton: "Restablecer todos",
        onCancelar: () => setConfirmar(false),
        onConfirmar: () => {
          restablecer();
          setConfirmar(false);
        }
      }
    )
  ] });
}
const PREFIJO = "/local/";
const rel = (ruta) => ruta.slice(PREFIJO.length);
const RUTAS_PROPIAS = [
  "perfil",
  "perfil/editar",
  "horario",
  "carta",
  "carta/nuevo",
  "opciones",
  "agotados",
  rel(RUTAS.bandeja),
  rel(RUTAS.entrega),
  rel(RUTAS.resumen)
];
function NotFoundLocal() {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Página no encontrada" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => navigate("/local"), children: "Volver al perfil del local" })
  ] });
}
function App() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(BrowserRouter, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Routes, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Route, { path: "/local", element: /* @__PURE__ */ jsxRuntimeExports.jsx(LocalLayout, {}), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { index: true, element: /* @__PURE__ */ jsxRuntimeExports.jsx(PerfilLocal, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "perfil", element: /* @__PURE__ */ jsxRuntimeExports.jsx(PerfilLocal, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "perfil/editar", element: /* @__PURE__ */ jsxRuntimeExports.jsx(EditarPerfil, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "horario", element: /* @__PURE__ */ jsxRuntimeExports.jsx(HorarioAtencion, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "carta", element: /* @__PURE__ */ jsxRuntimeExports.jsx(MiCarta, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "carta/nuevo", element: /* @__PURE__ */ jsxRuntimeExports.jsx(NuevoProducto, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "carta/:id/editar", element: /* @__PURE__ */ jsxRuntimeExports.jsx(NuevoProducto, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "opciones", element: /* @__PURE__ */ jsxRuntimeExports.jsx(OpcionesAgregados, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "agotados", element: /* @__PURE__ */ jsxRuntimeExports.jsx(AgotadosDelDia, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: rel(RUTAS.bandeja), element: /* @__PURE__ */ jsxRuntimeExports.jsx(BandejaDia, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: `${rel(RUTAS.bandeja)}/:codigo`, element: /* @__PURE__ */ jsxRuntimeExports.jsx(DetallePedido, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: rel(RUTAS.entrega), element: /* @__PURE__ */ jsxRuntimeExports.jsx(EntregaCodigo, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: rel(RUTAS.resumen), element: /* @__PURE__ */ jsxRuntimeExports.jsx(ResumenDia, {}) }),
      SECCIONES_LOCAL.filter((item) => !RUTAS_PROPIAS.includes(rel(item.ruta)) && item.id !== "editar").map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Route,
        {
          path: item.ruta.slice("/local/".length),
          element: /* @__PURE__ */ jsxRuntimeExports.jsx(SeccionPendiente, { titulo: item.titulo })
        },
        item.id
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "*", element: /* @__PURE__ */ jsxRuntimeExports.jsx(NotFoundLocal, {}) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "*", element: /* @__PURE__ */ jsxRuntimeExports.jsx(NotFoundLocal, {}) })
  ] }) });
}
const container = document.getElementById("root");
if (container) {
  client.createRoot(container).render(
    /* @__PURE__ */ jsxRuntimeExports.jsx(React.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) })
  );
}
