import { Router } from 'express';
import * as adminController from '../controllers/admin.controller';
import { requireAuth, requireRole } from '../middleware/auth.middleware';

const router = Router();

router.get('/dashboard.php', requireAuth, requireRole('admin'), adminController.dashboard);
router.get('/collectors.php', requireAuth, requireRole('admin'), adminController.getCollectors);
router.post('/collectors.php', requireAuth, requireRole('admin'), adminController.updateCollector);
router.get('/requests.php', requireAuth, requireRole('admin'), adminController.getRequests);
router.get('/dropoffs.php', requireAuth, requireRole('admin'), adminController.getDropoffs);
router.post('/dropoffs.php', requireAuth, requireRole('admin'), adminController.createOrUpdateDropoff);
router.get('/rewards.php', requireAuth, requireRole('admin'), adminController.getRewards);
router.get('/reports.php', requireAuth, requireRole('admin'), adminController.getReports);
router.get('/trends.php', requireAuth, requireRole('admin'), adminController.getTrends);

export default router;
