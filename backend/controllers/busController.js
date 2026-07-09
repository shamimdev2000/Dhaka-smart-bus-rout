import Bus from "../models/Bus.js";
import Route from "../models/Route.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import cloudinary from "../config/cloudinary.js";

// @desc Get all buses (supports ?search=&busType=&page=&limit=&sort=)
// @route GET /api/buses
export const getBuses = asyncHandler(async (req, res) => {
  const { search, busType, page = 1, limit = 12, sort = "-createdAt" } = req.query;

  const filter = { isActive: true };
  if (search) filter.$text = { $search: search };
  if (busType) filter.busType = busType;

  const skip = (Number(page) - 1) * Number(limit);

  const [buses, total] = await Promise.all([
    Bus.find(filter)
      .populate({
        path: "route",
        populate: { path: "stations.station", select: "name location" },
      })
      .sort(sort)
      .skip(skip)
      .limit(Number(limit)),
    Bus.countDocuments(filter),
  ]);

  res.json({
    success: true,
    count: buses.length,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
    data: buses,
  });
});

// @desc Get single bus with full route + station details
// @route GET /api/buses/:id
export const getBus = asyncHandler(async (req, res) => {
  const bus = await Bus.findById(req.params.id).populate({
    path: "route",
    populate: { path: "stations.station" },
  });
  if (!bus) throw new ApiError(404, "Bus not found");

  if (bus.route) {
    bus.route.stations.sort((a, b) => a.order - b.order);
  }

  res.json({ success: true, data: bus });
});

// @desc Create bus
// @route POST /api/buses
export const createBus = asyncHandler(async (req, res) => {
  const { name, busNumber, route, busType, fare, operatingHours } = req.body;

  const duplicate = await Bus.findOne({ name });
  if (duplicate) throw new ApiError(409, "Bus with this name already exists");

  const routeExists = await Route.findById(route);
  if (!routeExists) throw new ApiError(400, "Selected route does not exist");

  const image = req.file
    ? { url: req.file.path, publicId: req.file.filename }
    : { url: "", publicId: "" };

  const bus = await Bus.create({
    name,
    busNumber,
    route,
    busType,
    fare,
    operatingHours: operatingHours ? JSON.parse(operatingHours) : undefined,
    image,
  });

  res.status(201).json({ success: true, data: bus });
});

// @desc Update bus
// @route PUT /api/buses/:id
export const updateBus = asyncHandler(async (req, res) => {
  const bus = await Bus.findById(req.params.id);
  if (!bus) throw new ApiError(404, "Bus not found");

  if (req.body.name && req.body.name !== bus.name) {
    const duplicate = await Bus.findOne({ name: req.body.name });
    if (duplicate) throw new ApiError(409, "Bus with this name already exists");
  }

  if (req.body.route) {
    const routeExists = await Route.findById(req.body.route);
    if (!routeExists) throw new ApiError(400, "Selected route does not exist");
  }

  // Replace image if a new one was uploaded
  if (req.file) {
    if (bus.image?.publicId) {
      await cloudinary.uploader.destroy(bus.image.publicId).catch(() => {});
    }
    bus.image = { url: req.file.path, publicId: req.file.filename };
  }

  const { name, busNumber, route, busType, fare, operatingHours, isActive } = req.body;
  if (name) bus.name = name;
  if (busNumber) bus.busNumber = busNumber;
  if (route) bus.route = route;
  if (busType) bus.busType = busType;
  if (fare !== undefined) bus.fare = fare;
  if (operatingHours) bus.operatingHours = JSON.parse(operatingHours);
  if (isActive !== undefined) bus.isActive = isActive;

  await bus.save();
  res.json({ success: true, data: bus });
});

// @desc Delete bus
// @route DELETE /api/buses/:id
export const deleteBus = asyncHandler(async (req, res) => {
  const bus = await Bus.findById(req.params.id);
  if (!bus) throw new ApiError(404, "Bus not found");

  if (bus.image?.publicId) {
    await cloudinary.uploader.destroy(bus.image.publicId).catch(() => {});
  }

  await bus.deleteOne();
  res.json({ success: true, message: "Bus deleted" });
});
