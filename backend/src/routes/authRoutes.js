import { Router } from 'express';
import { register, login } from '../controllers/authController.js';
import { proteger } from '../middlewares/auth.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/perfil', proteger, (req, res) => {
  res.json(req.usuario);
});

export default router;