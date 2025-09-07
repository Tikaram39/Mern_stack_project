// create a brand route

import express from 'express';
import { getAll, getById, create, update, remove} from '../controllers/brand.controllers.js';
import { uploader } from '../middleware/uploader.middleware.js';
import { authenticate } from "../middleware/auth.middleware.js";
import { Role } from "../config/constants.js";

const router = express.Router();
const upload = uploader()

// create
router.post("/", authenticate([Role.ADMIN]), upload.single("logo"), create);

router.put("/:id", authenticate([Role.ADMIN]), upload.single("logo"), update);

router.get("/", getAll);

router.get("/:id", getById);

// delete
router.delete("/:id", authenticate([Role.ADMIN]), remove);

export default router;
