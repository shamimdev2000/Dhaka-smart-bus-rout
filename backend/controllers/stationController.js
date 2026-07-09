import Station from "../models/Station.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import ApiError from "../utils/ApiError.js";

// @desc Get all stations (supports ?search=)
// @route GET /api/stations
export const getStations = asyncHandler(async (req, res) => {
  const { search } = req.query;
  const filter = search ? { $text: { $search: search } } : {};
  const stations = await Station.find(filter).sort({ name: 1 });
  res.json({ success: true, count: stations.length, data: stations });
});

// @desc Get single station
// @route GET /api/stations/:id
export const getStation = asyncHandler(async (req, res) => {
  const station = await Station.findById(req.params.id);
  if (!station) throw new ApiError(404, "Station not found");
  res.json({ success: true, data: station });
});

// @desc Create station
// @route POST /api/stations
export const createStation = asyncHandler(async (req, res) => {
  const { name, area, location, description } = req.body;

  const duplicate = await Station.findOne({ name });
  if (duplicate) throw new ApiError(409, "Station with this name already exists");

  const station = await Station.create({ name, area, location, description });
  res.status(201).json({ success: true, data: station });
});

// @desc Update station
// @route PUT /api/stations/:id
export const updateStation = asyncHandler(async (req, res) => {
  const station = await Station.findById(req.params.id);
  if (!station) throw new ApiError(404, "Station not found");

  if (req.body.name && req.body.name !== station.name) {
    const duplicate = await Station.findOne({ name: req.body.name });
    if (duplicate) throw new ApiError(409, "Station with this name already exists");
  }

  Object.assign(station, req.body);
  await station.save();
  res.json({ success: true, data: station });
});

// @desc Delete station
// @route DELETE /api/stations/:id
export const deleteStation = asyncHandler(async (req, res) => {
  const station = await Station.findById(req.params.id);
  if (!station) throw new ApiError(404, "Station not found");
  await station.deleteOne();
  res.json({ success: true, message: "Station deleted" });
});
