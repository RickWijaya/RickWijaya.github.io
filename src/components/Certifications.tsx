import { Award } from "lucide-react";

const certs = [
  { title: "Introduction to Machine Learning: Art of the Possible", issuer: "AWS" },
  { title: "Foundations of Prompt Engineering", issuer: "AWS" },
  { title: "AWS SimuLearn: Customer Sentiment", issuer: "AWS" },
  { title: "AWS SimuLearn: Text-to-Speech", issuer: "AWS" },
  { title: "Responsive Web Design", issuer: "freeCodeCamp" },
];

const Certifications = () => (
  <section id="certifications" className="py-20 px-4 sm:px-6">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-foreground mb-10">Certifications</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {certs.map((c) => (
          <div
            key={c.title}
            className="flex items-start gap-4 p-5 rounded-2xl bg-card ring-1 ring-border shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-secondary flex items-center justify-center">
              <Award className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground leading-snug">{c.title}</h3>
              <p className="text-xs text-muted-foreground mt-1">{c.issuer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Certifications;
