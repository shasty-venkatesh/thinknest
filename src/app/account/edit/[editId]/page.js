import { getBlog, getGuest, updateBlog } from "@/lib/actions";
import { auth } from "@/lib/auth";
import mongoose from "mongoose";

async function Page({ params }) {
  const blogId = params.editId;
  const { user } = await auth();
  const guest = await getGuest(user.email);
  const blog = guest.blogs.find((item) =>
    item._id.equals(new mongoose.Types.ObjectId(blogId))
  );
  return (
    <div className="ml-10 mt-10 p-6 w-full ">
      <h2 className="text-3xl font-semibold mb-6 text-left">Edit Blog</h2>
      <form action={updateBlog} className="space-y-5">
        <div>
          <input type="hidden" name="blogId" value={blogId.toString()} />
          <label className="block mb-2 text-gray-700 font-medium">
            Title for Blog:
          </label>
          <input
            type="text"
            name="title"
            required
            className="w-[50%] px-4 py-2 border h-16 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-800"
            placeholder="Enter blog title"
            defaultValue={blog.title}
          />
        </div>
        <div>
          <label className="block mb-2 text-gray-700 font-medium">
            Description:
          </label>
          <textarea
            name="description"
            required
            className="w-[50%] px-4 py-2 border border-gray-300 rounded-md h-32 resize-none focus:outline-none focus:ring-2 focus:ring-stone-800"
            placeholder="Enter blog description"
            defaultValue={blog.description}
          />
        </div>
        <div>
          <label className="block mb-2 text-gray-700 font-medium">
            Image URL:
          </label>
          <input
            type="text"
            name="image"
            required
            className="w-[50%] px-4 py-2 border border-gray-300 h-16 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-800"
            placeholder="Enter image URL"
            defaultValue={blog.image}
          />
        </div>
        <button
          type="submit"
          className="border-2 border-stone-900 px-3 py-2 text-1xl hover:bg-stone-900 hover:text-secondary transition mt-10"
        >
          Update Blog
        </button>
      </form>
    </div>
  );
}

export default Page;
