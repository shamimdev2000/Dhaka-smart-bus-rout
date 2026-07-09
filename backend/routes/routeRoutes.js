import express from "express";
import {
  getRoutes,
  getRoute,
  createRoute,
  updateRoute,
  deleteRoute,
} from "../controllers/routeController.js";
import { protect, authorize } from "../middlewares/auth.js";

const router = express.Router();

router.get("/", getRoutes);
router.get("/:id", getRoute);
router.post("/", protect, authorize("admin", "superadmin"), createRoute);
router.put("/:id", protect, authorize("admin", "superadmin"), updateRoute);
router.delete("/:id", protect, authorize("admin", "superadmin"), deleteRoute);

export default router;
