import Admin from "../models/Admin.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import generateToken from "../utils/generateToken.js";

/**
 * @desc    Register a new admin (superadmin only in production;
 *          left open here for initial project bootstrap)
 * @route   POST /api/auth/register
 */
export const registerAdmin = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  const existing = await Admin.findOne({ email });
  if (existing) throw new ApiError(409, "Admin with this email already exists");

  const admin = await Admin.create({ name, email, password, role });

  res.status(201).json({
    success: true,
    data: {
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      token: generateToken(admin._id, admin.role),
    },
  });
});

/**
 * @desc    Login admin
 * @route   POST /api/auth/login
 */
export const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email }).select("+password");
  if (!admin || !(await admin.matchPassword(password))) {
    throw new ApiError(401, "Invalid email or password");
  }

  res.json({
    success: true,
    data: {
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      token: generateToken(admin._id, admin.role),
    },
  });
});

/**
 * @desc    Get currently logged-in admin profile
 * @route   GET /api/auth/me
 */
export const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.admin });
});
