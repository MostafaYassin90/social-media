import mongoose from "mongoose";

// Connection Schema
const connectionSchema = new mongoose.Schema({
  from_user_id: { type: String, ref: "User", required: true },
  to_user_id: { type: String, ref: "User", required: true },
  status: { type: String, enum: ["pending", "accepted"], default: "pending" }
}, { timestamps: true });

// Connection Model
const ConnectionModel = mongoose.model("connection", connectionSchema);

export default ConnectionModel;