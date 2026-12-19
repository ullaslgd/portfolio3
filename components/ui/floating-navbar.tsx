"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
];

export function FloatingNav() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let previousY = window.scrollY;

    function handleScroll() {
      const y = window.scrollY;
      const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(y < previousY && y >= scrollRange * 0.05);
      previousY = y;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      aria-label="Main"
      className={`fixed inset-x-0 top-10 z-[5000] mx-auto flex max-w-fit items-center justify-center space-x-4 rounded-full border border-transparent bg-white py-2 pl-8 pr-2 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] transition duration-200 has-[:focus-visible]:translate-y-0 has-[:focus-visible]:opacity-100 motion-reduce:transition-none dark:border-white/20 ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-[100px] opacity-0"
      }`}
    >
      {links.map(({ name, href }) => (
        <Link
          key={href}
          href={href}
          className="flex pr-3 text-sm text-black hover:text-neutral-500 max-sm:pl-1 dark:hover:text-neutral-300"
        >
          {name}
        </Link>
      ))}
    </nav>
  );
}
