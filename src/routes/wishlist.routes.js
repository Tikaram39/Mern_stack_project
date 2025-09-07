import express from 'express'
import { add, clear_all, get_all } from '../controllers/wishlist.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { only_user } from '../config/constants.js';


const router = express.Router();

router.post('/',authenticate(only_user),add);
router.post('/clear',authenticate(only_user),clear_all);
router.get('/',authenticate(only_user),get_all);





export default router

