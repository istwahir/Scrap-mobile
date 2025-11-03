import { Router } from 'express';
import * as requestsController from '../controllers/requests.controller';
import { requireAuth } from '../middleware/auth.middleware';

const router = Router();

router.get('/get_dropoffs.php', requestsController.getDropoffs);
router.post('/create_request.php', requireAuth, requestsController.createRequest);
router.get('/get_user_requests.php', requireAuth, requestsController.getUserRequests);
router.post('/cancel_request.php', requireAuth, requestsController.cancelRequest);
router.get('/get_rewards.php', requireAuth, requestsController.getRewards);
router.post('/redeem_reward.php', requireAuth, requestsController.redeemReward);

export default router;
