const entries = [
  {
    date: "Feb 25, 2026",
    title: "Hardware interface rewrite complete",
    body: "Single motor tested end-to-end with sliders + rviz. Full robot URDF updated with K-Scale production gains.",
  },
  {
    date: "Feb 20, 2026",
    title: "Stick-slip root cause found",
    body: "High Kp + step commands + gearbox friction. Fixed with lower Kp and trajectory controller with velocity feedforward.",
  },
  {
    date: "Feb 15, 2026",
    title: "K-Scale production gains integrated",
    body: "RS02/RS03/RS04 gains from ksim-kbot deploy.py verified on hardware. Documented in motor_oscillation_postmortem.md.",
  },
];

export default function BuildLog() {
  return (
    <section id="build-log" className="px-6 py-28 md:py-40">
      <div className="max-w-2xl mx-auto">
        <div className="reveal mb-16">
          <p className="text-[11px] font-mono font-medium tracking-[0.15em] uppercase text-green-600 mb-5">
            Progress
          </p>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-display leading-[1.05] tracking-[-0.01em] text-warm-900">
            Build log
          </h2>
        </div>

        <div className="reveal-stagger">
          {entries.map((entry, i) => (
            <div
              key={entry.title}
              className={`reveal relative pl-8 ${
                i < entries.length - 1 ? "pb-12" : "pb-0"
              }`}
            >
              {/* Timeline line */}
              {i < entries.length - 1 && (
                <div className="absolute left-[5px] top-3 bottom-0 w-px bg-gradient-to-b from-green-300 to-warm-200" />
              )}
              {/* Timeline dot */}
              <span className="absolute left-0 top-1.5 w-[11px] h-[11px] rounded-full border-2 border-green-500 bg-green-50" />

              <p className="text-[11px] font-mono tracking-wide text-warm-400 mb-2">
                {entry.date}
              </p>
              <h3 className="text-base font-medium text-warm-900 mb-2">
                {entry.title}
              </h3>
              <p className="text-[13px] text-warm-500 leading-relaxed">
                {entry.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
