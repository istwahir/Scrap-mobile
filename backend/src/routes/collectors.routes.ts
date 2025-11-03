import { Router } from 'express';
import * as collectorsController from '../controllers/collectors.controller';
import { requireAuth } from '../middleware/auth.middleware';

const router = Router();

router.post('/register.php', collectorsController.applyCollector);
router.get('/dashboard.php', requireAuth, collectorsController.dashboard);
router.post('/accept_request.php', requireAuth, collectorsController.acceptRequest);
router.post('/decline_request.php', requireAuth, collectorsController.declineRequest);
router.post('/complete_collection.php', requireAuth, collectorsController.completeCollection);
router.post('/update_location.php', requireAuth, collectorsController.updateLocation);
router.get('/earnings.php', requireAuth, collectorsController.earnings);

export default router;
