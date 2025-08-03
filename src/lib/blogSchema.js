import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    createdAt: { type: String, required: true },
    author: { type: String, required: true },
    image: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { strict: true }
);

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  blogs: [blogSchema],
});

export const userModel =
  mongoose.models?.User || mongoose.model("User", userSchema);
