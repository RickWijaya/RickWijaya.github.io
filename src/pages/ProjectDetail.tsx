import { Github, Home, SearchX } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import ProjectFeaturesList from "@/components/project-detail/ProjectFeaturesList";
import ProjectGallery from "@/components/project-detail/ProjectGallery";
import ProjectHeader from "@/components/project-detail/ProjectHeader";
import ProjectTechStack from "@/components/project-detail/ProjectTechStack";
import { getProjectBySlug } from "@/data/projects";

const sectionCardClass = "rounded-[28px] border bg-white p-6 shadow-sm ring-1 ring-gray-200";

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <main className="min-h-screen bg-[linear-gradient(180deg,#eef6ff_0%,#f8fbff_45%,#ffffff_100%)] px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-center rounded-[32px] border border-white/70 bg-white/90 px-6 py-16 text-center shadow-sm ring-1 ring-gray-200 backdrop-blur">
          <div className="mb-6 rounded-full bg-[#19499a]/10 p-4 text-[#19499a]">
            <SearchX className="h-8 w-8" />
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19499a]">Project Not Found</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">No case study matches this slug.</h1>
          <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">
            We looked for <span className="font-semibold text-slate-800">{slug}</span>, but it is not available in the
            current portfolio data.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#19499a] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#163f87]"
            >
              <Home className="h-4 w-4" />
              Return home
            </Link>
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 ring-1 ring-gray-200 transition hover:border-[#86beff] hover:text-[#19499a]"
            >
              Browse projects
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#eef6ff_0%,#f8fbff_40%,#ffffff_100%)] px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <ProjectHeader project={project} />

        <div className="grid gap-8 xl:grid-cols-[1.35fr_0.9fr]">
          <div className="space-y-8">
            <ProjectGallery screenshots={project.screenshots} title={project.title} />

            <section className={sectionCardClass}>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#19499a]">Demo</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">Walkthrough highlight</h2>
              <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-[#f8fbff] p-3">
                <img src={project.demoGif} alt={`${project.title} demo walkthrough`} className="mx-auto w-full max-w-4xl" />
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className={sectionCardClass}>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#19499a]">Description</p>
              <p className="mt-5 text-base leading-8 text-slate-600">{project.fullDescription}</p>
            </section>

            <ProjectTechStack techStack={project.techStack} />

            <ProjectFeaturesList features={project.features} />

            {project.githubUrl ? (
              <section className={`${sectionCardClass} bg-[linear-gradient(180deg,#19499a_0%,#143876_100%)] text-white`}>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#bfddff]">Source</p>
                <h2 className="mt-2 text-2xl font-semibold">Explore implementation details</h2>
                <p className="mt-4 text-sm leading-7 text-[#dbeafe]">
                  The repository is available if you want to review architecture, code quality, and shipped product
                  decisions in more detail.
                </p>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#19499a] transition hover:-translate-y-0.5 hover:bg-[#eaf4ff]"
                >
                  <Github className="h-4 w-4" />
                  View repository
                </a>
              </section>
            ) : null}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProjectDetail;
