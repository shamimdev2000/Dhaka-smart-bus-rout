import mongoose from "mongoose";

const stationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    area: { type: String, trim: true },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    description: { type: String, trim: true },
  },
  { timestamps: true }
);

stationSchema.index({ name: "text", area: "text" });

export default mongoose.model("Station", stationSchema);
