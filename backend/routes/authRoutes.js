import express from "express";
import { registerAdmin, loginAdmin, getMe } from "../controllers/authController.js";
import { registerValidation, loginValidation } from "../validators/authValidator.js";
import validate from "../validators/validate.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

router.post("/register", registerValidation, validate, registerAdmin);
router.post("/login", loginValidation, validate, loginAdmin);
router.get("/me", protect, getMe);

export default router;
