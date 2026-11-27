import { r as reactExports, j as jsxRuntimeExports, O as Outlet, e as useLocation, g as reactDomExports, L as Link, f as useSearchParams, d as useParams } from "./chunk-62JRHF6Z.js";
import { y as useProductos, z as useCategorias, L as useGrupos, g as usePerfilesLocales, w as useHorario, d as useEstadosLocales, R as limpiarCarrito, S as leerDemo, e as evaluarCarrito, T as escucharDemo, U as guardarDemo, V as MAX_CANTIDAD, W as claveConfiguracion, f as franjasRecojo, X as validarSeleccion, Y as MAX_NOTA } from "./pedidosComensal.js";
const LOCALES_SEMILLA = [
  { id: 1, nombre: "Cafetería Central", ubicacion: "Pabellón A, primer piso", apertura: "07:00", cierre: "19:00", preparacion: 12, estado: "abierto", imagen: "/assets/img/local-1.jfif" },
  { id: 2, nombre: "Sanguchería pabellón E", ubicacion: "Pabellón E", apertura: "08:00", cierre: "18:00", preparacion: 10, estado: "abierto", imagen: "/assets/img/local-2.jfif" },
  { id: 3, nombre: "Café de Biblioteca", ubicacion: "Biblioteca, piso 1", apertura: "08:00", cierre: "20:00", preparacion: 6, estado: "abierto", imagen: "/assets/img/local-3.jfif" },
  { id: 4, nombre: "Juguería La Fuente", ubicacion: "Patio central", apertura: "09:00", cierre: "18:00", preparacion: 8, estado: "cerrado", imagen: "/assets/img/local-4.jfif" }
];
const soles = (valor) => `S/ ${Number(valor).toFixed(2)}`;
const minutosProducto = (producto) => {
  var _a, _b;
  return Number(((_b = (_a = producto.descripcion) == null ? void 0 : _a.match(/(?:^| · )(\d+) min(?: · |$)/)) == null ? void 0 : _b[1]) || 5);
};
const descripcionProducto = (producto) => (producto.descripcion || "").split(" · ").filter((parte) => !/^\d+ min$|^\d+ grupos? de opciones$/.test(parte)).join(" · ");
function useCatalogo(idLocal = 1) {
  const productos = useProductos();
  const categorias = useCategorias(idLocal);
  const grupos = useGrupos();
  const perfiles = usePerfilesLocales();
  const horario = useHorario();
  const estados = useEstadosLocales();
  const diaSemana = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"][(/* @__PURE__ */ new Date()).getDay()];
  const hoy = horario.find((dia) => dia.dia === diaSemana);
  const locales = LOCALES_SEMILLA.map((local) => {
    var _a;
    const perfil = perfiles[local.id];
    return {
      ...local,
      nombre: (perfil == null ? void 0 : perfil.nombre) ?? local.nombre,
      ubicacion: (perfil == null ? void 0 : perfil.ubicacion) ?? local.ubicacion,
      descripcion: (perfil == null ? void 0 : perfil.descripcion) ?? "",
      preparacion: parseInt(perfil == null ? void 0 : perfil.preparacion, 10) || local.preparacion,
      imagen: ((_a = perfil == null ? void 0 : perfil.galeria) == null ? void 0 : _a[0]) || local.imagen,
      estado: estados[local.id] ?? local.estado,
      apertura: local.id === 1 ? (hoy == null ? void 0 : hoy.apertura) || local.apertura : local.apertura,
      cierre: local.id === 1 ? (hoy == null ? void 0 : hoy.cierre) || local.cierre : local.cierre,
      sinHorarioHoy: local.id === 1 && hoy ? !hoy.abierto : false
    };
  });
  return {
    locales,
    productos,
    categorias,
    grupos
  };
}
const CarritoContext = reactExports.createContext(null);
function CarritoProvider({ usuarioId, children }) {
  const clave = `campuspide.hu3.carrito.${usuarioId}`;
  const [items, setItems] = reactExports.useState(() => limpiarCarrito(leerDemo(clave, [])));
  const actual = reactExports.useRef(items);
  actual.current = items;
  const catalogo = useCatalogo();
  const lineas = evaluarCarrito(items, catalogo);
  const errores = lineas.flatMap((item) => item.errores);
  const subtotal = Math.round(lineas.reduce((suma, item) => suma + item.importe, 0) * 100) / 100;
  const [mensaje, setMensaje] = reactExports.useState("");
  const guardar = (valor2) => {
    actual.current = valor2;
    guardarDemo(clave, valor2);
    setItems(valor2);
  };
  reactExports.useEffect(() => escucharDemo(clave, (valor2) => {
    const lista = limpiarCarrito(valor2);
    actual.current = lista;
    setItems(lista);
  }), [clave]);
  function agregar(propuesta, reemplazar = false) {
    var _a, _b;
    const prueba = evaluarCarrito([propuesta], catalogo)[0];
    if (prueba.errores.length) return { ok: false, mensaje: prueba.errores[0] };
    const anteriores = actual.current;
    if (anteriores.length && anteriores[0].idLocal !== propuesta.idLocal && !reemplazar) return { ok: false, cambioLocal: true };
    const lista = reemplazar ? [] : anteriores;
    const equivalente = lista.find((item) => claveConfiguracion(item) === claveConfiguracion(propuesta));
    if (equivalente && equivalente.cantidad + propuesta.cantidad > MAX_CANTIDAD) return { ok: false, mensaje: "La cantidad máxima por ítem es 99." };
    if (!equivalente && lista.length >= 100) return { ok: false, mensaje: "El carrito admite hasta 100 ítems." };
    guardar(equivalente ? lista.map((item) => item.key === equivalente.key ? { ...item, cantidad: item.cantidad + propuesta.cantidad } : item) : [...lista, { ...propuesta, nota: propuesta.nota.trim(), key: ((_b = (_a = globalThis.crypto) == null ? void 0 : _a.randomUUID) == null ? void 0 : _b.call(_a)) || `${Date.now()}-${Math.random()}` }]);
    setMensaje("Producto añadido al carrito.");
    return { ok: true };
  }
  const cantidad = items.reduce((total, item) => total + item.cantidad, 0);
  const valor = {
    items,
    lineas,
    subtotal,
    cantidad,
    errores,
    catalogo,
    agregar,
    mensaje,
    setMensaje,
    cambiarCantidad(key, cantidadNueva) {
      if (!Number.isInteger(cantidadNueva) || cantidadNueva < 1 || cantidadNueva > MAX_CANTIDAD) return;
      guardar(actual.current.map((item) => item.key === key ? { ...item, cantidad: cantidadNueva } : item));
    },
    cambiarNota(key, nota) {
      guardar(actual.current.map((item) => item.key === key ? { ...item, nota: nota.slice(0, 240) } : item));
    },
    quitar(key) {
      guardar(actual.current.filter((item) => item.key !== key));
    },
    vaciar() {
      guardar([]);
    },
    prepararConfirmacion() {
      const revisadas = evaluarCarrito(actual.current, catalogo);
      if (!revisadas.length || revisadas.some((item) => item.errores.length)) return false;
      return guardarDemo(`campuspide.hu3.checkout.${usuarioId}`, {
        version: 1,
        usuarioId: Number(usuarioId),
        idLocal: revisadas[0].idLocal,
        subtotal: Math.round(revisadas.reduce((s, item) => s + item.importe, 0) * 100) / 100,
        items: revisadas.map(({ key, idProducto, idLocal, cantidad: cantidad2, nota, selecciones, opciones, unitario, importe, producto }) => ({ key, idProducto, idLocal, cantidad: cantidad2, nota, selecciones, opciones, precioUnitario: unitario, importe, nombre: producto.nombre }))
      });
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CarritoContext.Provider, { value: valor, children });
}
function useCarrito() {
  const contexto = reactExports.useContext(CarritoContext);
  if (!contexto) throw new Error("CarritoProvider debe envolver el panel del comensal.");
  return contexto;
}
const rutaCarta = (id, publico) => `${publico ? "" : "/comensal"}/locales/${id}`;
const rutaProducto = (producto, publico) => `${rutaCarta(producto.idLocal, publico)}/productos/${producto.id}`;
function EstadoVacioCatalogo({ titulo, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hu3-vacio", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: titulo }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children })
  ] });
}
function FotoProducto({ producto, grande = false }) {
  const [errorFoto, setErrorFoto] = reactExports.useState(false);
  reactExports.useEffect(() => setErrorFoto(false), [producto.foto]);
  return producto.foto && !errorFoto ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: `hu3-foto ${grande ? "grande" : ""}`, src: producto.foto, alt: producto.nombre, onError: () => setErrorFoto(true) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `hu3-sin-foto ${grande ? "grande" : ""}`, "aria-label": `Sin fotografía: ${producto.nombre}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: "☕" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: producto.nombre })
  ] });
}
function TarjetaProducto({ producto, publico }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "hu3-producto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(FotoProducto, { producto }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-producto-info", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-fila", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `hu3-badge ${producto.disponible ? "" : "cerrado"}`, children: producto.disponible ? "Disponible" : "Agotado del día" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
          minutosProducto(producto),
          " min"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: rutaProducto(producto, publico), children: producto.nombre }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: descripcionProducto(producto) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-fila", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: soles(producto.precio) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn secundario", to: rutaProducto(producto, publico), children: "Ver detalle" })
      ] })
    ] })
  ] });
}
function ConfirmacionCatalogo({ titulo, children, confirmar = "Confirmar", onConfirmar, onCancelar }) {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const dialogo = ref.current;
    dialogo.showModal();
    return () => dialogo.close();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("dialog", { className: "hu3-dialogo", ref, "aria-labelledby": "hu3-dialogo-titulo", onCancel: (e) => {
    e.preventDefault();
    onCancelar();
  }, onClick: (e) => {
    if (e.target === e.currentTarget) onCancelar();
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-dialogo-cuerpo", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "hu3-dialogo-titulo", children: titulo }),
    children,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-acciones", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hu3-btn secundario", onClick: onCancelar, autoFocus: true, children: "Cancelar" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hu3-btn", onClick: onConfirmar, children: confirmar })
    ] })
  ] }) });
}
function MarcoCatalogo({ children }) {
  const [sinEspacio, setSinEspacio] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const avisar = () => setSinEspacio(true);
    window.addEventListener("campuspide:sin-espacio", avisar);
    return () => window.removeEventListener("campuspide:sin-espacio", avisar);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3", children: [
    children,
    sinEspacio && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hu3-alerta", role: "alert", children: "El navegador no pudo guardar los cambios. Libera espacio para conservarlos al recargar." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {})
  ] });
}
function CabeceraCarrito() {
  var _a, _b;
  const { cantidad, catalogo, items } = useCarrito();
  const { pathname } = useLocation();
  const id = Number(((_a = pathname.match(/\/locales\/(\d+)/)) == null ? void 0 : _a[1]) ?? ((_b = items[0]) == null ? void 0 : _b.idLocal));
  const local = catalogo.locales.find((item) => item.id === id);
  const destinoContador = typeof document !== "undefined" ? document.getElementById("hu3-carrito-contador") : null;
  const destinoLocal = typeof document !== "undefined" ? document.getElementById("hu3-local-activo") : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    destinoContador && reactDomExports.createPortal(cantidad ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cbn-cart-count", "aria-label": `${cantidad} unidades en el carrito`, children: cantidad }) : null, destinoContador),
    destinoLocal && reactDomExports.createPortal((local == null ? void 0 : local.nombre) || "Elegir local", destinoLocal)
  ] });
}
const normalizar = (texto) => String(texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
function ListadoLocales({ publico = false }) {
  const { locales, productos } = useCatalogo();
  const [params, setParams] = useSearchParams();
  const busqueda = params.get("q") || "";
  const todos = params.get("todos") === "1";
  const cambiar = (clave, valor) => setParams((prev) => {
    const siguiente = new URLSearchParams(prev);
    if (valor) siguiente.set(clave, valor);
    else siguiente.delete(clave);
    return siguiente;
  }, { replace: true });
  const visibles = locales.filter((local) => {
    const abierto = franjasRecojo(local).length > 0;
    const coincide = normalizar(`${local.nombre} ${local.ubicacion}`).includes(normalizar(busqueda)) || productos.some((producto) => producto.idLocal === local.id && !producto.retirado && normalizar(producto.nombre).includes(normalizar(busqueda)));
    return (todos || abierto) && coincide;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hu3-contenedor", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-miga", children: [
      publico ? "Inicio" : "Comensal",
      " › Locales"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-titulo", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Locales del campus" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Elige dónde pedir y revisa la carta del día." })
      ] }),
      !publico && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn secundario", to: "/comensal/carrito", children: "Ver carrito" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-filtros", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "hu3-crecer", children: [
        "Buscar local o producto",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "search", placeholder: "Ej. Cafetería Central o café", value: busqueda, onChange: (e) => cambiar("q", e.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "hu3-check", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: todos, onChange: (e) => cambiar("todos", e.target.checked ? "1" : "") }),
        "Mostrar cerrados y suspendidos"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "hu3-resultados", role: "status", children: [
      visibles.length,
      " ",
      visibles.length === 1 ? "local encontrado" : "locales encontrados"
    ] }),
    !visibles.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs(EstadoVacioCatalogo, { titulo: busqueda ? "No encontramos locales" : "No hay locales disponibles ahora", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: busqueda ? "Prueba otro nombre o incluye los locales cerrados." : "Puede que hayan terminado su horario de atención. Revisa sus horarios para volver cuando abran." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "hu3-btn secundario", onClick: () => setParams({ todos: "1" }), children: "Ver todos los locales" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hu3-grid-locales", children: visibles.map((local) => {
      const abierto = franjasRecojo(local).length > 0;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "hu3-local", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: local.imagen, alt: local.nombre }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-local-info", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `hu3-badge ${abierto ? "" : "cerrado"}`, children: abierto ? "Recibe pedidos" : local.estado === "suspendido" ? "Pedidos suspendidos" : local.estado === "cerrado" ? "Cerrado" : "Sin horas de recojo" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: rutaCarta(local.id, publico), children: local.nombre }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: local.ubicacion }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            local.sinHorarioHoy ? "Sin atención hoy" : `${local.apertura} a ${local.cierre}`,
            " · ",
            local.preparacion,
            " min de preparación"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn secundario", to: rutaCarta(local.id, publico), children: "Ver carta" })
        ] })
      ] }, local.id);
    }) })
  ] });
}
function CartaLocal({ publico = false }) {
  const { idLocal } = useParams();
  const { locales, productos, categorias } = useCatalogo(idLocal);
  const [params, setParams] = useSearchParams();
  const local = locales.find((item) => String(item.id) === idLocal);
  if (!local) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hu3-contenedor", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EstadoVacioCatalogo, { titulo: "Local no encontrado", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: publico ? "/locales" : "/comensal/locales", children: "Volver a los locales" }) }) });
  const busqueda = params.get("q") || "";
  const categoria = params.get("categoria") || "";
  const disponibilidad = params.get("disponibilidad") || "todas";
  const min = params.get("min") || "";
  const max = params.get("max") || "";
  const rangoInvalido = min !== "" && (!Number.isFinite(Number(min)) || Number(min) < 0) || max !== "" && (!Number.isFinite(Number(max)) || Number(max) < 0) || min !== "" && max !== "" && Number(min) > Number(max);
  const cambiar = (clave, valor) => setParams((prev) => {
    const siguiente = new URLSearchParams(prev);
    if (valor) siguiente.set(clave, valor);
    else siguiente.delete(clave);
    return siguiente;
  }, { replace: true });
  const carta = productos.filter((producto) => producto.idLocal === local.id && !producto.retirado);
  const visibles = carta.filter((producto) => !rangoInvalido && (!categoria || producto.categoria === categoria) && normalizar(`${producto.nombre} ${producto.descripcion}`).includes(normalizar(busqueda)) && (min === "" || producto.precio >= Number(min)) && (max === "" || producto.precio <= Number(max)) && (disponibilidad === "todas" || (disponibilidad === "disponibles" ? producto.disponible : !producto.disponible)));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hu3-contenedor", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-miga", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: publico ? "/locales" : "/comensal/locales", children: "Locales" }),
      " › ",
      local.nombre
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-titulo", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: local.nombre }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          local.ubicacion,
          " · ",
          local.apertura,
          " a ",
          local.cierre,
          " · ",
          local.preparacion,
          " min"
        ] })
      ] }),
      !publico && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn secundario", to: "/comensal/carrito", children: "Ver carrito" })
    ] }),
    !franjasRecojo(local).length && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-alerta", role: "status", children: [
      "Puedes consultar la carta, pero ahora no hay horas de recojo disponibles. Atención: ",
      local.sinHorarioHoy ? "sin atención hoy" : `${local.apertura} a ${local.cierre}`,
      "."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-categorias", role: "group", "aria-label": "Categorías", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: !categoria ? "seleccionada" : "", type: "button", onClick: () => cambiar("categoria", ""), children: "Todas" }),
      categorias.filter((item) => carta.some((p) => p.categoria === item.id)).map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: categoria === item.id ? "seleccionada" : "", type: "button", onClick: () => cambiar("categoria", item.id), children: item.nombre }, item.id))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-filtros", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "hu3-crecer", children: [
        "Buscar producto",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "search", value: busqueda, placeholder: "Nombre o descripción", onChange: (e) => cambiar("q", e.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "Precio mínimo (S/)",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: "0", step: "0.50", value: min, onChange: (e) => cambiar("min", e.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "Precio máximo (S/)",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: "0", step: "0.50", value: max, onChange: (e) => cambiar("max", e.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "Disponibilidad",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: disponibilidad, onChange: (e) => cambiar("disponibilidad", e.target.value), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "todas", children: "Todas" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "disponibles", children: "Disponibles" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "agotados", children: "Agotados" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "hu3-btn secundario", type: "button", onClick: () => setParams({}), children: "Limpiar filtros" })
    ] }),
    rangoInvalido && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hu3-error", role: "alert", children: "Ingresa precios válidos: el mínimo no debe superar el máximo." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "hu3-resultados", role: "status", children: [
      visibles.length,
      " ",
      visibles.length === 1 ? "producto encontrado" : "productos encontrados"
    ] }),
    visibles.length ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hu3-grid-productos", children: visibles.map((producto) => /* @__PURE__ */ jsxRuntimeExports.jsx(TarjetaProducto, { producto, publico }, producto.id)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(EstadoVacioCatalogo, { titulo: carta.length ? "No hay productos con esos filtros" : "La carta todavía no tiene productos", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: carta.length ? "Prueba otra categoría o limpia los filtros." : "Vuelve a consultar más tarde." }) })
  ] });
}
function FormularioCompra({ producto, local, grupos }) {
  const carrito = useCarrito();
  const [selecciones, setSelecciones] = reactExports.useState({});
  const [cantidad, setCantidad] = reactExports.useState(1);
  const [nota, setNota] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [cambioLocal, setCambioLocal] = reactExports.useState(null);
  const calculo = validarSeleccion(producto, grupos, selecciones);
  const disponible = producto.disponible && !producto.retirado && franjasRecojo(local).length > 0;
  const elegir = (grupo, nombre, marcado) => setSelecciones((prev) => ({ ...prev, [grupo.id]: grupo.seleccion === "unica" ? [nombre] : marcado ? [...prev[grupo.id] || [], nombre] : (prev[grupo.id] || []).filter((item) => item !== nombre) }));
  const aplicar = (propuesta, reemplazar = false) => {
    const resultado = carrito.agregar(propuesta, reemplazar);
    if (resultado.cambioLocal) setCambioLocal(propuesta);
    else if (!resultado.ok) setError(resultado.mensaje);
    else {
      setError("");
      carrito.setMensaje("Producto añadido al carrito. Puedes seguir eligiendo.");
    }
  };
  const agregar = (e) => {
    e.preventDefault();
    if (calculo.errores.length) return setError(calculo.errores[0]);
    if (!Number.isInteger(Number(cantidad)) || Number(cantidad) < 1 || Number(cantidad) > MAX_CANTIDAD) return setError("La cantidad debe ser un entero entre 1 y 99.");
    aplicar({ idLocal: local.id, idProducto: producto.id, selecciones, cantidad: Number(cantidad), nota });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: agregar, children: [
    grupos.map((grupo) => /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "hu3-opciones", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("legend", { children: [
        grupo.nombre,
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
          grupo.obligatorio ? "Obligatorio" : "Opcional",
          " · ",
          grupo.seleccion === "unica" ? "Elige una" : "Puedes elegir varias"
        ] })
      ] }),
      grupo.alternativas.map((alternativa) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "hu3-opcion", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: grupo.seleccion === "unica" ? "radio" : "checkbox", name: `grupo-${grupo.id}`, checked: (selecciones[grupo.id] || []).includes(alternativa.nombre), onChange: (e) => elegir(grupo, alternativa.nombre, e.target.checked) }),
          alternativa.nombre
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: alternativa.precio ? `+ ${soles(alternativa.precio)}` : "Sin costo" })
      ] }, alternativa.nombre)),
      !grupo.obligatorio && grupo.seleccion === "unica" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "hu3-texto-btn", type: "button", onClick: () => setSelecciones((prev) => ({ ...prev, [grupo.id]: [] })), children: "Quitar selección" })
    ] }, grupo.id)),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "hu3-campo", children: [
      "Nota para este producto",
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: "2", maxLength: MAX_NOTA, value: nota, onChange: (e) => setNota(e.target.value), placeholder: "Ej. Sin cebolla, por favor" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
        nota.length,
        "/",
        MAX_NOTA
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-fila", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "hu3-campo", children: [
        "Cantidad",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: "hu3-cantidad", type: "number", min: "1", max: MAX_CANTIDAD, step: "1", value: cantidad, onChange: (e) => setCantidad(e.target.value), required: true })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
        "Total: ",
        soles(calculo.unitario * (Number(cantidad) || 0))
      ] })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hu3-error", role: "alert", children: error }),
    !disponible && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hu3-alerta", role: "status", children: !producto.disponible ? "Este producto está agotado." : "El local no recibe pedidos en este momento." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-acciones", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "hu3-btn", disabled: !disponible, type: "submit", children: "Añadir al carrito" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "hu3-btn secundario", to: "/comensal/carrito", children: "Ver carrito" })
    ] }),
    carrito.mensaje && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hu3-exito", role: "status", children: carrito.mensaje }),
    cambioLocal && /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmacionCatalogo, { titulo: "¿Cambiar de local?", confirmar: "Vaciar y añadir", onCancelar: () => setCambioLocal(null), onConfirmar: () => {
      aplicar(cambioLocal, true);
      setCambioLocal(null);
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
      "Tu carrito contiene productos de otro local. Para pedir en ",
      local.nombre,
      ", se eliminará el carrito anterior."
    ] }) })
  ] });
}
function DetalleProducto({ publico = false }) {
  const { idLocal, idProducto } = useParams();
  const catalogo = useCatalogo();
  const local = catalogo.locales.find((item) => String(item.id) === idLocal);
  const producto = catalogo.productos.find((item) => String(item.id) === idProducto && String(item.idLocal) === idLocal && !item.retirado);
  if (!local || !producto) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hu3-contenedor", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(EstadoVacioCatalogo, { titulo: "Producto no encontrado", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "El producto ya no está publicado o no pertenece a este local." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: local ? rutaCarta(local.id, publico) : publico ? "/locales" : "/comensal/locales", children: "Volver al catálogo" })
  ] }) });
  const grupos = catalogo.grupos[producto.id] || [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hu3-contenedor", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-miga", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: publico ? "/locales" : "/comensal/locales", children: "Locales" }),
      " › ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: rutaCarta(local.id, publico), children: local.nombre }),
      " › ",
      producto.nombre
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hu3-detalle", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(FotoProducto, { producto, grande: true }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `hu3-badge ${producto.disponible ? "" : "cerrado"}`, children: producto.disponible ? "Disponible" : "Agotado del día" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: producto.nombre }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hu3-descripcion", children: descripcionProducto(producto) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          minutosProducto(producto),
          " min de preparación"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hu3-precio", children: soles(producto.precio) }),
        publico ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          grupos.map((grupo) => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hu3-opciones", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: grupo.nombre }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { children: grupo.alternativas.map((alternativa) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
              alternativa.nombre,
              " · ",
              alternativa.precio ? `+ ${soles(alternativa.precio)}` : "Sin costo"
            ] }, alternativa.nombre)) })
          ] }, grupo.id)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Inicia sesión como comensal para añadir productos al carrito." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { className: "hu3-btn", href: "/login", children: "Iniciar sesión" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(FormularioCompra, { producto, local, grupos }, `${local.id}-${producto.id}`)
      ] })
    ] })
  ] });
}
export {
  ConfirmacionCatalogo as C,
  DetalleProducto as D,
  EstadoVacioCatalogo as E,
  FotoProducto as F,
  ListadoLocales as L,
  MarcoCatalogo as M,
  rutaCarta as a,
  CarritoProvider as b,
  CabeceraCarrito as c,
  CartaLocal as d,
  rutaProducto as r,
  soles as s,
  useCarrito as u
};
