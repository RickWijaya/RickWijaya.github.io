import { Mail, Linkedin, Phone } from "lucide-react";

const Contact = () => (
  <section id="contact" className="py-20 px-4 sm:px-6">
    <div className="max-w-6xl mx-auto">
      <div className="rounded-2xl bg-gradient-to-br from-card to-secondary p-10 sm:p-14 ring-1 ring-border shadow-sm text-center">
        <h2 className="text-3xl font-bold text-foreground mb-3">Let's Build Something Impactful</h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          I'm always open to new opportunities and collaborations. Feel free to reach out!
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <a
            href="mailto:riki.wijaya2811@gmail.com"
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-card ring-1 ring-border text-sm font-medium text-foreground hover:shadow-md transition-all duration-300"
          >
            <Mail className="w-4 h-4 text-accent" />
            riki.wijaya2811@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/rickywijaya-id"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-card ring-1 ring-border text-sm font-medium text-foreground hover:shadow-md transition-all duration-300"
          >
            <Linkedin className="w-4 h-4 text-accent" />
            LinkedIn
          </a>
          <a
            href="tel:+6289637287300"
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-card ring-1 ring-border text-sm font-medium text-foreground hover:shadow-md transition-all duration-300"
          >
            <Phone className="w-4 h-4 text-accent" />
            089637287300
          </a>
        </div>

        <a
          href="mailto:riki.wijaya2811@gmail.com"
          className="inline-block px-8 py-3 rounded-2xl bg-primary text-primary-foreground font-semibold shadow-sm hover:shadow-md transition-all duration-300 hover:brightness-95"
        >
          Get In Touch
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
