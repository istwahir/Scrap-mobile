import { Router } from 'express';
import adminRoutes from './admin.routes';
import authRoutes from './auth.routes';
import collectorsRoutes from './collectors.routes';
import requestsRoutes from './requests.routes';

const router = Router();

router.use('/collectors', collectorsRoutes);
router.use('/collectors', collectorsRoutes); // duplicates path to mimic /api/collectors/*
router.use('/', authRoutes); // register/login/logout
router.use('/', requestsRoutes); // citizen endpoints
router.use('/admin', adminRoutes);

export default router;
