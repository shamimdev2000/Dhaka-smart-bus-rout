import mongoose from "mongoose";

/**
 * A Route is an ORDERED list of stations. Order matters because
 * search logic depends on the index of "from" and "to" stations
 * within this array (from index must be < to index).
 */
const routeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    stations: [
      {
        station: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Station",
          required: true,
        },
        order: { type: Number, required: true },
      },
    ],
    distanceKm: { type: Number, default: 0 },
    estimatedTimeMinutes: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Route", routeSchema);
