import Image from "next/image";
import DeleteButton from "./DeleteButton";
import Link from "next/link";

function EditBlogCard({ blog }) {
  const smallDescription = blog.description.slice(0, 150) + "...";
  const blogId = blog._id;
  return (
    <div className="border-b-2 border-stone-900 mt-3 flex gap-2 pb-2 px-5 ">
      <div>
        <Image
          src={blog.image}
          width="200"
          height="200"
          alt="blog-image"
          className="clip-diagonal"
        />
      </div>
      <div className="flex flex-col pt-7 pl-3 pb-12 justify-between">
        <h1 className="text-3xl font-medium">{blog.title}</h1>
        <p>{smallDescription}</p>
      </div>
      <div className="flex flex-col justify-end pb-3 ml-10 w-[8rem]">
        <Link
          href={`/account/edit/${blogId.toString()}`}
          className="border-2 border-stone-900 px-2 py-3 text-center hover:bg-stone-900 hover:text-secondary transition"
        >
          Edit
        </Link>
        <DeleteButton blogId={blogId.toString()} />
      </div>
    </div>
  );
}

export default EditBlogCard;
