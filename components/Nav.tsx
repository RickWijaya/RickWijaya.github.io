"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/site";

const links = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of links) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/90 backdrop-blur-md">
      <div aria-hidden className="absolute bottom-0 left-0 h-0.5 bg-orange" style={{ width: `${progress * 100}%` }} />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-white">
          <span className="grid size-8 place-items-center rounded-lg bg-orange text-sm text-navy">RW</span>
          <span className="hidden sm:inline">Ricky Wijaya</span>
        </a>
        <div className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                    active === link.id ? "text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active === link.id && <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-orange" />}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${profile.email}`}
            className="ml-3 rounded-full bg-orange px-5 py-2 text-sm font-bold text-navy transition-colors hover:bg-orange-hover"
          >
            Hire me
          </a>
        </div>
      </nav>
    </header>
  );
}
