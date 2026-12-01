import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true, maxlength: 80 },
    description: { type: String, default: "", trim: true, maxlength: 300 },
    color: { type: String, default: "bg-primary" },
    dueDate: { type: String, default: "" }, // 'YYYY-MM-DD'
  },
  { timestamps: true },
);

// a project name only has to be unique for the same user, ignoring upper/lower case
projectSchema.index(
  { user: 1, title: 1 },
  { unique: true, collation: { locale: "en", strength: 2 } },
);

// MongoDB names the id `_id`. The React app expects `id`.
projectSchema.set("toJSON", {
  versionKey: false,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
  },
});

export default mongoose.model("Project", projectSchema);
