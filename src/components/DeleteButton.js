"use client";

import { deleteBlog } from "@/lib/actions";
import { useTransition } from "react";

function DeleteButton({ blogId }) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (confirm("Are you sure you want to delete this blog?")) {
      startTransition(() => {
        deleteBlog(blogId); 
      });
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="border-2 mt-1 border-stone-900 px-2 py-3 hover:bg-stone-900 hover:text-secondary transition disabled:opacity-50"
    >
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}

export default DeleteButton;
