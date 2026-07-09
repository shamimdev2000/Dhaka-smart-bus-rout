import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Admin from "../models/Admin.js";
import Station from "../models/Station.js";
import Route from "../models/Route.js";
import Bus from "../models/Bus.js";

dotenv.config();

/**
 * Seeds the database with sample Dhaka stations, a route, a bus,
 * and a default admin account so the app is immediately testable.
 * Run with: npm run seed
 */
const stationData = [
  { name: "Gabtoli", area: "Mirpur", location: { lat: 23.7788, lng: 90.3494 } },
  { name: "Technical", area: "Mirpur", location: { lat: 23.7809, lng: 90.3654 } },
  { name: "Asad Gate", area: "Mohammadpur", location: { lat: 23.7639, lng: 90.3701 } },
  { name: "Farmgate", area: "Tejgaon", location: { lat: 23.7568, lng: 90.3897 } },
  { name: "Mohakhali", area: "Mohakhali", location: { lat: 23.7806, lng: 90.4058 } },
  { name: "Banani", area: "Banani", location: { lat: 23.7937, lng: 90.4066 } },
  { name: "Badda", area: "Badda", location: { lat: 23.7808, lng: 90.4260 } },
];

const seed = async () => {
  await connectDB();

  console.log("Clearing existing data...");
  await Promise.all([
    Station.deleteMany(),
    Route.deleteMany(),
    Bus.deleteMany(),
  ]);

  console.log("Seeding stations...");
  const stations = await Station.insertMany(stationData);

  console.log("Seeding route...");
  const route = await Route.create({
    name: "Gabtoli - Badda Route",
    stations: stations.map((s, index) => ({ station: s._id, order: index })),
    distanceKm: 18,
    estimatedTimeMinutes: 75,
  });

  console.log("Seeding bus...");
  await Bus.create({
    name: "Bihanga Paribahan",
    busNumber: "DHK-1234",
    route: route._id,
    busType: "Sitting",
    fare: 40,
    operatingHours: { start: "06:00", end: "22:00" },
    image: { url: "", publicId: "" },
  });

  console.log("Seeding default admin...");
  const existingAdmin = await Admin.findOne({ email: "admin@dhakabus.com" });
  if (!existingAdmin) {
    await Admin.create({
      name: "Super Admin",
      email: "admin@dhakabus.com",
      password: "admin123",
      role: "superadmin",
    });
    console.log("Default admin created -> admin@dhakabus.com / admin123");
  }

  console.log("Seeding complete!");
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
