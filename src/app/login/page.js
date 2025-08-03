

import { signinAction } from "@/lib/actions";
import { FcGoogle } from "react-icons/fc";

function Page() {
  return (
    <div className="flex items-center justify-center h-[80vh]">
      <form action={signinAction}>
        <button className="flex items-center justify-between border-2 border-stone-800 px-5 py-3 text-2xl w-[18rem] cursor-pointer">
          <p className="font-light">Login with Google</p>
          <FcGoogle />
        </button>
      </form>
    </div>
  );
}

export default Page;
