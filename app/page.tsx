import Image from "next/image";
import { CopyEmail } from "@/components/CopyEmail";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon, GitHubIcon, LinkedInIcon, Section, Tag } from "@/components/ui";
import { about, experience, profile, projects, services, skills, stats, type Project } from "@/content/site";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Stats />
        <Services />
        <Work />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 h-[480px] bg-[radial-gradient(60%_60%_at_70%_30%,var(--accent-soft),transparent)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-20 sm:px-8 sm:pt-20 md:grid-cols-[1.35fr_1fr] md:gap-16 md:pb-28">
        <Reveal>
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-muted">
            <span className="pulse-dot size-2 rounded-full bg-[#22a06b]" />
            {profile.availability}
          </p>
          <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            I build the systems <em className="text-accent">businesses run on.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-accent px-6 py-3 font-medium text-accent-ink transition-colors hover:bg-accent-hover"
            >
              Get in touch
            </a>
            <a
              href="#work"
              className="rounded-full border border-line bg-surface px-6 py-3 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              See my work
            </a>
            {profile.cvUrl && (
              <a href={profile.cvUrl} className="px-3 py-3 font-medium text-muted hover:text-accent" download>
                Download CV
              </a>
            )}
          </div>
          <p className="mt-10 font-mono text-xs tracking-wide text-faint">
            {profile.role} · {profile.location} · {profile.timezone}
          </p>
        </Reveal>

        <Reveal delay={150} className="mx-auto w-full max-w-sm md:max-w-none">
          <div className="relative mr-3 mb-3 sm:mr-4 sm:mb-4">
            <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[28px] border border-accent/30 bg-accent-soft sm:translate-x-4 sm:translate-y-4" />
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={720}
              height={900}
              loading="eager"
              fetchPriority="high"
              className="relative rounded-[28px] border border-line object-cover shadow-[0_24px_60px_-30px_rgb(14_23_38/0.35)]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="border-y border-line bg-surface">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-12 sm:px-8 md:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 80}>
            <dt className="font-serif text-5xl text-ink">{stat.value}</dt>
            <dd className="mt-2 max-w-[22ch] text-sm leading-relaxed text-muted">{stat.label}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

function Services() {
  return (
    <Section
      id="services"
      eyebrow="What I do"
      title="One developer, from the ERP to the browser."
      intro="Most businesses run on an ERP and a handful of web tools that never quite talk to each other. I work on both sides."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.title} delay={i * 100} className="flex flex-col rounded-2xl border border-line bg-surface p-7">
            <span className="mb-5 font-mono text-xs text-faint">0{i + 1}</span>
            <h3 className="text-xl font-semibold tracking-tight text-ink">{service.title}</h3>
            <p className="mt-3 flex-1 text-[0.975rem] text-muted">{service.body}</p>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {service.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Work() {
  return (
    <div className="bg-subtle">
      <Section id="work" eyebrow="Selected work" title="Things I've built." intro="A mix of product work, client systems and AI.">
        <div className="space-y-8 sm:space-y-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} flip={i % 2 === 1} />
          ))}
        </div>
      </Section>
    </div>
  );
}

