import Image from "next/image";
import avatars from "@/public/card-avatars.png";
import toolsAvatar from "@/public/tools-avatar.png";

// Each square occupies one cell of the shared 3 × 2 illustration sheet.
const positions = {
  web: "left-0 top-0",
  app: "-left-full top-0",
  cloud: "right-0 top-0",
  game: "bottom-0 left-0",
  certificate: "bottom-0 -left-full",
  social: "bottom-0 right-0",
};

export default function Artwork({ type }: { type: keyof typeof positions | "tools" }) {
  if (type === "tools") {
    return <Image src={toolsAvatar} alt="" sizes="80px" className="w-full mix-blend-multiply" />;
  }

  return (
    <span className="relative block aspect-square overflow-hidden mix-blend-multiply">
      <Image
        src={avatars}
        alt=""
        sizes="300px"
        className={`absolute h-auto w-[300%] max-w-none ${positions[type]}`}
      />
    </span>
  );
}
