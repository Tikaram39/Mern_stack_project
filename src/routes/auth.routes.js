import express from 'express';
import {  login ,me, register,logout} from '../controllers/auth.controller.js';
import { uploader } from '../middleware/uploader.middleware.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { all_admin_users } from '../config/constants.js';

const upload = uploader();
const router = express.Router();



router.post('/register',upload.single('profile_image'), register);
router.post('/login',login);

// logout
router.post('/logout',logout);


// auth check /me
router.get('/me',authenticate(all_admin_users),me);

export default router;

