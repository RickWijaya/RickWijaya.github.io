import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Services from "@/components/Services";
import Award from "@/components/Award";

const Index = () => {
  return (
    
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <TechStack />
        <Projects />
        <Experience />
        <Award />
        <Contact />
      </main>
      <footer className="py-8 text-center text-xs text-muted-foreground border-t border-border">
        © 2026 Ricky Wijaya. Built with passion.
      </footer>
    </div>
  );
};

export default Index;
