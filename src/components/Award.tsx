const awards = [{
    title: "Best Poster(2nd)",
    description: "Information Technology Olympiad 10",
},
{
    title: "Best Movie(1st)",
    description: "Information Technology Olympiad 10",
},
{
    title: "Grand Champion",
    description: "Information Technology Olympiad 10",
},
{
    title: "Best Movie(1st)",
    description: "Information Technology Olympiad 10",
},
{
    title: "Grand Champion",
    description: "Information Technology Olympiad 11",
},
{
    title: "Mandarin Festival(Runner Up)",
    description: "Universitas Negeri Surabaya",
}
]
const Award = () => {
  return (
    <section
      id="awards"
      className="relative w-full py-20 px-6 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-200 overflow-hidden"
    >
      {/* Grid Background */}
      <div
        className="absolute inset-0 -z-10 
          bg-[linear-gradient(to_right,rgba(139,92,246,0.08)_1px,transparent_1px),
              linear-gradient(to_bottom,rgba(139,92,246,0.08)_1px,transparent_1px)]
          bg-[size:50px_50px]
          [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
      />

      <div className="max-w-6xl mx-auto">
        {/* Section Badge */}
        <div className="flex justify-center">
          <div className="flex items-center gap-2 bg-purple-600/20 border border-purple-500 text-purple-400 px-6 py-2 rounded-full text-sm font-semibold tracking-wide">
            AWARDS
          </div>
        </div>

        {/* Section Heading */}
        <div className="text-center mt-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Achievements & Recognition
          </h2>
          <p className="text-gray-400 mt-4">
            A collection of competitions and recognitions that shaped my journey.
          </p>
        </div>

        {/* Awards Grid */}
        <div className="grid gap-6 mt-14 grid-cols-1">
          {awards.map((a, i) => (
            <div
              key={i}
              className="group bg-gray-900/60 backdrop-blur-lg border border-gray-800 rounded-xl p-6 transition-all duration-300 hover:border-purple-500 hover:-translate-y-2 hover:shadow-lg hover:shadow-purple-500/10"
            >
              <h3 className="text-lg font-semibold text-white">
                {a.title}
              </h3>

              <p className="text-gray-400 text-sm mt-2">
                {a.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Award;