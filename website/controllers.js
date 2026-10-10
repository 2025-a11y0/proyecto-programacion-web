// website/controllers.js
export function home(req, res) {
  return res.render('website/home', {
    title: 'Grupo 8',
    currentPage: 'CoffeeBreak',
    description:
      'Pide antes, recoge sin hacer cola.'
  });
}

export function about(req, res) {
  return res.render('website/about', {
    title: 'Acerca de',
    currentPage: 'about',
    description:
      'Esta es una aplicación de ejemplo creada con Node.js, Express y EJS.'
  });
}


export function contact(req, res) {
  return res.render('website/contact', {
    title: 'Acerca de',
    currentPage: 'contact',
    description:
      'Esta es una aplicación de ejemplo creada con Node.js, Express y EJS.'
  });
}

export function players(req, res) {
  return res.render('website/players', {
    title: 'Acerca de',
    currentPage: 'players',
    description:
      'Esta es una aplicación de ejemplo creada con Node.js, Express y EJS.'
  });
}

export function signIn(req, res) {
  return res.render('website/sign-in', {
    title: 'Bienvenido',
  });
}

// ---------------------------------------------------------------
// Usuarios de prueba (temporal: luego se leen de la base de datos
// y las contraseñas se guardan cifradas)
// ---------------------------------------------------------------
const USUARIOS = [
  { id: 1, correo: 'admin@ulima.edu.pe',                  password: 'Coffee123', nombre: 'Administración',   rol: 'administrador' },
  { id: 2, correo: 'encargado@ulima.edu.pe',              password: 'Coffee123', nombre: 'Encargado',        rol: 'local' },
  { id: 3, correo: 'fabrizio.salazar@aloe.ulima.edu.pe',  password: 'Coffee123', nombre: 'Fabrizio Salazar', rol: 'comensal' }
];

// Vista principal según el rol (varias aún no existen: darán 404 hasta que se creen)
const RUTA_POR_ROL = {
  administrador: '/admin',
  local:         '/local/bandeja',
  comensal:      '/locales'
};

const MAX_INTENTOS = 5;
const MINUTOS_BLOQUEO = 15;

export function login(req, res) {
  return res.render('website/login', {
    title: 'Iniciar sesión',
    mensaje: null,
    detalle: null,
    correo: ''
  });
}


export async function ingresar(req, res) {
  const correo = (req.body.correo || '').trim().toLowerCase();
  const password = req.body.password || '';

  // Vuelve a mostrar el login con un mensaje de error
  const fallo = (status, mensaje, detalle = null) =>
    res.status(status).render('website/login', {
      title: 'Iniciar sesión',
      mensaje,
      detalle,
      correo
    });

  // 1. Validación en el servidor (no se confía en el navegador)
  if (!correo || !password) {
    return fallo(400, 'Completa tu correo y tu contraseña.');
  }

  // 2. ¿Está bloqueado por demasiados intentos?
  const ahora = Date.now();
  if (req.session.bloqueoHasta && ahora < req.session.bloqueoHasta) {
    const minutos = Math.ceil((req.session.bloqueoHasta - ahora) / 60000);
    return fallo(429, 'Demasiados intentos fallidos.', `Inténtalo de nuevo en ${minutos} min.`);
  }

  // 3. Buscar al usuario
  const usuario = USUARIOS.find(u => u.correo === correo && u.password === password);

  if (!usuario) {
    req.session.intentosLogin = (req.session.intentosLogin || 0) + 1;
    const restantes = MAX_INTENTOS - req.session.intentosLogin;

    if (restantes <= 0) {
      req.session.intentosLogin = 0;
      req.session.bloqueoHasta = ahora + MINUTOS_BLOQUEO * 60 * 1000;
      return fallo(429, 'Demasiados intentos fallidos.', `Inténtalo de nuevo en ${MINUTOS_BLOQUEO} min.`);
    }

    return fallo(
      403,
      `Correo o contraseña incorrectos. Te quedan ${restantes} ${restantes === 1 ? 'intento' : 'intentos'}.`
    );
  }

  // 4. Credenciales correctas: se crea una sesión nueva
  req.session.regenerate((err) => {
    if (err) {
      return res.status(500).send('Error al iniciar la sesión');
    }

    // `user` lo usa requireAuth / viewSession; username y role son compatibles con los middlewares del profe
    req.session.user = {
      id: usuario.id,
      username: usuario.correo,
      nombre: usuario.nombre,
      role: usuario.rol
    };
    req.session.username = usuario.correo;
    req.session.role = usuario.rol;

    // "Recordarme": la sesión dura 30 días
    if (req.body.recordarme) {
      req.session.cookie.maxAge = 30 * 24 * 60 * 60 * 1000;
    }

    return req.session.save((err2) => {
      if (err2) {
        return res.status(500).send('Error al guardar la sesión');
      }
      return res.redirect(RUTA_POR_ROL[usuario.rol] || '/');
    });
  });
}

export function resetPassword(req, res) {
  return res.render('website/reset-password', {
    title: 'Recuperar Contraseña',
  });
}


export function logout(req, res) {
  req.session.destroy(err => {
    if (err) {
      console.error('Error al cerrar sesión:', err);
      return res.redirect('/');
    }

    // Limpia la cookie de sesión (opcional pero recomendado)
    res.clearCookie('connect.sid');

    // Redirige al login
    res.redirect('/sign-in');
  });
}