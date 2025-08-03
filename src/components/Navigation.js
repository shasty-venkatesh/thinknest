import { auth } from "@/lib/auth";
import Image from "next/image";
import Link from "next/link";

async function Navigation() {
  const session = await auth();
  return (
    <div className="flex items-center justify-between px-10 p-7 border-b-2 border-stone-800">
      <Link href="/" className="text-[1.5rem] font-extrabold">
        <span className="bg-primary-light py-2 pl-3 pr-1 rounded-l-[1rem] text-secondary">
          T
        </span>
        hink_nest
      </Link>
      <nav>
        <ul className="flex items-center justify-around gap-10 text-[1.2rem] font-medium">
          <li>
            <Link href="/blog" className="hover:text-primary-light transition">
              Blogs
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-primary-light transition">
              About
            </Link>
          </li>
          {session ? (
            <li>
              <div className="flex items-center justify-between">
                <Link
                  href="/account/userBlog"
                  className="hover:text-primary-light transition"
                >
                  {session.user.name}
                </Link>
                <Image
                  src={session.user.image}
                  width={40}
                  height={40}
                  alt="user"
                  className=" ml-5 rounded-full"
                />
              </div>
            </li>
          ) : (
            <li>
              <Link
                href="/account/userBlog"
                className="hover:text-primary-light transition"
              >
                Guest User
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}

export default Navigation;
