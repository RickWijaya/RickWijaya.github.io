import { GraduationCap } from "lucide-react";
import smkdl from "@/assets/smkdl.png";
import pu from "@/assets/President_University.png";
const schools = [
  {
    name: "President University",
    degree: "Bachelor of Science – Information Technology",
    period: "Aug 2024 – Sep 2027",
    logo: pu
  },
  {
    name: "SMK Dharma Loka",
    degree: "Digital Communication & Multimedia",
    period: "Jul 2021 – Apr 2024",
    logo: smkdl
  },
];

const Education = () => (
  <section id="education" className="py-20 px-4 sm:px-6">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-foreground mb-10">Education</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {schools.map((s) => (
          <div
            key={s.name}
            className="flex items-start gap-4 p-6 rounded-2xl bg-card ring-1 ring-border shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-secondary flex items-center justify-center">
              <img src={s.logo} alt={s.name} className="w-8" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">{s.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{s.degree}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.period}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
