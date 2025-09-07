import express from 'express';
import { create, getAll, getById, remove, update } from '../controllers/category.controller.js';
import {uploader} from '../middleware/uploader.middleware.js';
import { authenticate } from "../middleware/auth.middleware.js";
import { Role } from "../config/constants.js";


const router = express.Router();
const upload = uploader();

// create category
//@endpoint api/category/
router.post("/", authenticate([Role.ADMIN]), upload.single("logo"), create);

// update
//@endpoint api/category/833-3yhfdyr3rwr93rehi
router.put("/:id", authenticate([Role.ADMIN]), upload.single("logo"), update);

// get all
//@endpoint api/category/
router.get("/", getAll);

// get by id
//@endpoint api/category/833-3yhfdyr3rwr93rehi
router.get("/:id", getById);

// delete
router.delete("/:id", authenticate([Role.ADMIN]), remove);

export default router;