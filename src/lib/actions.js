"use server";

import mongoose from "mongoose";
import { signIn, signOut } from "./auth";
import { userModel as userSchema } from "./blogSchema";
import db from "./db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function signinAction() {
  await signIn("google", { redirectTo: "/account/userBlog" });
}

export async function signoutAction() {
  await signOut({ redirectTo: "/" });
}

export async function getBlog() {
  await db();
  const response = await userSchema.find();
  return response;
}

export async function getGuest(email) {
  await db();
  return await userSchema.findOne({ email });
}

export async function createGuest(data) {
  await db();
  await userSchema.create(data);
}

export async function addBlog(formData) {
  await db();
  const title = formData.get("title");
  const description = formData.get("description");
  const image = formData.get("imageURL");
  const email = formData.get("email");
  const name = formData.get("name");
  const createdAt = new Date();
  const formattedDate = createdAt.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const newBlog = {
    createdAt: formattedDate,
    image,
    title,
    description,
    author: name,
  };
  console.log(newBlog);
  const response = await userSchema.updateOne(
    { email },
    { $push: { blogs: newBlog } }
  );
  console.log(response);
  redirect("/account/userBlog");
}

export async function deleteBlog(blogId) {
  await db();

  const id = new mongoose.Types.ObjectId(blogId);

  const response = await userSchema.findOneAndUpdate(
    { "blogs._id": id },
    { $pull: { blogs: { _id: id } } },
    { new: true }
  );

  console.log("Updated user:", response);
  revalidatePath("/account/userBlog");
}

export async function updateBlog(formData) {
  await db();

  const id = new mongoose.Types.ObjectId(formData.get("blogId"));

  const response = await userSchema.findOneAndUpdate(
    { "blogs._id": id },
    {
      $set: {
        "blogs.$.title": formData.get("title"),
        "blogs.$.description": formData.get("description"),
        "blogs.$.image": formData.get("image"),
      },
    },
    { new: true }
  );

  console.log("Updated blog inside user:", response);
  redirect("/account/userBlog");
}
