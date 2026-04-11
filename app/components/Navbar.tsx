import Image from "next/image";

const navLinks = [
  { label: "Outreach", href: "#outreach" },
  { label: "Partners", href: "#partners" },
  { label: "3D Files", href: "#files" },
  { label: "Impact", href: "#impact" },
  { label: "About", href: "#about" },
];

function ColorLogo({ stacked = false }: { stacked?: boolean }) {
  if (stacked) {
    return (
      <div className="flex flex-col leading-none">
        <span className="text-[22px] font-bold tracking-tight font-display">
          <span style={{ color: "#F5C800" }}>S</span>
          <span style={{ color: "#E63B2E" }}>t</span>
          <span style={{ color: "#2EAA3F" }}>i</span>
          <span style={{ color: "#3A6FD8" }}>c</span>
          <span style={{ color: "#F07020" }}>k</span>
        </span>
        <span className="text-[22px] font-bold tracking-tight font-display">
          <span style={{ color: "#F07020" }}>C</span>
          <span style={{ color: "#E63B2E" }}>r</span>
          <span style={{ color: "#3A6FD8" }}>a</span>
          <span style={{ color: "#2EAA3F" }}>f</span>
          <span style={{ color: "#25B9C8" }}>t</span>
        </span>
      </div>
    );
  }
  return (
    <span className="text-base font-bold font-display">
      <span style={{ color: "#F5C800" }}>S</span>
      <span style={{ color: "#E63B2E" }}>t</span>
      <span style={{ color: "#2EAA3F" }}>i</span>
      <span style={{ color: "#3A6FD8" }}>c</span>
      <span style={{ color: "#F07020" }}>k</span>
      <span style={{ color: "#F07020" }}>C</span>
      <span style={{ color: "#E63B2E" }}>r</span>
      <span style={{ color: "#3A6FD8" }}>a</span>
      <span style={{ color: "#2EAA3F" }}>f</span>
      <span style={{ color: "#25B9C8" }}>t</span>
    </span>
  );
}

export { ColorLogo };

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b-2" style={{ borderColor: "#F5C800" }}>
      <div className="max-w-6xl mx-auto px-8 flex items-center justify-between h-16">
        <a href="#">
          <Image src="/logo.jpg" alt="StickCraft" height={48} width={54} className="object-contain" />
        </a>
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold font-display text-neutral-500 hover:text-neutral-900 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="text-sm font-bold font-display px-5 py-2.5 rounded-full transition-opacity hover:opacity-85"
          style={{ background: "#F5C800", color: "#5a4000" }}
        >
          Get involved
        </a>
      </div>
    </header>
  );
}
