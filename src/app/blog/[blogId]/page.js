import { getBlog } from "@/lib/actions";
import Image from "next/image";
import mongoose from "mongoose";

async function Page({ params }) {
  const blogId = params.blogId;
  const data = await getBlog();

  const blogs = [];
  data.forEach((item) => {
    item.blogs.forEach((user) => {
      blogs.push(user);
    });
  });
  console.log(blogs);
  const blog = blogs.find((item) =>
    item._id.equals(new mongoose.Types.ObjectId(blogId))
  );
  console.log(blog);

  return (
    <div className="flex flex-col items-center px-6 py-12 max-w-3xl mx-auto ">
      <div className="flex items-center justify-between w-[45rem]">
        <p className="text-sm text-gray-500 self-start mb-2">
          <span className="text-primary-light">Blog —</span> Posted{" "}
          {blog.createdAt}
        </p>
        <p className="text-sm text-gray-500 self-start mb-2">
          <span className="text-primary-light">Author —</span>
          {blog.author}
        </p>
      </div>
      <h1 className="text-4xl font-bold text-gray-900 leading-snug self-start mb-7">
        {blog.title}
      </h1>
      <div className="w-full overflow-hidden">
        <Image
          src={blog.image}
          width={800}
          height={500}
          alt="blog-image"
          className="blog-image"
        />
      </div>

      <div className=" text-gray-700  px-4 flex justify-between mt-9">
        <h2 className="text-3xl font-semibold text-gray-800 w-[40rem]">
          <span className="text-5xl mr-2 text-primary-light">&quot;</span>
          {blog.title}
        </h2>
        <p className="w-[30rem]">{blog.description}</p>
      </div>
    </div>
  );
}

export default Page;
