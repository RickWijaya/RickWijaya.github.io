"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/site";

// Phone-only bar that keeps "Hire me" one tap away once the hero is scrolled past.
export function MobileBar() {
  const [visible, setVisible] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const contact = document.getElementById("contact");
    const observer = new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting));
    if (contact) observer.observe(contact);

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const shown = visible && !atContact;

  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-50 flex items-center gap-2 rounded-2xl border border-white/10 bg-navy/95 p-2 pl-4 shadow-2xl backdrop-blur transition-all duration-300 md:hidden ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[150%] opacity-0"
      }`}
    >
      <span className="size-2 shrink-0 rounded-full bg-[#22c55e]" />
      <p className="flex-1 truncate text-sm text-white/80">Available for remote work</p>
      <a href={`mailto:${profile.email}`} className="rounded-xl bg-orange px-4 py-2 text-sm font-bold text-navy">
        Get in touch
      </a>
    </div>
  );
}
