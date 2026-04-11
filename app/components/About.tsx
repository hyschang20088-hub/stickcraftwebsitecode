const facts = [
  { title: "Founded in Cambodia", desc: "Student-led initiative" },
  { title: "100% open-source", desc: "All parts freely available" },
  { title: "Affordable access", desc: "Focused on underserved schools" },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-16 px-6 border-b border-neutral-100 bg-white"
    >
      <div className="max-w-6xl mx-auto">

        {/* Label */}
        <p className="text-xs font-bold font-display tracking-widest uppercase text-neutral-400 mb-5">
          About
        </p>

        {/* CSS Grid layout */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "55fr 45fr",
          gridTemplateAreas: '"text photo" "facts facts"',
          gap: "48px 48px",
        }}>

          {/* Text column */}
          <div style={{ gridArea: "text" }} className="flex flex-col">

            <h2 className="text-3xl font-display font-bold text-neutral-900 mb-6">
              Our story
            </h2>

            <div className="flex flex-col gap-4">
              <p className="text-base text-neutral-500 leading-[1.85]">
                In a world shaped by science and engineering, STEAM education is no longer optional. Yet for most schools in Cambodia, imported kits cost upwards of $40, putting hands-on learning out of reach for the classrooms that need it most.
              </p>
              <p className="text-base text-neutral-500 leading-[1.85]">
                Using bamboo chopsticks and custom 3D-printed joints, StickCraft creates low-cost, modular kits that any teacher can assemble and any school can sustain.
              </p>
              <p className="text-base text-neutral-500 leading-[1.85]">
                Every joint printed, every structure built, is a child discovering that engineering belongs to them too.
              </p>
            </div>

          </div>

          {/* Photo column */}
          <div style={{ gridArea: "photo" }} className="rounded-2xl overflow-hidden" >
            <img
              src="/about-photo.jpg"
              alt="About StickCraft"
              className="w-full h-full"
              style={{ objectFit: "cover", objectPosition: "center 20%", display: "block", maxHeight: "360px" }}
            />
          </div>

          {/* Facts row — spans full width */}
          <div style={{
            gridArea: "facts",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            borderTop: "1px solid #e5e5e5",
            paddingTop: "32px",
          }}>
            {facts.map((fact) => (
              <div key={fact.title}>
                <p className="font-display text-neutral-900 mb-1" style={{ fontSize: "18px", fontWeight: 700 }}>
                  {fact.title}
                </p>
                <p className="text-neutral-400" style={{ fontSize: "14px" }}>{fact.desc}</p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
