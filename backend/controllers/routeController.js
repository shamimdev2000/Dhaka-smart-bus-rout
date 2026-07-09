import Route from "../models/Route.js";
import Station from "../models/Station.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import ApiError from "../utils/ApiError.js";

// @desc Get all routes
// @route GET /api/routes
export const getRoutes = asyncHandler(async (req, res) => {
  const routes = await Route.find()
    .populate("stations.station", "name area location")
    .sort({ createdAt: -1 });
  res.json({ success: true, count: routes.length, data: routes });
});

// @desc Get single route (fully populated, ordered by station order)
// @route GET /api/routes/:id
export const getRoute = asyncHandler(async (req, res) => {
  const route = await Route.findById(req.params.id).populate(
    "stations.station",
    "name area location description"
  );
  if (!route) throw new ApiError(404, "Route not found");

  // Ensure stations are returned in the correct order
  route.stations.sort((a, b) => a.order - b.order);

  res.json({ success: true, data: route });
});

// @desc Create route
// @route POST /api/routes
export const createRoute = asyncHandler(async (req, res) => {
  const { name, stations, distanceKm, estimatedTimeMinutes } = req.body;

  if (!stations || stations.length < 2) {
    throw new ApiError(400, "A route must have at least 2 stations");
  }

  // Verify every referenced station exists
  const stationIds = stations.map((s) => s.station);
  const found = await Station.find({ _id: { $in: stationIds } });
  if (found.length !== stationIds.length) {
    throw new ApiError(400, "One or more stations do not exist");
  }

  const route = await Route.create({
    name,
    stations,
    distanceKm,
    estimatedTimeMinutes,
  });

  res.status(201).json({ success: true, data: route });
});

// @desc Update route
// @route PUT /api/routes/:id
export const updateRoute = asyncHandler(async (req, res) => {
  const route = await Route.findById(req.params.id);
  if (!route) throw new ApiError(404, "Route not found");

  if (req.body.stations) {
    const stationIds = req.body.stations.map((s) => s.station);
    const found = await Station.find({ _id: { $in: stationIds } });
    if (found.length !== stationIds.length) {
      throw new ApiError(400, "One or more stations do not exist");
    }
  }

  Object.assign(route, req.body);
  await route.save();
  res.json({ success: true, data: route });
});

// @desc Delete route
// @route DELETE /api/routes/:id
export const deleteRoute = asyncHandler(async (req, res) => {
  const route = await Route.findById(req.params.id);
  if (!route) throw new ApiError(404, "Route not found");
  await route.deleteOne();
  res.json({ success: true, message: "Route deleted" });
});
