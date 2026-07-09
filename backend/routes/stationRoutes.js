import express from "express";
import {
  getStations,
  getStation,
  createStation,
  updateStation,
  deleteStation,
} from "../controllers/stationController.js";
import { protect, authorize } from "../middlewares/auth.js";

const router = express.Router();

router.get("/", getStations);
router.get("/:id", getStation);
router.post("/", protect, authorize("admin", "superadmin"), createStation);
router.put("/:id", protect, authorize("admin", "superadmin"), updateStation);
router.delete("/:id", protect, authorize("admin", "superadmin"), deleteStation);

export default router;
