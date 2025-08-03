import EditBlogCard from "@/components/EditBlogCard";
import { getBlog } from "@/lib/actions";
import { auth } from "@/lib/auth";

async function page() {
  const { user } = await auth();
  const response = await getBlog();
  const myBlogs = response.find((item) => item.email === user.email);
  const blogs = myBlogs.blogs;
  return (
    <div className="mt-10">
      {blogs.map((blog, index) => (
        <EditBlogCard key={index} blog={blog} />
      ))}
    </div>
  );
}

export default page;
