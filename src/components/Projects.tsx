const projects = [
  {
    title: "AI Dashboard Platform",
    description: "An interactive analytics dashboard with AI-powered insights and real-time data visualization using D3.js.",
    techs: ["Next.js", "D3.js", "Python", "PostgreSQL"],
  },
  {
    title: "E-Commerce Storefront",
    description: "A modern, responsive e-commerce platform with dynamic product filtering and secure payment integration.",
    techs: ["React", "Express.js", "Prisma", "Tailwind CSS"],
  },
  {
    title: "Workflow Automation Tool",
    description: "Automated business workflows connecting multiple APIs using n8n, Docker, and cloud infrastructure.",
    techs: ["n8n", "Docker", "AWS", "TypeScript"],
  },
];

const Projects = () => (
  <section id="projects" className="py-20 px-4 sm:px-6">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-foreground mb-10">Featured Projects</h2>
      <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">
        {projects.map((p) => (
          <div
            key={p.title}
            className="flex-shrink-0 w-[350px] sm:w-[400px] rounded-2xl bg-card ring-1 ring-border shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            <div className="h-48 bg-secondary/60 flex items-center justify-center">
              <span className="text-muted-foreground text-sm">Project Preview</span>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold text-foreground mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                {p.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.techs.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-2xl bg-secondary text-xs font-medium text-secondary-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <button className="px-4 py-2 rounded-2xl ring-1 ring-border text-sm font-semibold text-foreground hover:bg-secondary transition-all duration-300">
                View Project
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
