import Image from "next/image";
import { skillGroups } from "@/constants";
import Artwork from "./Artwork";
import Category from "./Category";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="portfolio-section flex-col gap-3 p-3 font-Poppins"
    >
      <h2 id="skills-title" className="section-title">Technical Skills</h2>
      <div className="grid gap-2 md:grid-cols-2 md:[&>button:last-of-type]:col-span-2">
        {skillGroups.map(({ category, skills, artwork }) => (
          <Category key={category} title={category} artwork={<Artwork type={artwork} />}>
            <ul className="flex flex-wrap gap-3">
              {skills.map(({ name, icon }) => (
                <li key={name} className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2">
                  <Image
                    src={icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className={icon === "/lore.svg" ? "invert" : undefined}
                  />
                  {name}
                </li>
              ))}
            </ul>
          </Category>
        ))}
      </div>
    </section>
  );
}
