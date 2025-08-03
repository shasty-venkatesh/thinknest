import Image from "next/image";
import aboutImg1 from "@/images/about-1.jpg";
import aboutImg2 from "@/images/about-2.jpg";

function Page() {
  return (
    <div>
      <section className="flex items-start justify-between px-[10rem] gap-[5rem] my-20">
        <p className="text-xl leading-[2.5rem] mt-6">
          Welcome to Think<span className="text-primary-light">Nest</span> Blog website, a modern platform designed for
          sharing ideas, stories, and experiences across a wide range of topics.
          Our goal is to make blogging simple, accessible, and enjoyable for
          everyone — whether you&apos;re an experienced writer or just getting
          started. This website offers a clean, user-friendly interface where
          you can publish posts, engage with readers, and build your own
          personal or professional brand through blogging. With built-in tools
          for customization, community interaction, and content management,
          Think<span className="text-primary-light">Nest</span> helps you express yourself freely and connect with a broader
          audience online.
        </p>
        <div className="relative w-[2400px] h-[400px]">
          <Image
            src={aboutImg2}
            fill
            alt="about"
            className="object-cover  clip-diagonal"
          />
        </div>
      </section>
      <section className="flex items-start justify-between px-[10rem] gap-[5rem] mb-10 ">
        <div className="relative w-[2400px] h-[400px]">
          <Image
            src={aboutImg1}
            fill
            alt="about"
            className="object-cover clip-diagonal"
          />
        </div>
        <p className="text-xl leading-[2.5rem] mt-6">
          At Think<span className="text-primary-light">Nest</span> Blog website, we believe that every voice matters. That’s
          why we’ve created a space where creativity meets simplicity — allowing
          users to focus on what truly counts: their content. From tech and
          travel to lifestyle and learning, this platform supports all kinds of
          blogs and interests. Our mission is to empower individuals and
          communities to share their knowledge, tell their stories, and inspire
          others through blogging. Whether you&apos;re here to read, write, or
          connect, we’re glad to have you on board. Start your blogging journey
          today with Think<span className="text-primary-light">Nest</span> Blog website.
        </p>
      </section>
    </div>
  );
}

export default Page;
