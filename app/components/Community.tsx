const columns = [
  {
    title: "Build one",
    body: "Full hardware BOM and assembly guide. Every part sourced and documented.",
    link: "Hardware guide",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: "Write code",
    body: "ROS2 packages, hardware interface, IK solver. Contribution guide included.",
    link: "Contribute",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: "Share research",
    body: "Design postmortems, motor tuning docs, architecture decisions. All public.",
    link: "Read the docs",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
];

export default function Community() {
  return (
    <section id="community" className="px-6 py-28 md:py-40">
      <div className="max-w-6xl mx-auto">
        <div className="reveal max-w-lg mb-20">
          <p className="text-[11px] font-mono font-medium tracking-[0.15em] uppercase text-green-600 mb-5">
            Open Source
          </p>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-display leading-[1.05] tracking-[-0.01em] text-warm-900 mb-5">
            Fork it. Break it.
            <br />
            <span className="text-green-600">Make it better.</span>
          </h2>
          <p className="text-[15px] text-warm-500 leading-relaxed">
            The hardware interface, URDF, simulation, and teleoperation
            stack are all on GitHub.
          </p>
        </div>

        <div className="reveal-stagger grid grid-cols-1 md:grid-cols-3 gap-4">
          {columns.map((col) => (
            <a
              key={col.title}
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group relative p-7 rounded-2xl border border-green-200/40 bg-gradient-to-b from-green-50/40 to-transparent hover:border-green-300/60 hover:from-green-50/70 transition-all duration-500"
            >
              <div className="text-green-600 mb-5 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                {col.icon}
              </div>
              <h3 className="text-lg font-display text-warm-900 mb-2">
                {col.title}
              </h3>
              <p className="text-[13px] text-warm-500 leading-relaxed mb-6">
                {col.body}
              </p>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-green-600 group-hover:gap-2.5 transition-all duration-300">
                {col.link}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 6h10M7 2l4 4-4 4" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
