// admin/configs/routes.js
import { Router } from 'express';
import * as admins from '../controllers/admin_controllers.js';
import * as locals from '../controllers/local_controllers.js';
import * as comensales from '../controllers/comensal_controllers.js';
import { requireAuth, soloLocal, soloRolAdmin, soloRolComensal } from '../../configs/middlewares.js';
const router = Router();

// Todas las URL del panel cargan la entrada React local.jsx.
router.get([
  "/local",
  "/local/perfil",   
  "/local/perfil/editar",
  "/local/bandeja",
  "/local/bandeja/:codigo",
  "/local/entrega",
  "/local/resumen",
  "/local/carta",
  "/local/carta/nuevo",
  "/local/carta/:id/editar",
  "/local/opciones",
  "/local/agotados",
  "/local/horario",
  "/local/resenas"
], requireAuth, soloLocal, locals.perfilLocal);

// Panel del comensal: todas las URL cargan la entrada React comensal.jsx.
// Mantener sincronizado con src/routes/comensalRoutes.js
router.get('/comensal', requireAuth, soloRolComensal, (req, res) => res.redirect('/comensal/locales'));
router.get([
  "/comensal/locales",
  "/comensal/locales/:idLocal",
  "/comensal/locales/:idLocal/productos/:idProducto",
  "/comensal/carrito",
  "/comensal/confirmar",
  "/comensal/pedidos",
  "/comensal/pedidos/historial",
  "/comensal/pedidos/:codigo",
  "/comensal/pedidos/:codigo/calificar",
  "/comensal/calificaciones"
], requireAuth, soloRolComensal, comensales.panelComensal);

// Mi cuenta (EJS con formularios, no React)
router.get('/comensal/cuenta', requireAuth, soloRolComensal, comensales.cuenta);
router.post('/comensal/cuenta/datos', requireAuth, soloRolComensal, comensales.guardarDatos);
router.post('/comensal/cuenta/password', requireAuth, soloRolComensal, comensales.cambiarPassword);


// react views
router.get('/admin', soloRolAdmin, admins.home);

export default router;
