import { CgIfDesign } from "react-icons/cg";
import { MdOutlineDeveloperMode } from "react-icons/md";
import { TbAutomation } from "react-icons/tb";

const services = [
  {
    title: "UI/UX Design",
    description:
      "Transform your digital presence with intuitive interfaces designed for optimal user engagement. My process includes user research, wireframing, prototyping, and usability testing to ensure seamless experiences.",
    icon: CgIfDesign,
  },
  {
    title: "Full Stack Development",
    description:
      "Bring designs to life with clean, efficient code. I build responsive, accessible websites and applications using modern frameworks and best practices to ensure fast loading and cross-browser compatibility.",
        icon: MdOutlineDeveloperMode,
    },
  {
    title: "AI Automation",
    description:
      "Using n8n to automate workflows and integrate AI capabilities into your applications. I help streamline processes, enhance productivity, and leverage AI to drive innovation in your projects.",
    icon: TbAutomation,
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="w-full bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-200 px-6 py-20"
    >
      {/* Section Badge */}
      <div className="flex justify-center">
        <div className="flex items-center gap-2 bg-purple-600/20 border border-purple-500 text-purple-400 px-6 py-2 rounded-full text-sm font-semibold tracking-wide">
          Services
        </div>
      </div>

      {/* Section Heading */}
      <div className="text-center max-w-2xl mx-auto mt-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          What I Offer
        </h2>
        <p className="mt-4 text-gray-400">
          Comprehensive digital solutions tailored to your business needs —
          from concept to deployment.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid gap-8 mt-14 md:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="group border border-gray-800 bg-gray-900/60 backdrop-blur-lg rounded-xl p-8 transition-all duration-300 hover:border-purple-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-500/10"
          >
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="bg-purple-600/10 p-4 rounded-lg group-hover:bg-purple-600/20 transition">
                  <service.icon className="text-purple-500 w-12 h-12" />
              </div>
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold text-white text-center">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-gray-400 mt-4 text-center leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;