import { Router } from 'express';
import { login, logout, register } from '../controllers/auth.controller';

const router = Router();

router.post('/register.php', register);
router.post('/login.php', login);
router.post('/logout.php', logout);

export default router;
