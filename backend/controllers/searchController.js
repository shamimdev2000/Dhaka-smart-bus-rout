import Bus from "../models/Bus.js";
import Station from "../models/Station.js";
import SearchHistory from "../models/SearchHistory.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import ApiError from "../utils/ApiError.js";

/**
 * @desc  Search buses that travel from one station to another.
 *        A bus qualifies only if BOTH stations exist on its route
 *        AND the "from" station's order index is strictly less than
 *        the "to" station's order index (i.e. the bus actually
 *        travels in that direction).
 * @route GET /api/search?from=<stationId>&to=<stationId>
 */
export const searchBuses = asyncHandler(async (req, res) => {
  const { from, to } = req.query;

  if (!from || !to) {
    throw new ApiError(400, "Both 'from' and 'to' station ids are required");
  }
  if (from === to) {
    throw new ApiError(400, "From and To stations must be different");
  }

  const [fromStation, toStation] = await Promise.all([
    Station.findById(from),
    Station.findById(to),
  ]);
  if (!fromStation || !toStation) {
    throw new ApiError(404, "One or both stations were not found");
  }

  // Only fetch buses whose route actually contains BOTH stations
  const buses = await Bus.find({ isActive: true })
    .populate({
      path: "route",
      populate: { path: "stations.station", select: "name area location" },
    });

  const matches = buses.filter((bus) => {
    if (!bus.route) return false;
    const stations = bus.route.stations;

    const fromEntry = stations.find((s) => s.station?._id.toString() === from);
    const toEntry = stations.find((s) => s.station?._id.toString() === to);

    if (!fromEntry || !toEntry) return false;

    // Core rule: from must come BEFORE to in the ordered route
    return fromEntry.order < toEntry.order;
  });

  // Fire-and-forget: log this search (non-blocking, don't fail the request if it errors)
  SearchHistory.create({
    from: fromStation.name,
    to: toStation.name,
    ip: req.ip,
    sessionId: req.headers["x-session-id"] || undefined,
  }).catch(() => {});

  res.json({
    success: true,
    count: matches.length,
    from: fromStation.name,
    to: toStation.name,
    data: matches,
  });
});

// @desc Get recent searches (global, most recent first)
// @route GET /api/search/recent
export const getRecentSearches = asyncHandler(async (req, res) => {
  const { sessionId } = req.query;
  const filter = sessionId ? { sessionId } : {};
  const recent = await SearchHistory.find(filter)
    .sort({ createdAt: -1 })
    .limit(10)
    .select("from to createdAt");
  res.json({ success: true, data: recent });
});

// @desc Autocomplete station suggestions
// @route GET /api/search/suggestions?q=
export const getStationSuggestions = asyncHandler(async (req, res) => {
  const { q } = req.query;
  if (!q || q.trim().length < 1) {
    return res.json({ success: true, data: [] });
  }
  const suggestions = await Station.find({
    name: { $regex: q, $options: "i" },
  })
    .limit(8)
    .select("name area location");
  res.json({ success: true, data: suggestions });
});
