import mongoose from "mongoose";

const searchHistorySchema = new mongoose.Schema(
  {
    from: { type: String, required: true },
    to: { type: String, required: true },
    ip: { type: String },
    sessionId: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("SearchHistory", searchHistorySchema);
