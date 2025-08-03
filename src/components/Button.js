import Link from "next/link";

function Button({ link, value }) {
  return (
    <div>
      <Link
        href={link}
        className="border-2 border-stone-900 px-3 py-2 text-1xl hover:bg-stone-900 hover:text-secondary transition mt-10"
      >
        {value}
      </Link>
    </div>
  );
}

export default Button;
