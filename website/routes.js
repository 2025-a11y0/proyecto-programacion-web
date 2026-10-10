// website/routes.js
import { Router } from 'express';
import * as api from './apis.js';
import * as controller from './controllers.js';
import { redirectIfAuthenticated, requireAuth, redirecionarSiLogueado, soloRolComensal} from '../configs/middlewares.js'; 

const router = Router();

router.get('/', controller.home);
router.get('/login', redirecionarSiLogueado,controller.login);
router.post('/login', controller.ingresar);
router.get('/reset-password', controller.resetPassword);
router.get('/about', controller.about);
router.get('/contact', controller.contact);
router.get('/players', controller.players);
router.get('/sign-in', controller.signIn);
router.post('/sign-in', redirectIfAuthenticated, controller.login);
router.get('/sign-out', requireAuth, controller.logout);
router.get('/api/v1/sessions', api.sessionInfo);

export default router;