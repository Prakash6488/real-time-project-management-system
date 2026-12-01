import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  userName: String,
  text: String,
  projectId: String
}, { timestamps: true });

export default mongoose.model("Activity", activitySchema);
