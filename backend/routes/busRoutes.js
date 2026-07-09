import express from "express";
import {
  getBuses,
  getBus,
  createBus,
  updateBus,
  deleteBus,
} from "../controllers/busController.js";
import { protect, authorize } from "../middlewares/auth.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

router.get("/", getBuses);
router.get("/:id", getBus);
router.post(
  "/",
  protect,
  authorize("admin", "superadmin"),
  upload.single("image"),
  createBus
);
router.put(
  "/:id",
  protect,
  authorize("admin", "superadmin"),
  upload.single("image"),
  updateBus
);
router.delete("/:id", protect, authorize("admin", "superadmin"), deleteBus);

export default router;
