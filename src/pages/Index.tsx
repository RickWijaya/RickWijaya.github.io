import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <TechStack />
        <Projects />
        <Experience />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <footer className="py-8 text-center text-xs text-muted-foreground border-t border-border">
        © 2025 Ricky Wijaya. Built with passion.
      </footer>
    </div>
  );
};

export default Index;
