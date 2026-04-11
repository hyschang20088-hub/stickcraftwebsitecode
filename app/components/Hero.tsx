const dots = [
  "#F5C800",
  "#E63B2E",
  "#2EAA3F",
  "#3A6FD8",
  "#F07020",
  "#25B9C8",
];

export default function Hero() {
  return (
    <section
      className="py-24 px-6 border-b-2 text-center"
      style={{ background: "#FFFBEB", borderColor: "#F5C800" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Badge */}
        <span
          className="inline-block text-xs font-bold font-display px-5 py-2 rounded-full mb-6 tracking-widest uppercase"
          style={{ background: "#FFF3CC", color: "#7A5500" }}
        >
          STEAM education for every child
        </span>

        {/* Headline */}
        <h1 className="text-5xl md:text-6xl font-display font-bold leading-[1.15] text-neutral-900 mb-5">
          Building curious<br />minds, one kit<br />at a time
        </h1>

        {/* Description */}
        <p className="text-lg text-neutral-500 leading-relaxed max-w-[540px] mx-auto mb-10">
          StickCraft delivers hands-on STEAM learning kits to underserved
          communities — with open-source 3D printed parts anyone can make.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 justify-center flex-wrap mb-12">
          <a
            href="#impact"
            className="text-sm font-bold font-display px-8 py-3.5 rounded-full transition-opacity hover:opacity-85"
            style={{ background: "#F5C800", color: "#5a4000" }}
          >
            Explore our kits
          </a>
          <a
            href="#files"
            className="text-sm font-bold font-display px-8 py-3.5 rounded-full border-2 border-neutral-300 text-neutral-700 hover:border-neutral-500 transition-colors"
          >
            Download 3D files
          </a>
        </div>

        {/* Decorative dots */}
        <div className="flex justify-center gap-3">
          {dots.map((color) => (
            <div
              key={color}
              className="w-4 h-4 rounded-full"
              style={{ background: color }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
