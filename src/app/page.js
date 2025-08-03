import Button from "@/components/Button";

function Page() {
  return (
    <div className="flex flex-col justify-center items-center h-[39rem] text-center px-4">
      <p className="text-5xl font-dancingScript mb-6">
        &quot;The art of writing is the art of discovering what you
        believe.&quot;
      </p>
      <p className="self-end mr-[10rem] text-stone-500"> – Gustave Flaubert</p>
      <Button link="/blog" value="Explore More" />
    </div>
  );
}

export default Page;
