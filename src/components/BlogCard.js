import Image from "next/image";
import Link from "next/link";
import Button from "./Button";

function BlogCard({ blog }) {
  const smallDescription = blog.description.slice(0, 100) + "...";

  return (
    <div className="border-b-2 border-stone-900 flex gap-2 pb-2 px-5 mt-8">
      <div>
        <Image
          src={blog.image}
          width="200"
          height="200"
          alt="blog-image"
          className="clip-diagonal"
        />
      </div>
      <div className="flex flex-col pt-5 pl-3 pb-10 justify-between">
        <h1 className="text-3xl font-medium">{blog.title}</h1>
        <p>{smallDescription}</p>
      </div>
      <div className="flex flex-col justify-end pb-3 ml-10 w-[8rem]">
        <Button link={`/blog/${blog.id}`} value="Read More..." />
      </div>
    </div>
  );
}

export default BlogCard;
