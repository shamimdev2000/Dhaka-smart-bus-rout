import mongoose from "mongoose";

/**
 * Favorites are tracked per-device via a sessionId (stored in localStorage
 * on the client) since this app has no end-user authentication, only
 * admin authentication.
 */
const favoriteSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true },
    itemType: { type: String, enum: ["bus", "route"], required: true },
    bus: { type: mongoose.Schema.Types.ObjectId, ref: "Bus" },
    route: { type: mongoose.Schema.Types.ObjectId, ref: "Route" },
  },
  { timestamps: true }
);

favoriteSchema.index({ sessionId: 1, itemType: 1, bus: 1, route: 1 });

export default mongoose.model("Favorite", favoriteSchema);
