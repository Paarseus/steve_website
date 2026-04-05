const callouts = [
  { label: "Trajectory", detail: "joint_trajectory_controller with velocity feedforward" },
  { label: "Interfaces", detail: "Position + velocity command interfaces" },
  { label: "IK Solver", detail: "Pink IK solver for VR teleoperation" },
  { label: "Transport", detail: "SocketCAN hardware interface on can0" },
];

export default function Architecture() {
  return (
    <section
      id="architecture"
      className="relative px-6 py-28 md:py-40 bg-green-950 text-green-50 overflow-hidden"
    >
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-20" style={{ backgroundImage: "radial-gradient(circle, rgba(94,140,49,0.3) 1px, transparent 1px)" }} />

      <div className="relative max-w-6xl mx-auto">
        <div className="reveal mb-20">
          <p className="text-[11px] font-mono font-medium tracking-[0.15em] uppercase text-green-400 mb-5">
            Architecture
          </p>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-display leading-[1.05] tracking-[-0.01em] text-green-50">
            How it all connects
          </h2>
        </div>

        {/* System flow diagram placeholder */}
        <div className="reveal mb-20">
          <div className="aspect-[16/6] rounded-2xl border border-green-800/40 bg-green-900/30 backdrop-blur-sm flex items-center justify-center">
            <div className="flex items-center gap-4 md:gap-8 text-[13px] font-mono text-green-300/70">
              <span className="px-3 py-2 rounded-lg border border-green-700/40 text-green-200">
                ros2_control
              </span>
              <span className="text-green-400">&rarr;</span>
              <span className="px-3 py-2 rounded-lg border border-green-700/40 text-green-200">
                hardware_interface
              </span>
              <span className="text-green-400">&rarr;</span>
              <span className="px-3 py-2 rounded-lg border border-green-700/40 text-green-200">
                SocketCAN
              </span>
              <span className="text-green-400">&rarr;</span>
              <span className="px-3 py-2 rounded-lg border border-green-500/40 text-green-300 bg-green-800/30">
                motors
              </span>
            </div>
          </div>
        </div>

        {/* Callout cards */}
        <div className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 gap-3">
          {callouts.map((c) => (
            <div
              key={c.label}
              className="reveal group flex items-start gap-4 p-5 rounded-xl border border-green-800/30 bg-green-900/20 hover:border-green-600/40 transition-colors duration-500"
            >
              <span className="mt-1 block w-1.5 h-1.5 rounded-full bg-green-500 shrink-0 group-hover:shadow-[0_0_8px_rgba(94,140,49,0.6)] transition-shadow duration-500" />
              <div>
                <p className="text-[11px] font-mono tracking-wide uppercase text-green-500 mb-1">
                  {c.label}
                </p>
                <p className="text-[13px] text-warm-400 leading-relaxed">
                  {c.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-16 text-center">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-warm-950 bg-green-400 rounded-full hover:bg-green-300 transition-all duration-300 shadow-[0_2px_20px_rgba(94,140,49,0.3)]"
          >
            Browse packages
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">
              &rarr;
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
