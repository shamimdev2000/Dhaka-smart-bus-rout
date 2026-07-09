import Favorite from "../models/Favorite.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import ApiError from "../utils/ApiError.js";

// @desc Get favorites for a session
// @route GET /api/favorites?sessionId=
export const getFavorites = asyncHandler(async (req, res) => {
  const { sessionId } = req.query;
  if (!sessionId) throw new ApiError(400, "sessionId is required");

  const favorites = await Favorite.find({ sessionId })
    .populate("bus")
    .populate("route");
  res.json({ success: true, data: favorites });
});

// @desc Add favorite
// @route POST /api/favorites
export const addFavorite = asyncHandler(async (req, res) => {
  const { sessionId, itemType, bus, route } = req.body;
  if (!sessionId || !itemType) {
    throw new ApiError(400, "sessionId and itemType are required");
  }

  const existing = await Favorite.findOne({
    sessionId,
    itemType,
    ...(bus ? { bus } : {}),
    ...(route ? { route } : {}),
  });
  if (existing) throw new ApiError(409, "Already favorited");

  const favorite = await Favorite.create({ sessionId, itemType, bus, route });
  res.status(201).json({ success: true, data: favorite });
});

// @desc Remove favorite
// @route DELETE /api/favorites/:id
export const removeFavorite = asyncHandler(async (req, res) => {
  const favorite = await Favorite.findById(req.params.id);
  if (!favorite) throw new ApiError(404, "Favorite not found");
  await favorite.deleteOne();
  res.json({ success: true, message: "Removed from favorites" });
});
