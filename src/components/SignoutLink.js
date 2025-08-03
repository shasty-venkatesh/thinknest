import { signoutAction } from "@/lib/actions";

function SignoutLink() {
  return (
    <div>
      <form action={signoutAction}>
        <button className="block px-4 py-2 h-[3.5rem] w-full text-left text-2xl  hover:bg-stone-700 hover:text-secondary transition-colors duration-200">
          Sign Out
        </button>
      </form>
    </div>
  );
}

export default SignoutLink;
