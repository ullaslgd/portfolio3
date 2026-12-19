import Image from "next/image";
import aboutImage from "@/public/2.jpg";

export default function About() {
  return (
    <section id="about" className="portfolio-section flex-row-reverse justify-evenly">
      <div className="flex flex-col font-Poppins md:max-w-[30vw] lg:max-w-[40vw]">
        <h2 className="section-title">About Me</h2>
        <p className="mt-6 text-[16px] text-gray-800 lg:text-[20px]">
          Hey, I’m Ullas. I build websites, mobile apps, and games. I’m the kind of
          developer who’ll spend an afternoon tweaking a button in React, a swipe in
          React Native, or a jump in Unreal Engine 5 until it feels just right.
          Especially the jump.
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 py-4 text-base text-[#5865f2]">
          <span>#webdev</span>
          <span>#appdev</span>
          <span>#gamedev</span>
        </div>
      </div>
      <div className="max-md:hidden">
        <Image src={aboutImage} alt="" height={400} className="rounded-[23px]" />
      </div>
    </section>
  );
}
