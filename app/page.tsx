import Image from "next/image";
import { ChatDemo } from "@/components/ChatDemo";
import { CopyEmail } from "@/components/CopyEmail";
import { CountUp } from "@/components/CountUp";
import { LocalTime } from "@/components/LocalTime";
import { MobileBar } from "@/components/MobileBar";
import { Nav } from "@/components/Nav";
import { ReportDemo } from "@/components/ReportDemo";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon, GitHubIcon, LinkedInIcon, SectionHeading, ServiceIcon, Tag } from "@/components/ui";
import { about, experience, marquee, profile, projects, services, skills, stats, type Project } from "@/content/site";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Marquee />
        <Stats />
        <Services />
        <Work />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}

function Hero() {
  return (
    <section className="grid-bg relative overflow-hidden bg-navy text-white">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] size-[640px] rounded-full bg-blue/35 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute bottom-[-200px] left-[-120px] size-[420px] rounded-full bg-orange/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl gap-6 px-5 pt-10 sm:px-8 sm:pt-16 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-4">
        <Reveal className="md:pb-24">
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/85">
            <span className="pulse-dot size-2 rounded-full bg-orange" />
            {profile.availability}
          </p>
          <h1 className="font-display text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.25rem]">
            I build the systems businesses <span className="text-orange">run on.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/70">{profile.intro}</p>

          <dl className="mt-7 space-y-2 border-l-2 border-orange pl-4">
            {profile.facts.map((fact) => (
              <div key={fact.label} className="flex flex-wrap gap-x-3 text-[0.95rem]">
                <dt className="w-20 font-mono text-xs leading-6 tracking-wider text-orange uppercase">{fact.label}</dt>
                <dd className="text-white/90">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3.5 font-bold text-navy transition-colors hover:bg-orange-hover"
            >
              Hire me
              <ArrowIcon className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#work"
              className="rounded-full border border-white/25 px-6 py-3.5 font-semibold text-white transition-colors hover:border-white hover:bg-white/5"
            >
              See my work
            </a>
            {profile.cvUrl && (
              <a href={profile.cvUrl} download className="px-3 py-3.5 font-semibold text-white/70 hover:text-white">
                Download CV
              </a>
            )}
          </div>
        </Reveal>

        <Reveal delay={150} className="relative mx-auto h-[400px] w-full max-w-[440px] sm:h-[520px] md:h-[600px] md:max-w-none">
          {/* Blue arch the portrait stands in front of. */}
          <div aria-hidden className="absolute inset-x-[10%] bottom-0 h-[82%] rounded-t-full bg-blue" />
          <div aria-hidden className="absolute top-[6%] right-[4%] size-24 rounded-full border-[10px] border-orange sm:size-28" />
          <Image
            src="/images/profile-cut.webp"
            alt={`Portrait of ${profile.name}`}
            width={604}
            height={979}
            loading="eager"
            fetchPriority="high"
            className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
          />
          <div className="float absolute bottom-6 -left-1 w-[205px] sm:bottom-12 sm:w-[250px] md:left-0 lg:-left-4">
            <ReportDemo compact />
          </div>
          <p className="absolute top-[30%] -right-1 rounded-xl bg-white px-3 py-2 text-xs font-bold text-navy shadow-xl sm:right-0 sm:text-sm">
            <span className="mr-1 text-orange">●</span> 8 clients · AU & SG
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="overflow-hidden border-y border-blue-hover bg-blue py-4 text-white" aria-label="Technologies I work with">
      <div className="marquee-track flex w-max gap-8 font-display text-lg font-bold whitespace-nowrap sm:text-xl">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-8" aria-hidden={i >= marquee.length}>
            {item}
            <span className="text-orange">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 80} className="border-t-[3px] border-navy pt-4">
            <dt className="font-display text-5xl font-extrabold tracking-tight text-ink sm:text-6xl">
              <CountUp value={stat.value} suffix={stat.suffix} />
              <span className="text-orange">.</span>
            </dt>
            <dd className="mt-2 max-w-[24ch] text-sm leading-relaxed text-muted">{stat.label}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

const serviceStyles = [
  { card: "bg-navy text-white", icon: "bg-orange text-navy", body: "text-white/70", dark: true, icon_name: "erp" },
  { card: "bg-blue text-white", icon: "bg-white text-blue", body: "text-white/80", dark: true, icon_name: "web" },
  { card: "bg-orange text-navy", icon: "bg-navy text-orange", body: "text-navy/75", dark: false, icon_name: "ai" },
] as const;

function Services() {
  return (
    <section id="services" className="bg-subtle py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What I do"
          title={
            <>
              One developer, from the <span className="text-blue">ERP</span> to the <span className="text-orange">browser.</span>
            </>
          }
          intro="Most businesses run on an ERP and a handful of web tools that never quite talk to each other. I work on both sides."
        />
      </div>
      <div className="no-scrollbar mx-auto flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:px-8 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible">
        {services.map((service, i) => {
          const style = serviceStyles[i % serviceStyles.length];
          return (
            <Reveal
              key={service.title}
              delay={i * 100}
              className={`flex min-w-[82%] snap-start flex-col rounded-3xl p-7 sm:min-w-[60%] md:min-w-0 ${style.card}`}
            >
              <div className="mb-10 flex items-center justify-between">
                <span className={`grid size-12 place-items-center rounded-2xl ${style.icon}`}>
                  <ServiceIcon name={style.icon_name} />
                </span>
                <span className="font-mono text-sm opacity-60">0{i + 1}</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold tracking-tight">{service.title}</h3>
              <p className={`mt-3 flex-1 text-[0.975rem] ${style.body}`}>{service.body}</p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {service.tags.map((tag) => (
                  <span key={tag} className="rounded-md bg-black/15 px-2 py-0.5 font-mono text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

const visualBg: Record<Project["visual"], string> = {
  chat: "bg-blue",
  report: "bg-orange",
  screens: "bg-blue-soft",
};

function Work() {
  return (
    <section id="work" className="grid-bg relative bg-navy py-16 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading dark eyebrow="Selected work" title="Things I've built." intro="Product work, client systems and AI." />
        <p className="-mt-4 mb-6 font-mono text-xs text-white/50 md:hidden">Swipe to see more →</p>
      </div>
      <div className="no-scrollbar mx-auto flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:px-8 md:flex-col md:gap-8 md:overflow-visible">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} total={projects.length} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const flip = index % 2 === 1;
  return (
    <Reveal
      as="article"
      className="grid min-w-[88%] snap-start overflow-hidden rounded-3xl bg-white text-ink sm:min-w-[70%] md:min-w-0 md:grid-cols-2"
    >
      <div className={`flex items-center justify-center p-5 sm:p-8 ${visualBg[project.visual]} ${flip ? "md:order-2" : ""}`}>
        <div className="w-full max-w-md">
          {project.visual === "chat" && <ChatDemo />}
          {project.visual === "report" && <ReportDemo />}
          {project.visual === "screens" && project.images && <Laptop src={project.images[0].src} alt={project.images[0].alt} />}
        </div>
      </div>

      <div className={`flex flex-col p-6 sm:p-10 ${flip ? "md:order-1" : ""}`}>
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs tracking-wide text-faint">{project.kind}</p>
          <p className="shrink-0 font-mono text-xs text-faint">
            <span className="text-orange">0{index + 1}</span> / 0{total}
          </p>
        </div>
        <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{project.title}</h3>
        <p className="mt-3 text-muted">{project.summary}</p>
        <ul className="mt-5 hidden space-y-2 sm:block">
          {project.highlights.slice(0, 3).map((point) => (
            <li key={point} className="flex gap-3 text-[0.95rem]">
              <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-orange" />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
        {project.links && (
          <div className="mt-auto flex flex-wrap gap-3 pt-7">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue"
              >
                {link.label}
                <ArrowIcon className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}

function Laptop({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="px-[4%]">
      <div className="overflow-hidden rounded-t-xl border-[7px] border-b-0 border-navy bg-navy shadow-[0_30px_60px_-30px_rgb(10_20_48/0.6)]">
        <Image src={src} alt={alt} width={1600} height={857} className="h-auto w-full" />
      </div>
      <div className="-mx-[7%] h-3 rounded-b-xl bg-gradient-to-b from-[#c9d1e3] to-[#9aa5bd]" />
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <SectionHeading eyebrow="Experience" title="Where I've worked." />
      <div className="grid gap-5 md:grid-cols-2">
        {experience.map((job, i) => (
          <Reveal
            key={`${job.company}-${job.role}`}
            delay={i * 100}
            className="flex flex-col rounded-3xl border-2 border-navy p-6 transition-shadow hover:shadow-[8px_8px_0_0_var(--orange)] sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-orange-soft px-3 py-1 font-mono text-xs font-semibold text-[#c2410c]">{job.period}</span>
              <span className="font-mono text-xs text-faint">{job.location}</span>
            </div>
            <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight">{job.role}</h3>
            <p className="font-semibold text-blue">{job.company}</p>
            <ul className="mt-4 flex-1 space-y-2 text-[0.95rem] text-muted">
              {job.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-navy" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {job.stack.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function About() {
  const [edu] = about.education;
  return (
    <section id="about" className="bg-subtle py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="About" title="A bit more about me." />
        <div className="grid gap-4 md:grid-cols-6">
          <Reveal className="rounded-3xl bg-navy p-7 text-white sm:p-9 md:col-span-4">
            <p className="font-display text-2xl leading-snug font-bold tracking-tight sm:text-[1.7rem]">
              ERP by day, web & AI by night, and the bridge between them.
            </p>
            <div className="mt-5 space-y-4 text-white/70">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100} className="flex flex-col justify-between rounded-3xl bg-orange p-7 text-navy md:col-span-2">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase">Local time</p>
            <div className="mt-6">
              <LocalTime />
              <p className="mt-4 text-sm font-medium text-navy/80">My working hours overlap with clients in Singapore and Australia.</p>
            </div>
          </Reveal>

          <Reveal className="rounded-3xl border border-line bg-white p-7 md:col-span-2">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-faint uppercase">Education</p>
            <p className="mt-6 font-display text-xl font-extrabold tracking-tight">{edu.school}</p>
            <p className="mt-1 text-muted">{edu.detail}</p>
            <p className="mt-3 font-mono text-xs text-blue">{edu.period}</p>
          </Reveal>

          <Reveal delay={80} className="rounded-3xl bg-blue p-7 text-white md:col-span-2">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-white/70 uppercase">Languages</p>
            <ul className="mt-6 space-y-2.5">
              {about.languages.map((lang) => (
                <li key={lang.name} className="flex items-baseline justify-between gap-3 border-b border-white/20 pb-2 last:border-0">
                  <span className="font-semibold">{lang.name}</span>
                  <span className="font-mono text-xs text-white/70">{lang.level}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={160} className="rounded-3xl border border-line bg-white p-7 md:col-span-2">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-faint uppercase">Certifications</p>
            <ul className="mt-6 space-y-2.5 text-sm text-muted">
              {about.certifications.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-orange" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="rounded-3xl border border-line bg-white p-7 sm:p-9 md:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-faint uppercase">Toolkit</p>
            <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((group) => (
                <div key={group.group}>
                  <h3 className="mb-2.5 text-sm font-bold text-ink">{group.group}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const pill =
    "inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10";
  return (
    <section id="contact" className="grid-bg relative overflow-hidden bg-blue text-white">
      <div aria-hidden className="pointer-events-none absolute -right-24 -bottom-24 size-[380px] rounded-full border-[40px] border-orange/90" />
      <Reveal className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="mb-5 flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
          <span className="h-0.5 w-8 bg-orange" />
          Contact
        </p>
        <h2 className="max-w-3xl font-display text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-7xl">
          Have a role or a project? <span className="text-navy">Let&apos;s talk.</span>
        </h2>
        <p className="mt-6 max-w-lg text-lg text-white/80">
          Open to remote positions and freelance work in Epicor, web apps or AI tools. I usually reply within a day.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-block font-display text-2xl font-extrabold break-all underline decoration-orange decoration-4 underline-offset-[10px] transition-colors hover:text-orange sm:text-4xl"
        >
          {profile.email}
        </a>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="rounded-full bg-orange px-6 py-3 text-sm font-bold text-navy transition-colors hover:bg-orange-hover">
            Send an email
          </a>
          <CopyEmail email={profile.email} className={pill} />
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className={pill}>
            <LinkedInIcon /> LinkedIn
          </a>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className={pill}>
            <GitHubIcon /> GitHub
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy text-white/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 pt-8 pb-24 text-sm sm:flex-row sm:justify-between sm:px-8 md:pb-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          {profile.location} · {profile.timezone}
        </p>
      </div>
    </footer>
  );
}
