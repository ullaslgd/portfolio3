import Image from "next/image";
import { projects } from "@/constants";

export default function Projects() {
  return (
    <section id="projects" className="portfolio-section flex-col font-Poppins">
      <h2 className="section-title">Projects</h2>
      {projects.map(({ link, title, icon, description, stack }) => (
        <a key={link} href={link}>
          <div className="my-3 flex gap-5 rounded-[10px] p-4 hover:bg-[#6a748020]">
            <div className="flex items-start justify-center">
              <Image className="mt-2 rounded-md" src={icon} alt="" height={65} width={65} />
            </div>
            <div className="pl-3">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="py-1 text-sm text-gray-500">{description}</p>
              <span className="text-xs text-[#5865f2]">{stack}</span>
            </div>
          </div>
        </a>
      ))}
    </section>
  );
}
