import { Badge } from "@/components/ui/badge";

type ProjectTechStackProps = {
  techStack: string[];
};

const ProjectTechStack = ({ techStack }: ProjectTechStackProps) => {
  return (
    <section className="rounded-[28px] border bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#19499a]">Tech Stack</p>
      <div className="mt-5 flex flex-wrap gap-3">
        {techStack.map((item) => (
          <Badge
            key={item}
            className="rounded-full border border-[#19499a]/10 bg-[#19499a]/5 px-4 py-2 text-sm font-medium text-[#19499a] hover:bg-[#86beff]/20"
            variant="outline"
          >
            {item}
          </Badge>
        ))}
      </div>
    </section>
  );
};

export default ProjectTechStack;
