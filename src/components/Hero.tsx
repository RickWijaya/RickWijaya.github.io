import profileImg from "@/assets/profile.png";

const badges = [
  { label: "Next.js", top: "10%", left: "-5%", delay: "0s" },
  { label: "AI Builder", top: "25%", right: "-8%", delay: "0.5s" },
  { label: "Full-Stack", bottom: "20%", left: "-3%", delay: "1s" },
  { label: "TypeScript", bottom: "8%", right: "-5%", delay: "1.5s" },
];

const Hero = () => {
  return (
    <section className="pt-28 pb-20 px-4 sm:px-6 overflow-hidden h-screen my-auto flex items-center relative bg-gray-950">
      {/* Decorative shapes */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/10 blur-3xl -z-10" />
      <div className="absolute top-40 right-10 w-48 h-48 rounded-full bg-secondary/60 blur-2xl -z-10" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div className="animate-fade-up">
          <div className="flex items-center gap-2 bg-purple-600/20 border border-purple-500 text-purple-400 px-3 py-2 rounded-full text-sm font-semibold tracking-wide w-fit">
          👋 Hello, I'm
        </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground leading-tight mb-3">
            Ricky Wijaya
          </h1>
          <p className="text-lg font-semibold text-accent mb-4">
            Full-Stack Web Developer & AI Engineer
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
            I build scalable web and AI solutions that turn ideas into usable products. Specialized in end-to-end development, automation, and graphic design.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-semibold shadow-sm hover:shadow-md transition-all duration-300 hover:brightness-95"
            >
              View Works
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-2xl ring-1 ring-border text-foreground font-semibold hover:bg-secondary transition-all duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right */}
        <div className="relative flex justify-center animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-2xl bg-secondary shadow-lg overflow-hidden">
            <img
              src={profileImg}
              alt="Ricky Wijaya"
              className="w-full h-full object-cover scale-150"
            />
          </div>

          {/* Floating badges */}
          {badges.map((b) => (
            <span
              key={b.label}
              className="absolute px-3 py-1.5 rounded-2xl bg-card ring-1 ring-border text-xs font-semibold text-foreground shadow-sm animate-float"
              style={{
                top: b.top,
                left: b.left,
                right: b.right,
                bottom: b.bottom,
                animationDelay: b.delay,
              }}
            >
              {b.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
