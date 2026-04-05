const stats = [
  { value: "20", label: "Degrees of freedom" },
  { value: "ROS 2", label: "Jazzy Jalisco" },
  { value: "3", label: "Motor series" },
  { value: "100", label: "Hz control loop", suffix: "Hz" },
];

export default function Technology() {
  return (
    <section id="technology" className="px-6 py-28 md:py-40 bg-green-100/50">
      <div className="max-w-6xl mx-auto">
        <div className="reveal mb-20 md:mb-28">
          <p className="text-[11px] font-mono font-medium tracking-[0.15em] uppercase text-green-600 mb-5">
            What&apos;s inside
          </p>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-display leading-[1.05] tracking-[-0.01em] text-warm-900">
            Precision at every joint
          </h2>
        </div>

        {/* Stats — oversized numbers */}
        <div className="reveal-stagger grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 mb-28">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="reveal group relative p-6 md:p-8 rounded-2xl bg-green-50/80 border border-green-200/50 hover:border-green-300/70 transition-colors duration-500"
            >
              <p className="text-[clamp(2.5rem,5vw,4.5rem)] font-mono font-semibold leading-none tracking-[-0.04em] text-green-600">
                {stat.value}
              </p>
              <p className="mt-3 text-[13px] text-warm-500 leading-snug">
                {stat.label}
              </p>
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-green-400/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Robot diagram */}
        <div className="reveal relative max-w-xl mx-auto">
          <div className="aspect-[3/4] rounded-3xl bg-green-100/30 border border-green-200/50 shadow-[0_12px_50px_rgba(0,0,0,0.05)] flex items-center justify-center">
            <div className="text-center">
              <p className="text-sm text-warm-400 font-mono">labeled robot diagram</p>
              <p className="text-xs text-warm-300 mt-2">SVG with joint annotations</p>
            </div>
          </div>
          {/* Decorative: green dot at top-right corner */}
          <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-green-100 border-2 border-green-300/50" />
        </div>
      </div>
    </section>
  );
}
