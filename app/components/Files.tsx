const files = [
  {
    name: "Joint STL Files",
    meta: "STL · Board, Corner, Hook, Middle, Red G joints",
    href: null,
    children: [
      { name: "Board.stl", href: "/downloads/Board.stl" },
      { name: "CornerJoint.stl", href: "/downloads/CornerJoint.stl" },
      { name: "HookJoint.stl", href: "/downloads/HookJoint.stl" },
      { name: "MiddleJoint.stl", href: "/downloads/MiddleJoint.stl" },
      { name: "Red G.stl", href: "/downloads/Red G.stl" },
    ],
    iconFill: "#B5D4F4",
    iconAccent: "#3A6FD8",
  },
  {
    name: "Catapult Kit Manual",
    meta: "PDF · Assembly & build guide",
    href: "/downloads/Catapult Kit Manual.pdf",
    children: null,
    iconFill: "#F4C5B5",
    iconAccent: "#D83A3A",
  },
  {
    name: "ESP32 Car Kit Manual",
    meta: "PDF · Assembly & build guide",
    href: "/downloads/StickCraft Car Kit Manual.pdf",
    children: null,
    iconFill: "#C0DD97",
    iconAccent: "#2EAA3F",
  },
];

function FileIcon({ fill, accent }: { fill: string; accent: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
      <rect x="2" y="1" width="9" height="12" rx="1.5" fill={fill} />
      <path d="M8 1l4 4h-4V1z" fill={accent} />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" fill="#B5D4F4" />
      <text x="8" y="12" textAnchor="middle" fontSize="10" fill="#0C447C">
        G
      </text>
    </svg>
  );
}

export default function Files() {
  return (
    <section
      id="files"
      className="py-16 px-6 border-b border-neutral-100"
      style={{ background: "#EEF6FF" }}
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-bold font-display tracking-widest uppercase text-neutral-400 mb-5">
          Open source
        </p>
        <h2 className="text-3xl font-display font-bold text-neutral-900 mb-3">
          Download 3D files
        </h2>
        <p className="text-base text-neutral-500 mb-8">
          All parts are open-source and printable. Fork the repo, remix, and
          share.
        </p>

        <div className="flex flex-col gap-3 max-w-[580px]">
          {files.map((file) => (
            <div key={file.name}>
              <div className="bg-white border border-neutral-100 rounded-2xl px-5 py-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#E6F1FB] flex items-center justify-center shrink-0">
                  <FileIcon fill={file.iconFill} accent={file.iconAccent} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold font-display text-neutral-900">
                    {file.name}
                  </div>
                  <div className="text-xs text-neutral-400">{file.meta}</div>
                </div>
                {file.href && (
                  <a
                    href={file.href}
                    download
                    className="text-xs font-bold font-display shrink-0 px-4 py-1.5 rounded-full"
                    style={{ background: "#E3F2FD", color: "#3A6FD8" }}
                  >
                    Download
                  </a>
                )}
              </div>
              {/* STL sub-files */}
              {file.children && (
                <div className="ml-6 mt-2 flex flex-col gap-2">
                  {file.children.map((child) => (
                    <div
                      key={child.name}
                      className="bg-white border border-neutral-100 rounded-xl px-5 py-3 flex items-center gap-4"
                    >
                      <div className="flex-1 text-sm text-neutral-700 font-display">
                        {child.name}
                      </div>
                      <a
                        href={child.href}
                        download
                        className="text-xs font-bold font-display shrink-0 px-4 py-1.5 rounded-full"
                        style={{ background: "#E3F2FD", color: "#3A6FD8" }}
                      >
                        Download
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* GitHub row */}
          <div
            className="border-2 rounded-2xl px-5 py-4 flex items-center gap-4"
            style={{ background: "#EEF6FF", borderColor: "#B5D4F4" }}
          >
            <div className="w-10 h-10 rounded-xl bg-[#E6F1FB] flex items-center justify-center shrink-0">
              <GithubIcon />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold font-display text-neutral-900">
                github.com/stickcraft
              </div>
              <div className="text-xs text-neutral-400">
                Full repo · Issues · Releases
              </div>
            </div>
            <a
              href="https://github.com/hyschang20088-hub/stickcraft"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold font-display shrink-0 px-4 py-1.5 rounded-full"
              style={{ background: "#DBEAFE", color: "#185FA5" }}
            >
              View repo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
