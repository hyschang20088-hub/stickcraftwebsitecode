const collageItems = [
  { label: "Gallery 1", image: "/gallery-8.jpg" },
  { label: "Gallery 2", image: "/gallery-6.jpg" },
  { label: "Gallery 3", image: "/gallery-3.jpg" },
  { label: "Gallery 4", image: "/gallery-4.jpg" },
  { label: "Gallery 5", image: "/gallery-5.jpg" },
  { label: "Gallery 6", image: "/gallery-2.jpg" },
  { label: "Gallery 7", image: "/gallery-7.jpg" },
  { label: "Gallery 8", image: "/gallery-1.jpg" },
  { label: "Gallery 9", image: "/gallery-9.jpg" },
  { label: "Gallery 10", image: "/gallery-10.jpg" },
];

export default function Outreach() {
  return (
    <section
      id="outreach"
      className="py-16 px-6 border-b border-neutral-100"
      style={{ background: "#FFFBEB" }}
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-bold font-display tracking-widest uppercase text-neutral-400 mb-5">
          Outreach
        </p>
        <h2 className="text-3xl font-display font-bold text-neutral-900 mb-3">
          Stickcraft Gallery
        </h2>

        <div
          className="grid gap-3"
          style={{ gridTemplateColumns: "repeat(2, 1fr)" }}
        >
          {collageItems.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl"
              style={{
                backgroundImage: item.image ? `url(${item.image})` : undefined,
                backgroundColor: item.image ? undefined : "#E5E5E5",
                backgroundSize: "cover",
                backgroundPosition: "center",
                aspectRatio: "4/3",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
