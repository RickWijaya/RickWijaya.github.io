import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";

type ProjectHeaderProps = {
  project: Project;
};

const actionClasses =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300";

const ProjectHeader = ({ project }: ProjectHeaderProps) => {
  return (
    <header className="relative overflow-hidden rounded-[32px] border border-white/60 bg-white/85 p-6 shadow-sm ring-1 ring-gray-200 backdrop-blur md:p-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(134,190,255,0.22),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(25,73,154,0.16),_transparent_34%)]" />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <Link
            to="/#projects"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#19499a]/15 bg-[#19499a]/5 px-4 py-2 text-sm font-medium text-[#19499a] transition hover:border-[#19499a]/30 hover:bg-[#19499a]/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>

          <div className="mb-6 flex h-20 w-20 items-center justify-center overflow-hidden rounded-[28px] bg-white shadow-sm ring-1 ring-gray-200">
            {project.iconImage ? (
              <img src={project.iconImage} alt={`${project.title} icon`} className="h-full w-full object-contain p-3" />
            ) : (
              <span className="text-2xl font-bold tracking-[0.24em] text-[#19499a]">{project.icon}</span>
            )}
          </div>
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className={`${actionClasses} bg-[#19499a] text-white shadow-sm shadow-[#19499a]/25 hover:-translate-y-0.5 hover:bg-[#163f87]`}
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          ) : null}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={`${actionClasses} border border-slate-200 bg-white text-slate-800 ring-1 ring-gray-200 hover:-translate-y-0.5 hover:border-[#86beff] hover:text-[#19499a]`}
            >
              <Github className="h-4 w-4" />
              GitHub Repo
            </a>
          ) : null}
        </div>
      </div>
    </header>
  );
};

export default ProjectHeader;
