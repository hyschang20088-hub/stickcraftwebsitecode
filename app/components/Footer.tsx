import { ColorLogo } from "./Navbar";

export default function Footer() {
  return (
    <footer className="px-8 py-8 bg-neutral-50 border-t-2" style={{ borderColor: "#F5C800" }}>
      <div className="max-w-6xl mx-auto flex justify-between items-center flex-wrap gap-3">
        <ColorLogo stacked={false} />
        <span className="text-sm text-neutral-400">
          Open-source STEAM kits for every child &middot; Cambodia
        </span>
        <span className="text-sm text-neutral-400">&copy; 2025 StickCraft</span>
      </div>
    </footer>
  );
}
