import express from 'express'
import { authenticate } from '../middleware/auth.middleware.js';
import { update_profile } from '../controllers/user.controller.js';


const router = express.Router()


// get all


// update profile
router.put('/profile',authenticate(),update_profile)



export default router;