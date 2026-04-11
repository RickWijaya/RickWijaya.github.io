"use client";

import { useEffect, useRef } from "react";
import {
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiExpress,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiN8N,
  SiGithub,
  SiDocker,
  SiTypescript,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

const techs = [
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },    
  { name: "React", icon: SiReact, color: "#61DAFB" },          
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { name: "Express.js", icon: SiExpress, color: "#000000" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
  { name: "Prisma", icon: SiPrisma, color: "#2D3748" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "n8n", icon: SiN8N, color: "#EA4B71" },               
  { name: "GitHub", icon: SiGithub, color: "#181717" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "AWS", icon: FaAws, color: "#FF9900" },              
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
];

const TechStack = () => {
  const scrollRef1 = useRef<HTMLDivElement>(null);
  const scrollRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container1 = scrollRef1.current;
    const container2 = scrollRef2.current;
    if (!container1 || !container2) return;

    let frame: number;

    const scroll = () => {
      // Top row → scroll right
      container1.scrollLeft += 0.5;
      if (container1.scrollLeft >= container1.scrollWidth / 2) {
        container1.scrollLeft = 0;
      }

      // Bottom row → scroll left
      container2.scrollLeft -= 0.5;
      if (container2.scrollLeft <= 0) {
        container2.scrollLeft = container2.scrollWidth / 2;
      }

      frame = requestAnimationFrame(scroll);
    };

    frame = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(frame);
  }, []);

  const firstHalf = techs.slice(0, 6);
  const secondHalf = techs.slice(6);

  return (
    <section id="tech-stack" className="py-20 px-4 sm:px-6 bg-foreground">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-background mb-10">
          Tech Stack
        </h2>

        {/* ================= MOBILE (sm + md) ================= */}
        <div className="lg:hidden space-y-6 overflow-hidden">
          
          {/* Row 1 → Right */}
          <div
            ref={scrollRef1}
            className="flex gap-4 overflow-x-hidden"
          >
            {[...firstHalf, ...firstHalf].map((t, i) => (
              <TechCard key={i} tech={t} />
            ))}
          </div>

          {/* Row 2 → Left */}
          <div
            ref={scrollRef2}
            className="flex gap-4 overflow-x-hidden"
          >
            {[...secondHalf, ...secondHalf].map((t, i) => (
              <TechCard key={i} tech={t} />
            ))}
          </div>
        </div>

        {/* ================= DESKTOP (lg → xl) ================= */}
        <div className="hidden lg:grid lg:grid-cols-6 gap-6">
          {techs.map((t) => (
            <TechCard key={t.name} tech={t} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TechCard = ({ tech }: any) => (
  <div
    className="
      flex-shrink-0
      flex flex-col items-center gap-3
      px-6 py-6
      rounded-2xl
      shadow-sm hover:shadow-md
      hover:-translate-y-1
      transition-all duration-300
      min-w-[120px]
    "
    style={{ backgroundColor: tech.color }}
  >
    <tech.icon className="w-8 h-8 text-white" />
    <span className="text-sm font-semibold text-white whitespace-nowrap">
      {tech.name}
    </span>
  </div>
);

export default TechStack;