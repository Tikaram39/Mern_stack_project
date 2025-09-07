import express from 'express'
import { authenticate } from '../middleware/auth.middleware.js';
import { all_admin_users, only_admin, only_user } from '../config/constants.js';
import { cancel_order, create, get_all, get_all_user_orders, get_by_id, remove, update_status } from '../controllers/order.controller.js';

const router = express.Router()

router.post('/', authenticate(only_user), create)
router.get('/',authenticate(only_admin),get_all)
router.get('/user',authenticate(only_user),get_all_user_orders)
router.get('/:id',authenticate(all_admin_users),get_by_id)
router.put('/:id',authenticate(only_admin),update_status)
router.put('/cancel/:id',authenticate(only_user),cancel_order)
router.delete('/:id',authenticate(only_admin),remove)

export default router