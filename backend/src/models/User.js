import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    // select: false means queries do NOT return the hash unless we ask for it
    passwordHash: { type: String, required: true, select: false },
    // logins issued before this moment are no longer accepted
    passwordChangedAt: { type: Date },
  },
  { timestamps: true },
);

userSchema.set("toJSON", {
  versionKey: false,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.passwordHash;
    delete ret.passwordChangedAt;
  },
});

export default mongoose.model("User", userSchema);
