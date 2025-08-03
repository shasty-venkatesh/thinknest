"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import SignoutLink from "./SignoutLink";

function Sidebar() {
  const path = usePathname();
  return (
    <div className="h-screen w-64 text-stone-800  py-8 border-r-2 border-stone-700 shadow-md">
      <h2 className="text-2xl font-semibold mb-8 text-center">Dashboard</h2>
      <ul className="space-y-1">
        <li>
          <Link
            href="/account/userBlog"
            className={`block px-4 py-2 h-[3.5rem] text-2xl hover:bg-stone-800 transition-colors duration-200 hover:text-secondary ${
              path == "/account/userBlog" ? "bg-stone-800 text-secondary" : ""
            }`}
          >
            Your Blog
          </Link>
        </li>
        <li>
          <Link
            href="/account/addblog"
            className={`block px-4 py-2 h-[3.5rem] text-2xl  hover:bg-stone-700 hover:text-secondary transition-colors duration-200 ${
              path == "/account/addblog" ? "bg-stone-800 text-secondary" : ""
            }`}
          >
            Add Blog
          </Link>
        </li>
        <li>
          <SignoutLink />
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
