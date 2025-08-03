import BlogCard from "@/components/BlogCard";
import { getBlog } from "@/lib/actions";

async function Page() {
  const data = await getBlog();

  const blogs = [];
  data.forEach((item) => {
    item.blogs.forEach((user) => {
      blogs.push(user);
    });
  });

  console.log(blogs);

  return (
    <div className="flex flex-col items-center justify-center  px-56 py-8">
      <h1 className="self-start text-5xl mb-10 font-bold">Blog Feeds</h1>
      {blogs.map((blog) => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
}

export default Page;
