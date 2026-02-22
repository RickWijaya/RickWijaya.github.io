const experiences = [
  {
    role: "Full-Stack Web Developer",
    company: "SmartPath",
    period: "Dec 2025 – Present",
    current: true,
    description: [
      "Built responsive web apps using Next.js and Tailwind CSS, translating Figma designs into clean interfaces.",
      "Developed backend APIs with Express.js and TypeScript for scalable application logic.",
      "Designed databases using PostgreSQL and Prisma ORM for robust end-to-end features.",
      "Managed deployments using GitHub and Docker with modern collaboration practices.",
    ],
  },
  {
    role: "Video Editor",
    company: "SmartPath",
    period: "Sep 2025 – Dec 2025",
    current: false,
    description: [
      "Edited long-form educational videos (40–100 min) for learning content delivery.",
      "Performed quality control ensuring videos met content and technical standards.",
    ],
  },
  {
    role: "Graphic Designer",
    company: "CV. Cahaya Duo Bintang",
    period: "Mar 2022 – Jun 2022",
    current: false,
    description: [
      "Designed print and digital materials improving client marketing consistency.",
      "Collaborated directly with clients to deliver within tight deadlines.",
    ],
  },
  {
    role: "Print Designer",
    company: "PT. Toba Makmur Perkasa",
    period: "Jan 2022 – Mar 2022",
    current: false,
    description: [
      "Conducted pre-print checks to ensure accuracy and reduce production errors.",
      "Coordinated with teams to maintain quality standards.",
    ],
  },
];

const Experience = () => (
  <section id="experience" className="py-20 px-4 sm:px-6">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-foreground mb-10">Professional Experience</h2>
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-0.5 bg-border" />

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <div key={i} className="relative pl-12 sm:pl-16">
              {/* Dot */}
              <div
                className={`absolute left-2.5 sm:left-4.5 top-2 w-3 h-3 rounded-full ring-2 ring-card ${
                  exp.current ? "bg-primary" : "bg-border"
                }`}
              />

              <div
                className={`rounded-2xl p-6 ring-1 ring-border shadow-sm transition-all duration-300 hover:shadow-md ${
                  exp.current ? "bg-card" : "bg-card/60"
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="text-base font-bold text-foreground">{exp.role}</h3>
                  {exp.current && (
                    <span className="px-2 py-0.5 rounded-2xl bg-primary/15 text-xs font-semibold text-accent">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium text-accent mb-1">{exp.company}</p>
                <p className="text-xs text-muted-foreground mb-3">{exp.period}</p>
                <ul className="space-y-1">
                  {exp.description.map((d, j) => (
                    <li key={j} className="text-sm text-muted-foreground leading-relaxed">
                      • {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
