import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Download, Github, SearchX } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { getProjectBySlug, projects } from "@/data/projects";

const ProjectDetail = () => {
  const { slug } = useParams<{ slug?: string }>();
  const project = slug ? getProjectBySlug(slug) : projects[0];
  const [activeImage, setActiveImage] = useState(project?.screenshots[0] ?? "");
  const relatedProjects = projects.filter((item) => item.slug !== project?.slug);

  useEffect(() => {
    if (!project) return;
    setActiveImage(project.screenshots[0]);
  }, [project]);

  useEffect(() => {
    if (!project || project.screenshots.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveImage((currentImage) => {
        const currentIndex = project.screenshots.findIndex((screenshot) => screenshot === currentImage);
        const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % project.screenshots.length;
        return project.screenshots[nextIndex];
      });
    }, 4500);

    return () => window.clearInterval(interval);
  }, [project]);

  if (!project) {
    return (
      <main className="min-h-screen bg-[linear-gradient(180deg,#07111f_0%,#091a2b_48%,#06111e_100%)] px-4 py-10 text-white sm:px-6">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-center rounded-[32px] border border-white/10 bg-white/5 px-6 py-16 text-center backdrop-blur">
          <div className="mb-6 rounded-full bg-[#4db6ff]/10 p-4 text-[#8cd8ff]">
            <SearchX className="h-8 w-8" />
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8cd8ff]">Project Not Found</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">No showcase matches this slug.</h1>
          <p className="mt-4 max-w-xl text-base leading-8 text-slate-300">
            We looked for <span className="font-semibold text-white">{slug}</span>, but it is not available in the current portfolio data.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#4db6ff] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-95"
            >
              <ArrowLeft className="h-4 w-4" />
              Return home
            </Link>
            <Link
              to="/project"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Open featured project
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const galleryImage = activeImage || project.screenshots[0];

  return (
    <main className="min-h-screen bg-[#07111f] px-4 py-6 text-white sm:px-6 sm:py-8">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(93,173,255,0.22),_transparent_28%),radial-gradient(circle_at_82%_10%,_rgba(47,211,178,0.18),_transparent_18%),linear-gradient(180deg,#07111f_0%,#091a2b_46%,#06111e_100%)]" />
      </div>

      <div className="mx-auto max-w-7xl space-y-8">
        <header className="overflow-hidden rounded-[34px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.28)] backdrop-blur sm:p-8 lg:p-10">
          <div className={`grid gap-8 ${project.demoGif ? "lg:grid-cols-[1.05fr_0.95fr] lg:items-center" : "mx-auto max-w-4xl"}`}>
            <div>
              <Link
                to="/#apps"
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to app library
              </Link>

              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-[26px] bg-white shadow-sm">
                  {project.iconImage ? (
                    <img src={project.iconImage} alt={`${project.title} icon`} className="h-full w-full object-contain p-3" />
                  ) : (
                    <span className="text-2xl font-bold text-slate-950">{project.icon}</span>
                  )}
                </div>

                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-[#8cd8ff]">Project showcase</p>
                  <h1 className="mt-2 text-4xl font-black tracking-tight text-white sm:text-5xl">{project.title}</h1>
                </div>
              </div>

              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{project.description}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#4db6ff] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-95"
                  >
                    <Download className="h-4 w-4" />
                    Open live website
                  </a>
                ) : null}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <Github className="h-4 w-4" />
                    View source
                  </a>
                ) : null}
              </div>

              <div className="mt-8">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#8cd8ff]">Tech stack</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {project.techStack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#4db6ff]/25 bg-[#4db6ff]/10 px-4 py-2 text-sm font-medium text-[#b8e5ff]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {project.demoGif ? (
              <div className="hidden lg:block">
                <div className="overflow-hidden rounded-[32px] border border-white/10 bg-[#081220] p-4">
                  <img
                    src={project.demoGif}
                    alt={`${project.title} animated walkthrough`}
                    className="h-[320px] w-full rounded-[26px] object-contain bg-[#081220] xl:h-[360px]"
                  />
                </div>
              </div>
            ) : null}
          </div>
        </header>

        <section className="space-y-8">
          {project.demoGif ? (
            <article className="rounded-[32px] border border-white/10 bg-white/5 p-5 backdrop-blur sm:p-6 lg:hidden">
              <div className="mb-4">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#8cd8ff]">Walkthrough</p>
                <h2 className="mt-2 text-2xl font-bold text-white">Motion preview</h2>
              </div>
              <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#081220] p-3">
                <img
                  src={project.demoGif}
                  alt={`${project.title} animated walkthrough`}
                  className="h-[260px] w-full rounded-[22px] object-cover object-top sm:h-[360px]"
                />
              </div>
            </article>
          ) : null}

          <article className="rounded-[32px] border border-white/10 bg-white/5 p-5 backdrop-blur sm:p-6">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#8cd8ff]">Preview</p>
                <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">Screenshots</h2>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300">
                {project.screenshots.length} screenshots
              </div>
            </div>

            <div className="min-w-0">
              <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#081220] p-3">
                <img
                  src={galleryImage}
                  alt={`${project.title} screenshot main`}
                  className="h-[260px] w-full rounded-[22px] object-cover object-top sm:h-[360px] lg:h-[420px]"
                />
              </div>

              <div className="mt-4 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {project.screenshots.map((screenshot, index) => {
                  const isActive = screenshot === galleryImage;

                  return (
                    <button
                      key={`${project.slug}-preview-${index}`}
                      type="button"
                      onClick={() => setActiveImage(screenshot)}
                      className={`h-20 w-28 flex-none overflow-hidden rounded-[18px] border transition sm:h-24 sm:w-36 ${
                        isActive
                          ? "border-[#4db6ff] ring-2 ring-[#4db6ff]/40"
                          : "border-white/10 opacity-80 hover:opacity-100"
                      }`}
                      aria-label={`Show screenshot ${index + 1} of ${project.screenshots.length}`}
                    >
                      <img src={screenshot} alt={`${project.title} thumbnail ${index + 1}`} className="h-full w-full object-cover object-top" />
                    </button>
                  );
                })}
              </div>
            </div>
          </article>

          <div className="grid gap-8 lg:grid-cols-2">
            <article className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#8cd8ff]">About the app</p>
              <p className="mt-5 whitespace-pre-line text-sm leading-8 text-slate-300">{project.fullDescription}</p>
            </article>

            <article className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#8cd8ff]">Key features</p>
              <div className="mt-5 space-y-4">
                {project.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 rounded-[22px] border border-white/10 bg-[#081120] p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-[#4db6ff]" />
                    <p className="text-sm leading-7 text-slate-300">{feature}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        {relatedProjects.length ? (
          <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#8cd8ff]">More apps</p>
                <h2 className="mt-3 text-2xl font-bold text-white">You might also like</h2>
              </div>
              <Link
                to="/#apps"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#b8e5ff] transition hover:text-white"
              >
                Back to library
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {relatedProjects.map((item) => (
                <Link
                  key={item.slug}
                  to={`/project/${item.slug}`}
                  className="group overflow-hidden rounded-[28px] border border-white/10 bg-[#081120] p-4 transition hover:-translate-y-1 hover:border-[#4db6ff]/35"
                >
                  <img
                    src={item.screenshots[0]}
                    alt={item.title}
                    className="h-52 w-full rounded-[22px] border border-white/10 object-cover object-top"
                  />
                  <div className="mt-4 flex items-center gap-3">
                    <img src={item.iconImage} alt={`${item.title} icon`} className="h-12 w-12 rounded-2xl bg-white object-contain p-2" />
                    <div>
                      <h3 className="font-semibold text-white">{item.title}</h3>
                      <p className="text-sm text-slate-400">{item.description}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
      <footer className="py-8 text-center text-xs text-muted-foreground border-t border-border">
        © 2026 Ricky Wijaya. Built with passion.
      </footer>
    </main>
  );
};

export default ProjectDetail;
