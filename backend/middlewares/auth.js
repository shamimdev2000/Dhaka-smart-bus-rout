import jwt from "jsonwebtoken";
import asyncHandler from "./asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import Admin from "../models/Admin.js";

/**
 * Verifies the JWT sent in the Authorization header and attaches
 * the authenticated admin to req.admin.
 */
export const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    throw new ApiError(401, "Not authorized, no token provided");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = await Admin.findById(decoded.id).select("-password");
    if (!req.admin) throw new ApiError(401, "Admin no longer exists");
    next();
  } catch (error) {
    throw new ApiError(401, "Not authorized, token invalid or expired");
  }
});

/**
 * Role-based authorization guard. Usage: authorize("superadmin")
 */
export const authorize =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.admin?.role)) {
      throw new ApiError(403, "You do not have permission for this action");
    }
    next();
  };
