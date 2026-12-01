import mongoose from "mongoose";

const loginCodeSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  codeHash: { type: String, required: true },
  attempts: { type: Number, default: 0 },
  rememberMe: { type: Boolean, default: false },
  sentAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, required: true },
});

loginCodeSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("LoginCode", loginCodeSchema);
