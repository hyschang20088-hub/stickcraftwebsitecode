const partners = [
  {
    name: "HIS",
    type: "Research partner",
    logo: "/logos/his.jpg",
  },
  {
    name: "Bethel School",
    type: "Academic partner",
    logo: "/logos/bethel.png",
  },
  {
    name: "Glolink",
    type: "Youth advisory",
    logo: "/logos/glolink.avif",
  },
  {
    name: "Grace School",
    type: "Become a partner",
    logo: "/logos/grace.png",
  },
];

export default function Partners() {
  return (
    <section
      id="partners"
      className="py-16 px-6 bg-white border-b border-neutral-100"
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-bold font-display tracking-widest uppercase text-neutral-400 mb-5">
          Partners
        </p>
        <h2 className="text-3xl font-display font-bold text-neutral-900 mb-3">
          Our Collaborators
        </h2>
        <p className="text-base text-neutral-500 mb-8">
          Organizations that share our belief that every child deserves quality
          STEAM education.
        </p>

        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}
        >
          {partners.map((p) => (
            <div
              key={p.name}
              className="bg-neutral-50 rounded-2xl p-6 flex flex-col items-center gap-3 border border-neutral-100"
            >
              <div className="w-48 h-48 rounded-2xl overflow-hidden flex items-center justify-center bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.logo}
                  alt={p.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-base font-bold font-display text-neutral-900 text-center">
                {p.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
