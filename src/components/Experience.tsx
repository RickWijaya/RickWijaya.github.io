import grid from "@/assets/grid.png";

"use client";

const experiences = [
  {
    role: "Software Engineer Intern",
    company: "Kairos Business Solutions",
    period: "March 2026 - Present",
    current: true,
    description: "ERP Consultant Intern (Epicor Kinetic) – Developed and customized ERP solutions (BAQ, BPM, dashboards), supported client requirements, and performed system debugging while training in end-to-end ERP implementation and consulting."
  },
  {
    role: "Full-Stack Web Developer",
    company: "SmartPath",
    period: "Dec 2025 – March 2026",
    current: false,
    description:
      "Built scalable full-stack applications using Next.js, Express, PostgreSQL, and Docker. Translated Figma designs into production-ready interfaces and managed deployment workflows.",
  },
  {
    role: "Video Editor",
    company: "SmartPath",
    period: "Sep 2025 – Dec 2025",
    current: false,
    description:
      "Edited long-form educational content (40–100 min), ensuring high production quality and consistent learning experience delivery.",
  },
  {
    role: "Graphic Designer",
    company: "CV. Cahaya Duo Bintang",
    period: "Mar 2022 – Jun 2022",
    current: false,
    description:
      "Designed print and digital materials, collaborating with clients to deliver impactful visual communication under tight deadlines.",
  },
  {
    role: "Print Designer",
    company: "PT. Toba Makmur Perkasa",
    period: "Jan 2022 – Mar 2022",
    current: false,
    description:
      "Handled pre-print production checks and ensured design accuracy while maintaining quality control standards.",
  },
];

const Experience = () => {
  return (
    <section
  id="experience"
  className="relative py-20 px-4 sm:px-6 bg-gray-950 overflow-hidden"
>
  {/* Grid Background */}
  <div
    className="absolute inset-0 -z-10 opacity-20"
    style={{
      backgroundImage: `url(${grid})`,
      backgroundRepeat: "repeat",
      backgroundSize: "500px",
    }}
  />

  <div className="max-w-6xl mx-auto relative">

        <h2 className="text-3xl font-bold text-foreground mb-16">
          Professional Experience
        </h2>

        {/* Timeline Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

        <div className="space-y-16">
          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={index}
                className="relative md:grid md:grid-cols-2 md:gap-8"
              >
                {/* Card */}
                <div
                  className={`
                    pl-12
                    md:pl-0
                    ${isLeft
                      ? "md:col-start-1 md:justify-self-end md:pr-10"
                      : "md:col-start-2 md:justify-self-start md:pl-10"}
                  `}
                >
                  <ExperienceCard
                    exp={exp}
                    align={isLeft ? "right" : "left"}
                  />
                </div>

                {/* Timeline Dot */}
                <div
                  className={`
                    absolute top-6
                    left-2 md:left-1/2
                    w-4 h-4 rounded-full border-4
                    ${exp.current
                      ? "bg-primary border-primary/30"
                      : "bg-muted border-border"}
                    md:-translate-x-1/2
                  `}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const ExperienceCard = ({ exp, align }: any) => {
  return (
    <div
      className={`
        bg-card
        rounded-2xl
        p-6
        shadow-sm
        ring-1 ring-border
        transition duration-300
        hover:scale-105
        hover:shadow-md
        w-full
        ${align === "right" ? "md:text-right text-left" : "text-left"}
      `}
    >
      <h3 className="text-xl font-bold mb-2">{exp.role}</h3>

      <p className="text-primary font-semibold mb-1">
        {exp.period}
      </p>

      <p className="text-sm text-muted-foreground mb-3">
        {exp.description}
      </p>

      <p className="text-sm font-semibold">
        {exp.company}
      </p>

      {exp.current && (
        <span className="inline-block mt-3 px-3 py-1 text-xs font-semibold rounded-full bg-primary/15 text-primary">
          Current
        </span>
      )}
    </div>
  );
};

export default Experience;