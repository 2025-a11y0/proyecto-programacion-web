import { j as jsxRuntimeExports, c as client, R as React, B as BrowserRouter, a as Routes, b as Route } from "./chunk-62JRHF6Z.js";
import "./bootstrap.bundle.min.js";
import { M as MarcoCatalogo, D as DetalleProducto, d as CartaLocal, L as ListadoLocales } from "./DetalleProducto.js";
import "./pedidosComensal.js";
function SeccionPendiente({ titulo }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container py-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "crumb", children: [
      "Visitante › ",
      titulo
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "page-title", children: titulo }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Esta sección está pendiente de implementación." })
  ] });
}
const SECCIONES_WEB = [
  { id: "locales", ruta: "/locales", titulo: "Locales" },
  { id: "carta", ruta: "/locales/:idLocal", titulo: "Carta del local" },
  { id: "producto", ruta: "/locales/:idLocal/productos/:idProducto", titulo: "Detalle del producto" }
];
const PANTALLAS = {
  locales: /* @__PURE__ */ jsxRuntimeExports.jsx(ListadoLocales, { publico: true }),
  carta: /* @__PURE__ */ jsxRuntimeExports.jsx(CartaLocal, { publico: true }),
  producto: /* @__PURE__ */ jsxRuntimeExports.jsx(DetalleProducto, { publico: true })
};
function NotFound() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container py-5 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "h3", children: "Página no encontrada" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "El enlace no existe o la página fue retirada." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "btn btn-success", children: "Volver al inicio" })
  ] });
}
function App() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Routes, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Route, { element: /* @__PURE__ */ jsxRuntimeExports.jsx(MarcoCatalogo, {}), children: [
    SECCIONES_WEB.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Route,
      {
        path: item.ruta,
        element: PANTALLAS[item.id] || /* @__PURE__ */ jsxRuntimeExports.jsx(SeccionPendiente, { titulo: item.titulo })
      },
      item.id
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "*", element: /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, {}) })
  ] }) });
}
const container = typeof document !== "undefined" ? document.getElementById("root") : null;
if (container) {
  client.createRoot(container).render(/* @__PURE__ */ jsxRuntimeExports.jsx(React.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(BrowserRouter, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) }) }));
}
