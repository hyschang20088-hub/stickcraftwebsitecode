const stats = [
  { value: "5", label: "schools reached", color: "#2EAA3F", bg: "#E8F5E9", border: "#2EAA3F" },
  { value: "200+", label: "kids reached", color: "#F07020", bg: "#FFF0E8", border: "#F07020" },
  { value: "4", label: "our partners", color: "#3A6FD8", bg: "#E3F2FD", border: "#3A6FD8" },
  { value: "100+", label: "kits donated", color: "#E63B2E", bg: "#FCE4EC", border: "#E63B2E" },
];

export default function Impact() {
  return (
    <section id="impact" className="py-16 px-6 bg-white border-b border-neutral-100">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-bold font-display tracking-widest uppercase text-neutral-400 text-center mb-8">
          Our impact
        </p>

        <div
          className="grid gap-4 mx-auto"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            maxWidth: 760,
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl p-8 text-center border-2"
              style={{ background: stat.bg, borderColor: stat.border + "33" }}
            >
              <div
                className="text-5xl font-display font-bold mb-2"
                style={{ color: stat.color }}
              >
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-neutral-500 leading-snug">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
