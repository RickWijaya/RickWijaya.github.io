import {
  Code2, Database, Cloud, GitBranch, Container, FileCode2, Workflow, BarChart3,
  Palette, Server, Braces, Cpu, Globe
} from "lucide-react";

const techs = [
  { name: "Next.js", icon: Globe },
  { name: "React", icon: Code2 },
  { name: "Tailwind CSS", icon: Palette },
  { name: "Express.js", icon: Server },
  { name: "PostgreSQL", icon: Database },
  { name: "Prisma", icon: Braces },
  { name: "Python", icon: FileCode2 },
  { name: "n8n", icon: Workflow },
  { name: "GitHub", icon: GitBranch },
  { name: "Docker", icon: Container },
  { name: "AWS", icon: Cloud },
  { name: "TypeScript", icon: Cpu },
  { name: "D3.js", icon: BarChart3 },
];

const TechStack = () => (
  <section id="tech-stack" className="py-20 px-4 sm:px-6">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-foreground mb-10">Tech Stack</h2>
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
        {techs.map((t) => (
          <div
            key={t.name}
            className="flex-shrink-0 flex flex-col items-center gap-2 px-6 py-5 rounded-2xl bg-card ring-1 ring-border shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 cursor-default min-w-[100px]"
          >
            <t.icon className="w-7 h-7 text-accent" />
            <span className="text-xs font-semibold text-foreground whitespace-nowrap">{t.name}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TechStack;
