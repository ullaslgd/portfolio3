import Image from "next/image";
import { socials } from "@/constants";
import Artwork from "./Artwork";
import Category from "./Category";

export default function Contact() {
  return (
    <Category title="Social" artwork={<Artwork type="social" />} compact>
      <ul className="grid gap-3 sm:grid-cols-2">
        {socials.map(({ name, icon, link }) => (
          <li key={name}>
            {link ? (
              <a href={link} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border p-3 hover:bg-violet-50">
                <Image src={icon} alt="" height={32} width={32} />
                {name}
              </a>
            ) : (
              <span className="flex items-center gap-3 p-3 text-gray-500">
                <Image src={icon} alt="" height={32} width={32} />
                {name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </Category>
  );
}
