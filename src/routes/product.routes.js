import express from "express";
import {
  create,
  get_all,
  get_by_id,
  get_featured,
  get_new_arrivals,
  remove,
} from "../controllers/product.controller.js";
import { uploader } from "../middleware/uploader.middleware.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { only_admin } from "../config/constants.js";

const router = express.Router();
const upload = uploader();

router.get("/", get_all);

// get featured
router.get("/featured", get_featured);

// get new arrivals
router.get("/new-arrivals", get_new_arrivals);

// get by category id
router.get("/category/:id", get_new_arrivals);

// get by id
router.get("/:id", get_by_id);

// private route
router.post(
  "/",
  authenticate(only_admin),
  upload.fields([
    { name: "cover_image", maxCount: 1 },
    { name: "images", maxCount: 6 },
  ]),
  create
);
router.delete("/", authenticate(only_admin), remove);
// * update
// router.put(
//   "/:id",
//   authenticate(only_admin),
//   upload.fields([
//     { name: "cover_image", maxCount: 1 },
//     { name: "images", maxCount: 6 },
//   ]),
//   update
// );

//

export default router;
