import mongoose from "mongoose";

const busSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, unique: true },
    busNumber: { type: String, trim: true },
    image: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
    },
    route: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Route",
      required: true,
    },
    busType: {
      type: String,
      enum: ["Local", "Sitting", "AC", "Gate Lock"],
      default: "Local",
    },
    fare: { type: Number, default: 0 },
    operatingHours: {
      start: { type: String, default: "06:00" },
      end: { type: String, default: "22:00" },
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

busSchema.index({ name: "text", busNumber: "text" });

export default mongoose.model("Bus", busSchema);
