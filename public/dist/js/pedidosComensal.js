import { r as reactExports } from "./chunk-62JRHF6Z.js";
function leerDemo(clave, inicial, validar = () => true) {
  try {
    const texto = localStorage.getItem(clave);
    if (texto === null) return inicial;
    const valor = JSON.parse(texto);
    return validar(valor) ? valor : inicial;
  } catch {
    return inicial;
  }
}
function guardarDemo(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
    return true;
  } catch {
    if (typeof window !== "undefined") window.dispatchEvent(new Event("campuspide:sin-espacio"));
    return false;
  }
}
function escucharDemo(clave, recibir) {
  if (typeof window === "undefined") return () => {
  };
  const recibirCambio = (evento) => {
    if (evento.key !== clave && evento.key !== null) return;
    try {
      recibir(evento.newValue === null ? null : JSON.parse(evento.newValue));
    } catch {
    }
  };
  window.addEventListener("storage", recibirCambio);
  return () => window.removeEventListener("storage", recibirCambio);
}
let productos = [
  { id: 1, categoria: "desayunos", nombre: "Sándwich de pollo deshilachado", descripcion: "Pan francés, pollo deshilachado y salsa criolla · 8 min · 3 grupos de opciones", precio: 9.5, disponible: true },
  { id: 2, categoria: "desayunos", nombre: "Pan con palta", descripcion: "Pan ciabatta, palta fuerte y tomate · 6 min · 1 grupo de opciones", precio: 8.5, disponible: true },
  { id: 3, categoria: "desayunos", nombre: "Ensalada de frutas", descripcion: "Papaya, piña, plátano y miel · 5 min", precio: 7, disponible: false },
  { id: 4, categoria: "desayunos", nombre: "Tostadas con mermelada", descripcion: "Pan de molde, mermelada de fresa y mantequilla · 4 min", precio: 5.5, disponible: true },
  { id: 5, categoria: "desayunos", nombre: "Café pasado", descripcion: "Café de Chanchamayo, taza de 8 oz · 3 min · 2 grupos de opciones", precio: 3.5, disponible: true },
  { id: 6, categoria: "sandwiches", nombre: "Sándwich de pavo", descripcion: "Pan de molde, pavo, queso y lechuga · 6 min", precio: 8, disponible: true },
  { id: 7, categoria: "sandwiches", nombre: "Sándwich mixto", descripcion: "Jamón y queso a la plancha · 5 min", precio: 6.5, disponible: true },
  { id: 8, categoria: "sandwiches", nombre: "Triple clásico", descripcion: "Palta, tomate y huevo · 7 min", precio: 7.5, disponible: false },
  { id: 9, categoria: "sandwiches", nombre: "Hamburguesa de la casa", descripcion: "Carne de res, queso y papas al hilo · 10 min", precio: 12, disponible: true },
  { id: 10, categoria: "menu", nombre: "Menú ejecutivo", descripcion: "Entrada, segundo y refresco · 12 min", precio: 12, disponible: true },
  { id: 11, categoria: "menu", nombre: "Menú light", descripcion: "Ensalada, plato de fondo ligero y refresco · 12 min", precio: 11, disponible: true },
  { id: 12, categoria: "jugos", nombre: "Jugo de naranja", descripcion: "Naranja recién exprimida, vaso de 12 oz · 4 min", precio: 5, disponible: true },
  { id: 13, categoria: "jugos", nombre: "Limonada frozen", descripcion: "Limón, hielo y azúcar · 3 min", precio: 5.5, disponible: true },
  { id: 14, categoria: "jugos", nombre: "Chicha morada", descripcion: "Jarra personal · 2 min", precio: 4, disponible: false },
  { id: 15, categoria: "jugos", nombre: "Emoliente", descripcion: "Caliente, vaso de 12 oz · 3 min", precio: 3, disponible: true },
  { id: 16, categoria: "snacks", nombre: "Empanada de carne", descripcion: "Horneada, porción individual · 4 min", precio: 4.5, disponible: true },
  { id: 17, categoria: "snacks", nombre: "Keke de zanahoria", descripcion: "Porción individual · 2 min", precio: 3.5, disponible: true },
  { id: 18, categoria: "postres", nombre: "Gelatina de fresa", descripcion: "Vaso de 6 oz · 1 min", precio: 3, disponible: true }
];
const OTROS_PRODUCTOS = [
  { id: 201, idLocal: 2, categoria: "sandwiches", nombre: "Sándwich de pollo", descripcion: "Pollo, lechuga y mayonesa · 8 min", precio: 9, disponible: true },
  { id: 202, idLocal: 2, categoria: "sandwiches", nombre: "Sándwich vegetariano", descripcion: "Palta, queso y tomate · 6 min", precio: 8, disponible: true },
  { id: 203, idLocal: 2, categoria: "jugos", nombre: "Limonada", descripcion: "Vaso personal · 3 min", precio: 4, disponible: false },
  { id: 301, idLocal: 3, categoria: "cafe", nombre: "Cappuccino", descripcion: "Espresso con leche espumada · 5 min", precio: 7, disponible: true },
  { id: 302, idLocal: 3, categoria: "postres", nombre: "Brownie", descripcion: "Chocolate y nueces · 2 min", precio: 5, disponible: true },
  { id: 401, idLocal: 4, categoria: "jugos", nombre: "Jugo surtido", descripcion: "Frutas de estación · 4 min", precio: 6, disponible: true }
];
const FOTOS_INICIALES = {
  1: "sandwich-pollo-deshilachado.jpg",
  2: "pan-con-palta.jpg",
  3: "ensalada-frutas.jpg",
  4: "tostadas-mermelada.jpg",
  5: "cafe-pasado.jpg",
  6: "sandwich-pavo.jpg",
  7: "sandwich-mixto.jpg",
  8: "triple-clasico.jpg",
  9: "hamburguesa.jpg",
  10: "menu-ejecutivo.jpg",
  11: "menu-light.jpg",
  12: "jugo-naranja.jpg",
  13: "limonada-frozen.jpg",
  14: "chicha-morada.jpg",
  15: "emoliente.jpg",
  16: "empanada-carne.jpg",
  17: "keke-zanahoria.jpg",
  18: "gelatina-fresa.jpg",
  201: "sandwich-pollo.jpg",
  202: "sandwich-vegetariano.jpg",
  203: "limonada.jpg",
  301: "cappuccino.jpg",
  302: "brownie.jpg",
  401: "jugo-surtido.jpg"
};
const conFotoInicial = (producto) => ({
  ...producto,
  idLocal: producto.idLocal ?? 1,
  foto: typeof producto.foto === "string" && producto.foto && !producto.foto.startsWith("blob:") ? producto.foto : FOTOS_INICIALES[producto.id] ? `/assets/img/productos/${FOTOS_INICIALES[producto.id]}` : null
});
const CLAVE_HU3$4 = "campuspide.hu3.productosPorLocal";
const validarHU3$4 = (v) => Boolean(Array.isArray(v) && v.every((p) => p && Number.isInteger(p.id) && typeof p.nombre === "string" && typeof p.descripcion === "string" && Number.isFinite(p.precio) && p.precio >= 0));
const anteriores = leerDemo(
  "campuspide.hu3.productos",
  productos,
  validarHU3$4
).map(conFotoInicial);
const inicialHU3$2 = [
  ...anteriores,
  ...OTROS_PRODUCTOS.filter(
    (nuevo) => !anteriores.some((producto) => producto.id === nuevo.id)
  )
];
productos = leerDemo(
  CLAVE_HU3$4,
  inicialHU3$2,
  validarHU3$4
).map(conFotoInicial);
const listeners$6 = /* @__PURE__ */ new Set();
const emit$2 = () => {
  guardarDemo(CLAVE_HU3$4, productos);
  listeners$6.forEach((l) => l());
};
const subscribe$5 = (l) => {
  listeners$6.add(l);
  return () => listeners$6.delete(l);
};
const getSnapshot$4 = () => productos;
function useProductos(idLocal = null) {
  const lista = reactExports.useSyncExternalStore(
    subscribe$5,
    getSnapshot$4,
    getSnapshot$4
  );
  if (idLocal === null) return lista;
  return lista.filter(
    (producto) => (producto.idLocal ?? 1) === Number(idLocal)
  );
}
const useAgotados = (idLocal = 1) => useProductos(idLocal).filter(
  (producto) => !producto.disponible && !producto.retirado
).length;
const verProductos = () => [...productos];
function agregarProducto(producto) {
  productos = [...productos, { ...producto, idLocal: producto.idLocal ?? 1, id: Date.now() }];
  emit$2();
}
const buscarProducto = (id) => productos.find((p) => p.id === Number(id));
function actualizarProducto(id, cambios) {
  productos = productos.map((p) => p.id === Number(id) ? { ...p, ...cambios } : p);
  emit$2();
}
function fijarGruposOpciones(id, cantidad) {
  productos = productos.map((p) => {
    if (p.id !== Number(id)) return p;
    const partes = p.descripcion.split(" · ").filter((t) => !/^\d+ grupos? de opciones$/.test(t));
    if (cantidad > 0) partes.push(`${cantidad} ${cantidad === 1 ? "grupo" : "grupos"} de opciones`);
    return { ...p, descripcion: partes.join(" · ") };
  });
  emit$2();
}
function quitarProducto(id) {
  productos = productos.filter((p) => p.id !== id);
  emit$2();
}
function cambiarDisponibilidad(id, disponible) {
  productos = productos.map((p) => p.id === id ? { ...p, disponible } : p);
  emit$2();
}
function restablecerDisponibilidad(idLocal = 1) {
  productos = productos.map((producto) => {
    const pertenece = producto.idLocal === Number(idLocal);
    if (!pertenece || producto.retirado) {
      return producto;
    }
    return {
      ...producto,
      disponible: true
    };
  });
  emit$2();
}
function retirarProducto(id) {
  productos = productos.map((p) => p.id === id ? { ...p, retirado: true } : p);
  emit$2();
}
function reponerProducto(id) {
  productos = productos.map((p) => p.id === id ? { ...p, retirado: false } : p);
  emit$2();
}
escucharDemo(CLAVE_HU3$4, (valor) => {
  if (valor !== null && !validarHU3$4(valor)) return;
  productos = (valor === null ? inicialHU3$2 : valor).map(conFotoInicial);
  listeners$6.forEach((l) => l());
});
let categorias = [
  { id: "desayunos", nombre: "Desayunos" },
  { id: "sandwiches", nombre: "Sándwiches" },
  { id: "menu", nombre: "Menú del día" },
  { id: "jugos", nombre: "Jugos y bebidas" },
  { id: "snacks", nombre: "Snacks" },
  { id: "postres", nombre: "Postres" },
  { id: "cafe", nombre: "Café" }
];
const copiarCategorias = (ids) => categorias.filter((categoria) => ids.includes(categoria.id)).map((categoria) => ({ ...categoria }));
const CATEGORIAS_INICIALES = {
  1: categorias.map((categoria) => ({ ...categoria })),
  2: copiarCategorias(["sandwiches", "jugos"]),
  3: copiarCategorias(["cafe", "postres"]),
  4: copiarCategorias(["jugos"])
};
const CLAVE_HU3$3 = "campuspide.hu3.categorias";
const validarHU3$3 = (v) => Boolean(Array.isArray(v) && v.length > 0 && v.every((c) => c && typeof c.id === "string" && typeof c.nombre === "string"));
categorias = leerDemo(CLAVE_HU3$3, categorias, validarHU3$3);
const categoriasInicialesPorLocal = Object.fromEntries(
  Object.entries(CATEGORIAS_INICIALES).map(([idLocal, iniciales]) => {
    const usadas = new Set(
      verProductos().filter((producto) => (producto.idLocal ?? 1) === Number(idLocal)).map((producto) => producto.categoria)
    );
    const adicionales = categorias.filter(
      (categoria) => usadas.has(categoria.id) && !iniciales.some((inicial) => inicial.id === categoria.id)
    );
    return [
      idLocal,
      idLocal === "1" ? categorias : [...iniciales, ...adicionales]
    ];
  })
);
let categoriasPorLocal = Object.fromEntries(
  Object.entries(categoriasInicialesPorLocal).map(([idLocal, iniciales]) => [
    idLocal,
    leerDemo(`${CLAVE_HU3$3}.${idLocal}`, iniciales, validarHU3$3)
  ])
);
const listeners$5 = /* @__PURE__ */ new Set();
const subscribe$4 = (listener) => {
  listeners$5.add(listener);
  return () => listeners$5.delete(listener);
};
const getSnapshot$3 = (idLocal = 1) => categoriasPorLocal[idLocal] ?? categoriasPorLocal[1];
function guardarCategorias(idLocal, nuevasCategorias) {
  categoriasPorLocal = {
    ...categoriasPorLocal,
    [idLocal]: nuevasCategorias
  };
  guardarDemo(`${CLAVE_HU3$3}.${idLocal}`, nuevasCategorias);
  listeners$5.forEach((listener) => listener());
}
function useCategorias(idLocal = 1) {
  return reactExports.useSyncExternalStore(
    subscribe$4,
    () => getSnapshot$3(idLocal),
    () => getSnapshot$3(idLocal)
  );
}
const aId = (nombre) => nombre.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function validarNombreCategoria(nombre, idActual = null, idLocal = 1) {
  const n = nombre.trim();
  const lista = getSnapshot$3(idLocal);
  if (!n) return "Ingresa el nombre de la categoría.";
  if (n.length < 3 || n.length > 30) {
    return "Debe tener entre 3 y 30 caracteres.";
  }
  if (lista.some(
    (c) => c.id !== idActual && c.nombre.toLowerCase() === n.toLowerCase()
  )) {
    return "Ya existe una categoría con ese nombre.";
  }
  return "";
}
function agregarCategoria(nombre, idLocal = 1) {
  const lista = getSnapshot$3(idLocal);
  let id = aId(nombre) || "categoria";
  if (lista.some((c) => c.id === id)) {
    id = `${id}-${Date.now()}`;
  }
  guardarCategorias(idLocal, [
    ...lista,
    { id, nombre: nombre.trim() }
  ]);
  return id;
}
function renombrarCategoria(id, nombre, idLocal = 1) {
  guardarCategorias(
    idLocal,
    getSnapshot$3(idLocal).map(
      (c) => c.id === id ? { ...c, nombre: nombre.trim() } : c
    )
  );
}
function eliminarCategoria(id, idLocal = 1) {
  const lista = getSnapshot$3(idLocal);
  const cantidad = verProductos().filter(
    (producto) => (producto.idLocal ?? 1) === Number(idLocal) && producto.categoria === id
  ).length;
  if (cantidad > 0) {
    return `La categoría tiene ${cantidad} ${cantidad === 1 ? "producto" : "productos"}. Muévelos o quítalos primero.`;
  }
  if (lista.length <= 1) {
    return "Debe quedar al menos una categoría.";
  }
  guardarCategorias(idLocal, lista.filter((c) => c.id !== id));
  return "";
}
Object.keys(CATEGORIAS_INICIALES).forEach((idLocal) => {
  escucharDemo(`${CLAVE_HU3$3}.${idLocal}`, (valor) => {
    if (valor !== null && !validarHU3$3(valor)) return;
    categoriasPorLocal = {
      ...categoriasPorLocal,
      [idLocal]: valor ?? categoriasInicialesPorLocal[idLocal]
    };
    listeners$5.forEach((listener) => listener());
  });
});
const GRUPOS_INICIALES = {
  1: [
    {
      id: 1,
      nombre: "Tipo de pan",
      seleccion: "unica",
      obligatorio: true,
      alternativas: [
        { nombre: "Pan francés", precio: 0 },
        { nombre: "Pan ciabatta", precio: 1 },
        { nombre: "Pan integral", precio: 1.5 }
      ]
    },
    {
      id: 2,
      nombre: "Agregados",
      seleccion: "multiple",
      obligatorio: false,
      alternativas: [
        { nombre: "Agregar queso", precio: 2 },
        { nombre: "Palta extra", precio: 2.5 },
        { nombre: "Doble porción de pollo", precio: 4 }
      ]
    },
    {
      id: 3,
      nombre: "Para llevar",
      seleccion: "unica",
      obligatorio: false,
      alternativas: [
        { nombre: "En el local", precio: 0 },
        { nombre: "Empaque para llevar", precio: 0.5 }
      ]
    }
  ],
  2: [
    {
      id: 4,
      nombre: "Tipo de pan",
      seleccion: "unica",
      obligatorio: true,
      alternativas: [
        { nombre: "Ciabatta", precio: 0 },
        { nombre: "Integral", precio: 1 }
      ]
    }
  ],
  5: [
    {
      id: 5,
      nombre: "Tamaño",
      seleccion: "unica",
      obligatorio: true,
      alternativas: [
        { nombre: "Taza de 8 oz", precio: 0 },
        { nombre: "Taza de 12 oz", precio: 1.5 }
      ]
    },
    {
      id: 6,
      nombre: "Endulzante",
      seleccion: "unica",
      obligatorio: false,
      alternativas: [
        { nombre: "Azúcar blanca", precio: 0 },
        { nombre: "Stevia", precio: 0.5 }
      ]
    }
  ]
};
let grupos = GRUPOS_INICIALES;
const CLAVE_HU3$2 = "campuspide.hu3.opciones";
const validarHU3$2 = (v) => Boolean(v && typeof v === "object" && !Array.isArray(v) && Object.values(v).every((lista) => Array.isArray(lista) && lista.every((g) => g && Array.isArray(g.alternativas))));
const inicialHU3$1 = grupos;
grupos = leerDemo(CLAVE_HU3$2, grupos, validarHU3$2);
const listeners$4 = /* @__PURE__ */ new Set();
const emit$1 = () => {
  guardarDemo(CLAVE_HU3$2, grupos);
  listeners$4.forEach((l) => l());
};
const subscribe$3 = (l) => {
  listeners$4.add(l);
  return () => listeners$4.delete(l);
};
const useGrupos = () => reactExports.useSyncExternalStore(subscribe$3, () => grupos, () => grupos);
function guardarGrupos(productoId, lista) {
  grupos = { ...grupos, [productoId]: lista };
  emit$1();
}
escucharDemo(CLAVE_HU3$2, (valor) => {
  if (valor !== null && !validarHU3$2(valor)) return;
  grupos = valor === null ? inicialHU3$1 : valor;
  listeners$4.forEach((l) => l());
});
const MAX_GALERIA = 4;
const FOTOS_EJEMPLO = {
  1: ["/assets/img/local-1.jfif", "/assets/img/mostrador.jpg", "/assets/img/pedido_mostrador.jpg"],
  2: ["/assets/img/local-2.jfif", "/assets/img/productos/sandwich-pollo.jpg", "/assets/img/productos/sandwich-mixto.jpg"],
  3: ["/assets/img/local-3.jfif", "/assets/img/productos/cappuccino.jpg", "/assets/img/productos/brownie.jpg"],
  4: ["/assets/img/local-4.jfif", "/assets/img/productos/jugo-naranja.jpg", "/assets/img/productos/jugo-surtido.jpg"]
};
const PERFIL_CENTRAL = {
  nombre: "Cafetería Central",
  ubicacion: "Pabellón A, primer piso",
  sede: "Sede Monterrico",
  ruc: "20512345678",
  descripcion: "Desayunos, menú del día y café pasado. Atendemos pedidos anticipados desde las 07:00 con recojo en el mostrador principal del pabellón A.",
  correo: "cafeteriacentral@ulima.edu.pe",
  telefono: "945 112 330",
  preparacion: "12 minutos",
  calificacion: "4.6 · 128 calificaciones",
  logo: null,
  // URL de la imagen o null
  galeria: FOTOS_EJEMPLO[1]
};
function crearPerfil(idLocal, nombre, ubicacion, preparacion) {
  return {
    ...PERFIL_CENTRAL,
    nombre,
    ubicacion,
    preparacion,
    descripcion: "Información del local pendiente de completar.",
    ruc: "",
    correo: "",
    telefono: "",
    calificacion: "Sin calificaciones",
    logo: null,
    galeria: FOTOS_EJEMPLO[idLocal]
  };
}
const PERFILES_INICIALES = {
  1: PERFIL_CENTRAL,
  2: crearPerfil(
    2,
    "Sanguchería pabellón E",
    "Pabellón E",
    "10 minutos"
  ),
  3: crearPerfil(
    3,
    "Café de Biblioteca",
    "Biblioteca, piso 1",
    "6 minutos"
  ),
  4: crearPerfil(
    4,
    "Juguería La Fuente",
    "Patio central",
    "8 minutos"
  )
};
({ ...PERFIL_CENTRAL });
const CLAVE_HU3$1 = "campuspide.hu3.perfil";
const validarHU3$1 = (v) => Boolean(v && typeof v.nombre === "string" && Array.isArray(v.galeria));
function conFotosIniciales(datos, idLocal) {
  const galeria = datos.galeria.filter((url) => typeof url === "string" && !url.startsWith("blob:"));
  const habiaFotosTemporales = galeria.length !== datos.galeria.length;
  return {
    ...datos,
    logo: typeof datos.logo === "string" && datos.logo.startsWith("blob:") ? null : datos.logo,
    galeria: galeria.length || datos.galeriaEditada && !habiaFotosTemporales ? galeria : FOTOS_EJEMPLO[idLocal]
  };
}
const centralGuardado = leerDemo(
  CLAVE_HU3$1,
  PERFIL_CENTRAL,
  validarHU3$1
);
let perfiles = Object.fromEntries(
  Object.entries(PERFILES_INICIALES).map(([id, inicial]) => {
    const guardado = leerDemo(
      `${CLAVE_HU3$1}.${id}`,
      id === "1" ? centralGuardado : inicial,
      validarHU3$1
    );
    return [id, conFotosIniciales(guardado, id)];
  })
);
perfiles[1];
const listeners$3 = /* @__PURE__ */ new Set();
const subscribe$2 = (listener) => {
  listeners$3.add(listener);
  return () => listeners$3.delete(listener);
};
const getSnapshot$2 = (idLocal = 1) => perfiles[idLocal] ?? perfiles[1];
function usePerfilLocal(idLocal = 1) {
  return reactExports.useSyncExternalStore(
    subscribe$2,
    () => getSnapshot$2(idLocal),
    () => getSnapshot$2(idLocal)
  );
}
function verPerfilLocal(idLocal = 1) {
  return getSnapshot$2(idLocal);
}
function guardarPerfilLocal(cambios, idLocal = 1) {
  if (!Object.hasOwn(PERFILES_INICIALES, idLocal)) return;
  perfiles = {
    ...perfiles,
    [idLocal]: {
      ...perfiles[idLocal],
      ...cambios,
      galeriaEditada: Object.hasOwn(cambios, "galeria") ? true : perfiles[idLocal].galeriaEditada
    }
  };
  guardarDemo(`${CLAVE_HU3$1}.${idLocal}`, perfiles[idLocal]);
  listeners$3.forEach((listener) => listener());
}
Object.keys(PERFILES_INICIALES).forEach((id) => {
  escucharDemo(`${CLAVE_HU3$1}.${id}`, (valor) => {
    if (valor !== null && !validarHU3$1(valor)) return;
    perfiles = {
      ...perfiles,
      [id]: conFotosIniciales(
        valor ?? (id === "1" ? centralGuardado : PERFILES_INICIALES[id]),
        id
      )
    };
    listeners$3.forEach((listener) => listener());
  });
});
function usePerfilesLocales() {
  return reactExports.useSyncExternalStore(
    subscribe$2,
    () => perfiles,
    () => perfiles
  );
}
let horario = [
  { dia: "Lunes", abierto: true, apertura: "07:00", cierre: "19:00" },
  { dia: "Martes", abierto: true, apertura: "07:00", cierre: "19:00" },
  { dia: "Miércoles", abierto: true, apertura: "07:00", cierre: "19:00" },
  { dia: "Jueves", abierto: true, apertura: "07:00", cierre: "19:00" },
  { dia: "Viernes", abierto: true, apertura: "07:00", cierre: "19:00" },
  { dia: "Sábado", abierto: true, apertura: "08:00", cierre: "13:00" },
  { dia: "Domingo", abierto: false, apertura: "08:00", cierre: "13:00" }
];
const CLAVE_HU3 = "campuspide.hu3.horario";
const validarHU3 = (v) => Boolean(Array.isArray(v) && v.length === 7 && v.every((d) => d && typeof d.dia === "string" && typeof d.apertura === "string" && typeof d.cierre === "string"));
const inicialHU3 = horario;
horario = leerDemo(CLAVE_HU3, horario, validarHU3);
const listeners$2 = /* @__PURE__ */ new Set();
const emit = () => {
  guardarDemo(CLAVE_HU3, horario);
  listeners$2.forEach((l) => l());
};
const subscribe$1 = (l) => {
  listeners$2.add(l);
  return () => listeners$2.delete(l);
};
const getSnapshot$1 = () => horario;
const useHorario = () => reactExports.useSyncExternalStore(subscribe$1, getSnapshot$1, getSnapshot$1);
function guardarHorario(dias) {
  horario = dias.map((d) => ({ ...d }));
  emit();
}
escucharDemo(CLAVE_HU3, (valor) => {
  if (valor !== null && !validarHU3(valor)) return;
  horario = valor === null ? inicialHU3 : valor;
  listeners$2.forEach((l) => l());
});
const ESTADOS_LOCAL = [
  {
    id: "abierto",
    texto: "Abierto",
    titulo: "Abierto",
    desc: "Recibes pedidos con normalidad",
    detalle: "Recibiendo pedidos con normalidad."
  },
  {
    id: "suspendido",
    texto: "Suspendido",
    titulo: "Recepción suspendida",
    desc: "Pausa la recepción de pedidos nuevos",
    detalle: "Sigues visible en el directorio, pero no aceptas nuevos pedidos."
  },
  {
    id: "cerrado",
    texto: "Cerrado",
    titulo: "Cerrado",
    desc: "No recibes pedidos",
    detalle: "Apareces como cerrado hasta tu próximo horario de atención."
  }
];
const ESTADOS_INICIALES = {
  1: "abierto",
  2: "abierto",
  3: "abierto",
  4: "cerrado"
};
const CLAVE$1 = "campuspide.hu3.estadosLocales";
const CLAVE_ANTERIOR = "campuspide.estadoLocal";
const estadoValido = (estado) => ESTADOS_LOCAL.some((opcion) => opcion.id === estado);
function validarEstados(valor) {
  return valor !== null && typeof valor === "object" && !Array.isArray(valor) && Object.entries(valor).every(
    ([idLocal, estado]) => Object.hasOwn(ESTADOS_INICIALES, idLocal) && estadoValido(estado)
  );
}
function cargarEstados() {
  const guardados = leerDemo(CLAVE$1, null, validarEstados);
  if (guardados !== null) {
    return {
      ...ESTADOS_INICIALES,
      ...guardados
    };
  }
  const iniciales = { ...ESTADOS_INICIALES };
  try {
    const anterior = localStorage.getItem(CLAVE_ANTERIOR);
    if (estadoValido(anterior)) {
      iniciales[1] = anterior;
    }
  } catch {
  }
  return iniciales;
}
let estados = cargarEstados();
const listeners$1 = /* @__PURE__ */ new Set();
function subscribe(listener) {
  listeners$1.add(listener);
  return () => listeners$1.delete(listener);
}
function getSnapshot() {
  return estados;
}
function avisarCambios() {
  listeners$1.forEach((listener) => listener());
}
function useEstadosLocales() {
  return reactExports.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getSnapshot
  );
}
function useEstadoLocal(idLocal = 1) {
  const actuales = useEstadosLocales();
  return actuales[idLocal] ?? "cerrado";
}
function cambiarEstadoLocal(nuevoEstado, idLocal = 1) {
  if (!Object.hasOwn(ESTADOS_INICIALES, idLocal)) return;
  if (!estadoValido(nuevoEstado)) return;
  if (estados[idLocal] === nuevoEstado) return;
  estados = {
    ...estados,
    [idLocal]: nuevoEstado
  };
  guardarDemo(CLAVE$1, estados);
  avisarCambios();
}
escucharDemo(CLAVE$1, (valor) => {
  if (valor !== null && !validarEstados(valor)) return;
  estados = {
    ...ESTADOS_INICIALES,
    ...valor ?? {}
  };
  avisarCambios();
});
const CLAVE_LOCAL_ACTIVO = "campuspide.localActivo";
function cargarLocalActivo() {
  try {
    const id = Number(localStorage.getItem(CLAVE_LOCAL_ACTIVO));
    return Object.hasOwn(ESTADOS_INICIALES, id) ? id : 1;
  } catch {
    return 1;
  }
}
let localActivo = cargarLocalActivo();
function getLocalActivo() {
  return localActivo;
}
function useLocalActivo() {
  return reactExports.useSyncExternalStore(
    subscribe,
    getLocalActivo,
    getLocalActivo
  );
}
function cambiarLocalActivo(id) {
  const idNumerico = Number(id);
  if (!Object.hasOwn(ESTADOS_INICIALES, idNumerico)) return;
  if (localActivo === idNumerico) return;
  localActivo = idNumerico;
  guardarDemo(CLAVE_LOCAL_ACTIVO, localActivo);
  avisarCambios();
}
escucharDemo(CLAVE_LOCAL_ACTIVO, (valor) => {
  const id = valor === null ? 1 : Number(valor);
  if (!Object.hasOwn(ESTADOS_INICIALES, id)) return;
  localActivo = id;
  avisarCambios();
});
const MAX_CANTIDAD = 99;
const MAX_NOTA = 240;
const dinero$1 = (n) => Math.round(n * 100) / 100;
function validarSeleccion(producto, grupos2, selecciones = {}) {
  const errores = [];
  const opciones = [];
  const conocidos = new Set(grupos2.map((grupo) => String(grupo.id)));
  if (Object.keys(selecciones).some((id) => !conocidos.has(id))) errores.push("Las opciones del producto cambiaron. Vuelve a seleccionarlas.");
  for (const grupo of grupos2) {
    const valores = selecciones[grupo.id] || [];
    if (!Array.isArray(valores) || new Set(valores).size !== valores.length) {
      errores.push(`Revisa «${grupo.nombre}».`);
      continue;
    }
    if (grupo.obligatorio && !valores.length) errores.push(`Selecciona una opción en «${grupo.nombre}».`);
    if (grupo.seleccion === "unica" && valores.length > 1) errores.push(`Elige solo una opción en «${grupo.nombre}».`);
    for (const nombre of valores) {
      const alternativa = grupo.alternativas.find((item) => item.nombre === nombre);
      if (!alternativa) errores.push(`Una opción de «${grupo.nombre}» ya no existe.`);
      else opciones.push({ grupo: grupo.nombre, nombre, precio: Number(alternativa.precio) });
    }
  }
  const unitario = dinero$1(Number(producto.precio) + opciones.reduce((suma, opcion) => suma + opcion.precio, 0));
  return { errores, opciones, unitario };
}
function evaluarCarrito(items, catalogo) {
  var _a;
  const localId = (_a = items[0]) == null ? void 0 : _a.idLocal;
  return items.map((item) => {
    const producto = catalogo.productos.find((p) => p.id === item.idProducto && p.idLocal === item.idLocal);
    const local = catalogo.locales.find((l) => l.id === item.idLocal);
    const errores = [];
    if (!producto || producto.retirado) errores.push("Este producto ya no está en la carta.");
    else if (!producto.disponible) errores.push("Este producto se agotó. Retíralo para continuar.");
    if (!local || local.estado !== "abierto" || local.sinHorarioHoy) errores.push("El local no recibe pedidos en este momento.");
    if (item.idLocal !== localId) errores.push("El carrito debe contener productos de un solo local.");
    if (!Number.isInteger(item.cantidad) || item.cantidad < 1 || item.cantidad > MAX_CANTIDAD) errores.push("La cantidad no es válida.");
    if (typeof item.nota !== "string" || item.nota.length > MAX_NOTA) errores.push("Revisa la nota del producto.");
    const calculo = producto ? validarSeleccion(producto, catalogo.grupos[item.idProducto] || [], item.selecciones) : { errores: [], opciones: [], unitario: 0 };
    return { ...item, producto, local, ...calculo, errores: [...errores, ...calculo.errores], importe: dinero$1(calculo.unitario * item.cantidad) };
  });
}
function limpiarCarrito(valor) {
  if (!Array.isArray(valor)) return [];
  return valor.filter((item) => item && typeof item.key === "string" && Number.isInteger(item.idLocal) && Number.isInteger(item.idProducto) && Number.isInteger(item.cantidad) && item.cantidad > 0 && item.cantidad <= MAX_CANTIDAD && typeof item.nota === "string" && item.nota.length <= MAX_NOTA && item.selecciones && typeof item.selecciones === "object" && !Array.isArray(item.selecciones) && Object.values(item.selecciones).every((valores) => Array.isArray(valores) && valores.every((nombre) => typeof nombre === "string"))).slice(0, 100);
}
function claveConfiguracion(item) {
  return JSON.stringify([item.idLocal, item.idProducto, Object.entries(item.selecciones).sort(([a], [b]) => a.localeCompare(b)).map(([id, valores]) => [id, [...valores].sort()]), item.nota.trim()]);
}
const CLAVE = "campuspide.hu4.pedidos";
const listeners = /* @__PURE__ */ new Set();
let pedidosGuardados;
const MINUTOS_CANCELACION = 5;
const ESTADOS_PEDIDO = {
  recibido: "Recibido",
  preparacion: "En preparación",
  listo: "Listo para recoger",
  entregado: "Entregado",
  rechazado: "Rechazado",
  cancelado: "Cancelado",
  no_recogido: "No recogido"
};
const dinero = (valor) => Math.round(Number(valor) * 100) / 100;
const minutos = (hora) => {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
};
const horaTexto = (valor) => `${String(Math.floor(valor / 60)).padStart(2, "0")}:${String(valor % 60).padStart(2, "0")}`;
function todosLosPedidos() {
  if (!pedidosGuardados) pedidosGuardados = leerDemo(CLAVE, [], (valor) => Array.isArray(valor));
  return pedidosGuardados;
}
function avisar() {
  listeners.forEach((listener) => listener());
}
function guardarPedidos(pedidos) {
  if (!guardarDemo(CLAVE, pedidos)) return false;
  pedidosGuardados = pedidos;
  avisar();
  return true;
}
function suscribirPedidos(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
escucharDemo(CLAVE, (valor) => {
  pedidosGuardados = Array.isArray(valor) ? valor : [];
  avisar();
});
function leerTodosPedidos() {
  return todosLosPedidos();
}
function usePedidosComensal(usuarioId) {
  const pedidos = reactExports.useSyncExternalStore(suscribirPedidos, todosLosPedidos, todosLosPedidos);
  return pedidos.filter((pedido) => String(pedido.usuarioId) === String(usuarioId)).sort((a, b) => b.creadoEn.localeCompare(a.creadoEn));
}
function franjasRecojo(local, ahora = /* @__PURE__ */ new Date()) {
  if (!local || local.estado !== "abierto" || local.sinHorarioHoy) return [];
  const actual = ahora.getHours() * 60 + ahora.getMinutes() + ahora.getSeconds() / 60 + ahora.getMilliseconds() / 6e4;
  const primera = Math.max(minutos(local.apertura), actual + Math.max(1, Number(local.preparacion || 0)));
  const ultima = minutos(local.cierre) - 30;
  const inicio = Math.ceil(primera / 30) * 30;
  const franjas = [];
  for (let hora = inicio; hora <= ultima; hora += 30) franjas.push(horaTexto(hora));
  return franjas;
}
function crearPedido(usuarioId, local, lineas, horaRecojo, ahora = /* @__PURE__ */ new Date(), comensal = {}) {
  if (!lineas.length || lineas.some((linea) => linea.errores.length)) return null;
  if (!franjasRecojo(local, ahora).includes(horaRecojo)) return null;
  const pedidos = todosLosPedidos();
  const ultimo = pedidos.reduce((mayor, pedido2) => {
    var _a;
    const numero = Number((_a = pedido2.codigo) == null ? void 0 : _a.replace("PED-", ""));
    return Number.isInteger(numero) ? Math.max(mayor, numero) : mayor;
  }, 5e3);
  const codigo = `PED-${ultimo + 1}`;
  const fechaRecojo = new Date(ahora);
  fechaRecojo.setHours(...horaRecojo.split(":").map(Number), 0, 0);
  const creadoEn = ahora.toISOString();
  const items = lineas.map((linea) => ({
    idProducto: linea.idProducto,
    idLocal: linea.idLocal,
    nombre: linea.producto.nombre,
    cantidad: linea.cantidad,
    nota: linea.nota,
    selecciones: linea.selecciones,
    opciones: linea.opciones,
    precioUnitario: linea.unitario,
    importe: linea.importe
  }));
  const subtotal = dinero(items.reduce((total, item) => total + item.importe, 0));
  const pedido = {
    codigo,
    usuarioId: String(usuarioId),
    idLocal: local.id,
    comensal: comensal.nombre || `Comensal ${usuarioId}`,
    telefono: comensal.telefono || "",
    email: comensal.email || "",
    localNombre: local.nombre,
    localUbicacion: local.ubicacion,
    creadoEn,
    fechaRecojo: fechaRecojo.toISOString(),
    horaRecojo,
    estado: "recibido",
    historial: [{ estado: "recibido", fecha: creadoEn }],
    items,
    subtotal,
    total: subtotal
  };
  return guardarPedidos([pedido, ...pedidos]) ? pedido : null;
}
function puedeCancelar(pedido, ahora = /* @__PURE__ */ new Date()) {
  if (!pedido || pedido.estado !== "recibido") return false;
  const transcurrido = ahora.getTime() - new Date(pedido.creadoEn).getTime();
  return transcurrido >= 0 && transcurrido <= MINUTOS_CANCELACION * 60 * 1e3 && ahora.getTime() < new Date(pedido.fechaRecojo).getTime();
}
function cancelarPedido(usuarioId, codigo) {
  const pedidos = todosLosPedidos();
  const pedido = pedidos.find((item) => item.codigo === codigo && String(item.usuarioId) === String(usuarioId));
  if (!puedeCancelar(pedido)) return { ok: false, mensaje: "Ya no se puede cancelar este pedido." };
  const fecha = (/* @__PURE__ */ new Date()).toISOString();
  const actualizados = pedidos.map((item) => item === pedido ? { ...item, estado: "cancelado", historial: [...item.historial, { estado: "cancelado", fecha }] } : item);
  if (!guardarPedidos(actualizados)) return { ok: false, mensaje: "No se pudo guardar la cancelación." };
  return { ok: true, mensaje: "El pedido fue cancelado." };
}
const SIGUIENTES = {
  recibido: ["preparacion", "rechazado", "cancelado"],
  preparacion: ["listo", "recibido", "rechazado"],
  listo: ["preparacion", "entregado", "no_recogido"]
};
function actualizarEstadoPedido(codigo, estado, motivo = "", detalle = "") {
  var _a;
  const pedidos = todosLosPedidos();
  const pedido = pedidos.find((item) => item.codigo === codigo);
  if (!pedido || !((_a = SIGUIENTES[pedido.estado]) == null ? void 0 : _a.includes(estado))) return false;
  const fecha = (/* @__PURE__ */ new Date()).toISOString();
  let historial = [...pedido.historial, { estado, fecha }];
  if (estado === "recibido") historial = historial.filter((item) => item.estado === "recibido");
  if (estado === "preparacion" && pedido.estado === "listo") {
    historial = historial.filter((item) => item.estado !== "listo");
  }
  const actualizado = {
    ...pedido,
    estado,
    historial,
    ...estado === "rechazado" ? { motivoRechazo: motivo, detalleRechazo: detalle } : {}
  };
  return guardarPedidos(pedidos.map((item) => item.codigo === codigo ? actualizado : item));
}
function repetirPedido(pedido, carrito) {
  var _a;
  if (!((_a = pedido == null ? void 0 : pedido.items) == null ? void 0 : _a.length)) return { ok: false, mensaje: "Este pedido no tiene productos para repetir." };
  const items = pedido.items.map((item, indice) => ({
    key: `repetir-${indice}`,
    idLocal: item.idLocal,
    idProducto: item.idProducto,
    cantidad: item.cantidad,
    nota: item.nota,
    selecciones: item.selecciones
  }));
  const revisados = evaluarCarrito(items, carrito.catalogo);
  if (revisados.some((item) => item.errores.length)) {
    return { ok: false, mensaje: "Hay productos agotados o modificados. Revisa la carta antes de repetir." };
  }
  carrito.vaciar();
  for (const item of items) {
    const resultado = carrito.agregar(item);
    if (!resultado.ok) return { ok: false, mensaje: resultado.mensaje || "No se pudo repetir el pedido." };
  }
  return { ok: true };
}
export {
  validarNombreCategoria as A,
  agregarCategoria as B,
  renombrarCategoria as C,
  eliminarCategoria as D,
  ESTADOS_PEDIDO as E,
  quitarProducto as F,
  reponerProducto as G,
  retirarProducto as H,
  buscarProducto as I,
  actualizarProducto as J,
  agregarProducto as K,
  useGrupos as L,
  MINUTOS_CANCELACION as M,
  guardarGrupos as N,
  fijarGruposOpciones as O,
  cambiarDisponibilidad as P,
  restablecerDisponibilidad as Q,
  limpiarCarrito as R,
  leerDemo as S,
  escucharDemo as T,
  guardarDemo as U,
  MAX_CANTIDAD as V,
  claveConfiguracion as W,
  validarSeleccion as X,
  MAX_NOTA as Y,
  cancelarPedido as a,
  useLocalActivo as b,
  crearPedido as c,
  useEstadosLocales as d,
  evaluarCarrito as e,
  franjasRecojo as f,
  usePerfilesLocales as g,
  ESTADOS_LOCAL as h,
  useEstadoLocal as i,
  cambiarLocalActivo as j,
  cambiarEstadoLocal as k,
  leerTodosPedidos as l,
  actualizarEstadoPedido as m,
  useAgotados as n,
  usePerfilLocal as o,
  puedeCancelar as p,
  MAX_GALERIA as q,
  repetirPedido as r,
  suscribirPedidos as s,
  guardarPerfilLocal as t,
  usePedidosComensal as u,
  verPerfilLocal as v,
  useHorario as w,
  guardarHorario as x,
  useProductos as y,
  useCategorias as z
};
