type ProjectFeaturesListProps = {
  features: string[];
};

const ProjectFeaturesList = ({ features }: ProjectFeaturesListProps) => {
  return (
    <section className="rounded-[28px] border bg-white p-5 shadow-sm ring-1 ring-gray-200 md:p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#19499a]">
        Key Features
      </p>

      <ol className="mt-6 space-y-3">
        {features.map((feature, index) => (
          <li key={feature} className="flex items-start gap-3">
            <span className="text-sm font-semibold text-[#19499a]">
              {index + 1}.
            </span>
            <p className="text-sm leading-7 text-slate-600">
              {feature}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default ProjectFeaturesList;