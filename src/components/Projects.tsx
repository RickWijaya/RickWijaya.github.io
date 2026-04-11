import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { projects } from "@/data/projects";

const Projects = () => (
  <section
    id="projects"
    className="bg-[radial-gradient(circle_at_top,_rgba(134,190,255,0.14),_transparent_24%),linear-gradient(180deg,#08101d_0%,#0b1323_100%)] px-4 py-20 sm:px-6"
  >
    <div className="mx-auto max-w-6xl">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#86beff]">
            Portfolio Projects
          </p>
          <h2 className="text-3xl font-bold text-foreground">Featured Works</h2>
        </div>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="flex w-[350px] flex-shrink-0 flex-col overflow-hidden rounded-[28px] bg-white/95 shadow-sm ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[400px]"
          >
            <div className="relative h-52 overflow-hidden bg-[linear-gradient(135deg,#19499a_0%,#86beff_100%)] p-6">
              <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/15 blur-2xl" />

              <div className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-white/30">
                <img
                  src={project.iconImage}
                  alt={`${project.title} icon`}
                  className="h-full w-full object-contain p-2"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = "/fallback-icon.png";
                  }}
                />
              </div>

              <img
                src={project.screenshots[0]}
                alt={project.title}
                className="h-full w-full rounded-3xl border border-white/25 object-cover shadow-2xl"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="mb-2 text-lg font-bold text-slate-950">
                {project.title}
              </h3>

              <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-slate-600">
                {project.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-[#19499a]/5 px-2.5 py-1 text-xs font-medium text-[#19499a]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                to={`/project/${project.slug}`}
                className="mt-auto inline-flex items-center gap-2 self-start rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-900 ring-1 ring-gray-200 transition-all duration-300 hover:border-[#86beff] hover:bg-[#f8fbff] hover:text-[#19499a]"
              >
                View Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;