import smartpath from "@/assets/logo-smartpath.svg"
import kathy from "@/assets/kathy-text.png"
const projects = [
  {
    title: "Smartpath.id",
    description: "A comprehensive career development and e-learning platform empowering Indonesian students and professionals to advance their education and careers.",
    techs: ["Next.js", "express.js", "Prisma", "PostgreSQL"],
    preview: smartpath,
    view:"https://smartpath.id/",
    backcolor:"#f7c948"
  },
  {
    title: "Kathy AI",
    description: "An AI Powered RAG Chatbot designed for easy setup for all big stores",
    techs:  ["Next.js", "FastAPI", "PostgreSQL"],
    preview: kathy,
    view:"https://github.com/RickWijaya/KathyAI",
    backcolor:"#262626"
  }
  
];

const Projects = () => (
  <section id="projects" className="py-20 px-4 sm:px-6 bg-gray-950">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-foreground mb-10">Featured Works</h2>
      <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">
        {projects.map((p) => (
          <div
            key={p.title}
            className="flex-shrink-0 w-[350px] sm:w-[400px] rounded-2xl bg-card ring-1 ring-border shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            <div className={`h-48 flex items-center justify-center`} style={{backgroundColor: p.backcolor}}>
              <img
                src={p.preview}
                alt={p.title}
              />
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
              <a href={p.view} target="_blank" className="px-4 py-2 rounded-2xl ring-1 ring-border text-sm font-semibold text-foreground hover:bg-secondary transition-all duration-300">
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
