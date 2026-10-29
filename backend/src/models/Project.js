import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 80 },
    description: { type: String, default: "", trim: true, maxlength: 300 },
    color: { type: String, default: "bg-primary" },
    dueDate: { type: String, default: "" }, // 'YYYY-MM-DD'
  },
  { timestamps: true },
);

// no two projects may share a name, ignoring upper/lower case
projectSchema.index(
  { title: 1 },
  { unique: true, collation: { locale: "en", strength: 2 } },
);

projectSchema.set("toJSON", {
  versionKey: false,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
  },
});

export default mongoose.model("Project", projectSchema);
