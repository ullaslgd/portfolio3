import Image from "next/image";
import Artwork from "./Artwork";
import Category from "./Category";

const certificates = [
  { name: "Full Stack Web Development", issuer: "Udemy", date: "2024-05-15" },
  { name: "Web Development Internship", issuer: "Uptricks", date: "2024-11-24" },
  { name: "Introduction to MongoDB", issuer: "MongoDB", date: "2024-12-08" },
  { name: "AWS Technical Essentials", issuer: "Simplilearn", date: "2024-10-23" },
  { name: "Generative AI Essentials", issuer: "LinkedIn", date: "2024-06-23" },
  { name: "Python for Machine Learning", issuer: "Kaggle", date: "2025-01-30" },
  { name: "Intro to Machine Learning", issuer: "Kaggle", date: "2025-01-31" },
  { name: "Data Science Fundamentals", issuer: "Scaler Topics", date: "2025-02-04" },
  { name: "Data Analytics Job Simulation", issuer: "Deloitte", date: "2025-02-07" },
] as const;

const providerIcons = {
  Udemy: "udemy",
  Uptricks: "uptricks",
  MongoDB: "mongodb",
  Simplilearn: "simplilearn",
  LinkedIn: "linkedin",
  Kaggle: "kaggle",
  "Scaler Topics": "scaler",
  Deloitte: "deloitte",
};

const dateFormat = new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default function Certificates() {
  return (
    <Category title="Certificate" artwork={<Artwork type="certificate" />} compact>
      <ul className="divide-y divide-zinc-200">
        {certificates.map(({ name, issuer, date }) => (
          <li key={name} className="flex items-center gap-3 py-3">
            <Image
              src={`/providers/${providerIcons[issuer]}.png`}
              alt=""
              width={36}
              height={36}
              unoptimized
              className="size-9 shrink-0 object-contain"
            />
            <div>
              <p className="font-medium text-gray-800">{name}</p>
              <p className="text-sm text-gray-500">
                {issuer} · <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Category>
  );
}