function ProjectCard({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <Reveal
      as="article"
      className="grid overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-2"
    >
      <div className={`flex flex-col p-7 sm:p-10 ${flip ? "lg:order-2" : ""}`}>
        <p className="font-mono text-xs tracking-wide text-faint">
          {project.kind} · {project.period}
        </p>
        <h3 className="mt-3 font-serif text-4xl tracking-tight text-ink">{project.title}</h3>
        <p className="mt-4 text-muted">{project.summary}</p>
        <ul className="mt-6 space-y-2.5">
          {project.highlights.map((point) => (
            <li key={point} className="flex gap-3 text-[0.95rem] text-ink/85">
              <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
        {project.links && (
          <div className="mt-8 flex flex-wrap gap-5">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-medium text-accent hover:text-accent-hover"
              >
                {link.label}
                <ArrowIcon className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        )}
      </div>

      <div className={`flex flex-col justify-center gap-3 bg-accent-soft p-5 sm:p-8 ${flip ? "lg:order-1" : ""}`}>
        {project.images ? <Screens images={project.images} /> : project.pipeline && <Pipeline steps={project.pipeline} />}
      </div>
    </Reveal>
  );
}

function Screens({ images }: { images: NonNullable<Project["images"]> }) {
  const [cover, ...rest] = images;
  const frame = "overflow-hidden rounded-xl border border-line bg-surface shadow-[0_18px_40px_-24px_rgb(14_23_38/0.4)]";
  return (
    <>
      <div className={frame}>
        <Image src={cover.src} alt={cover.alt} width={1600} height={857} className="h-auto w-full" />
      </div>
      {rest.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {rest.map((img) => (
            <div key={img.src} className={frame}>
              <Image src={img.src} alt={img.alt} width={1600} height={857} className="h-auto w-full" />
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function Pipeline({ steps }: { steps: string[] }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
      <p className="mb-6 font-mono text-xs tracking-wide text-faint">How a report gets built</p>
      <ol className="space-y-3">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-4">
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-accent/40 bg-accent-soft font-mono text-xs text-accent">
              {i + 1}
            </span>
            <span className="flex-1 rounded-lg border border-line bg-subtle px-4 py-2.5 font-mono text-sm text-ink">{step}</span>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-muted">
        Screenshots are withheld to protect client data. Happy to walk through examples on a call.
      </p>
    </div>
  );
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked.">
      <ol className="relative border-l border-line">
        {experience.map((job) => (
          <Reveal as="li" key={`${job.company}-${job.role}`} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
            <span aria-hidden className="absolute top-2 -left-[5px] size-[9px] rounded-full border-2 border-accent bg-bg" />
            <div className="grid gap-2 md:grid-cols-[220px_1fr] md:gap-10">
              <div>
                <p className="font-mono text-xs tracking-wide text-faint">{job.period}</p>
                <p className="mt-1 text-sm text-muted">{job.location}</p>
              </div>
              <div className="max-w-2xl">
                <h3 className="text-lg font-semibold text-ink">
                  {job.role} <span className="font-normal text-muted">· {job.company}</span>
                </h3>
                <ul className="mt-3 space-y-2 text-[0.975rem] text-muted">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {job.stack.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

function Skills() {
  return (
    <div className="border-y border-line bg-surface">
      <Section id="skills" eyebrow="Toolkit" title="What I work with.">
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.group} delay={(i % 3) * 80}>
              <h3 className="mb-3 text-sm font-semibold text-ink">{group.group}</h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  );
}

function About() {
  return (
    <Section id="about" eyebrow="About" title="A bit more about me.">
      <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
        <Reveal className="max-w-[62ch] space-y-5 text-lg text-muted">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={120} className="space-y-10">
          <div>
            <h3 className="mb-4 font-mono text-xs tracking-[0.18em] text-faint uppercase">Education</h3>
            <ul className="space-y-4">
              {about.education.map((edu) => (
                <li key={edu.school}>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-semibold text-ink">{edu.school}</p>
                    <p className="shrink-0 font-mono text-xs text-faint">{edu.period}</p>
                  </div>
                  <p className="text-sm text-muted">{edu.detail}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-mono text-xs tracking-[0.18em] text-faint uppercase">Awards & certifications</h3>
            <ul className="space-y-2.5 text-sm text-muted">
              {about.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-5 pb-20 sm:px-8 sm:pb-28">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-line bg-surface px-6 py-16 text-center sm:px-12 sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_50%_0%,var(--accent-soft),transparent)]"
        />
        <div className="relative">
          <p className="mb-4 font-mono text-xs tracking-[0.18em] text-accent uppercase">Contact</p>
          <h2 className="mx-auto max-w-2xl font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Have a role or a project in mind?
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-muted">
            I&apos;m open to remote positions and freelance work: Epicor, web apps, or AI tools. I usually reply within a day.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-block font-serif text-2xl break-all text-accent underline decoration-accent/30 underline-offset-8 transition-colors hover:decoration-accent sm:text-4xl"
          >
            {profile.email}
          </a>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <CopyEmail email={profile.email} />
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <LinkedInIcon /> LinkedIn
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <GitHubIcon /> GitHub
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-faint sm:flex-row sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>
          {profile.location} · {profile.timezone}
        </p>
      </div>
    </footer>
  );
}
