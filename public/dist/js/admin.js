import { c as client, j as jsxRuntimeExports, R as React, B as BrowserRouter, a as Routes, b as Route } from "./chunk-62JRHF6Z.js";
import "./bootstrap.bundle.min.js";
function MiPanelAdmin() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card shadow-sm p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-primary", children: "Panel de Administración CoffeeBreak" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", children: "Esta vista está creada directamente por mí." })
  ] }) });
}
function App() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(BrowserRouter, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Routes, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/admin", element: /* @__PURE__ */ jsxRuntimeExports.jsx(MiPanelAdmin, {}) }) }) });
}
const container = document.getElementById("root");
if (container) {
  client.createRoot(container).render(
    /* @__PURE__ */ jsxRuntimeExports.jsx(React.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) })
  );
}
