const motors = [
  { model: "RS04", joints: "Hip pitch, knee",            torque: "60",  kp: "85",  kd: "5.0", velocity: "15" },
  { model: "RS03", joints: "Shoulders, hip roll/yaw",    torque: "40",  kp: "40",  kd: "4.0", velocity: "20" },
  { model: "RS02", joints: "Elbow, shoulder yaw, ankle", torque: "14",  kp: "30",  kd: "1.0", velocity: "44" },
];

const system = [
  { label: "Communication", value: "SocketCAN", detail: "can0" },
  { label: "Control loop", value: "100 Hz", detail: "10ms cycle" },
  { label: "Form factor", value: "KBot", detail: "K-Scale" },
  { label: "Total DOF", value: "20", detail: "full body" },
];

export default function Specs() {
  return (
    <section id="specs" className="px-6 py-28 md:py-40 bg-green-100/40">
      <div className="max-w-6xl mx-auto">
        <div className="reveal mb-20">
          <p className="text-[11px] font-mono font-medium tracking-[0.15em] uppercase text-green-600 mb-5">
            Hardware
          </p>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-display leading-[1.05] tracking-[-0.01em] text-warm-900">
            The exact specs
          </h2>
        </div>

        {/* Motor cards — not a table, more visual */}
        <div className="reveal-stagger grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {motors.map((m) => (
            <div
              key={m.model}
              className="reveal group relative p-6 rounded-2xl bg-green-50/60 border border-green-200/50 hover:border-green-300/70 transition-all duration-500"
            >
              {/* Motor model */}
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="text-2xl font-mono font-semibold text-green-600 tracking-tight">
                  {m.model}
                </h3>
                <span className="text-[11px] font-mono text-warm-400 tracking-wide uppercase">
                  Robstride
                </span>
              </div>

              {/* Joints */}
              <p className="text-[13px] text-warm-600 leading-relaxed mb-6 pb-6 border-b border-warm-200/60">
                {m.joints}
              </p>

              {/* Spec grid */}
              <div className="grid grid-cols-2 gap-y-4 gap-x-6">
                <div>
                  <p className="text-[10px] font-mono tracking-wide uppercase text-warm-400 mb-0.5">Torque</p>
                  <p className="text-base font-mono font-medium text-warm-800">{m.torque} <span className="text-warm-400 text-xs">Nm</span></p>
                </div>
                <div>
                  <p className="text-[10px] font-mono tracking-wide uppercase text-warm-400 mb-0.5">Velocity</p>
                  <p className="text-base font-mono font-medium text-warm-800">&plusmn;{m.velocity} <span className="text-warm-400 text-xs">rad/s</span></p>
                </div>
                <div>
                  <p className="text-[10px] font-mono tracking-wide uppercase text-warm-400 mb-0.5">Kp</p>
                  <p className="text-base font-mono font-medium text-warm-800">{m.kp}</p>
                </div>
                <div>
                  <p className="text-[10px] font-mono tracking-wide uppercase text-warm-400 mb-0.5">Kd</p>
                  <p className="text-base font-mono font-medium text-warm-800">{m.kd}</p>
                </div>
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl bg-green-400/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* System specs strip */}
        <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-3">
          {system.map((s) => (
            <div
              key={s.label}
              className="px-5 py-4 rounded-xl bg-green-50/60 border border-green-200/40"
            >
              <p className="text-[10px] font-mono tracking-wide uppercase text-warm-400 mb-1.5">
                {s.label}
              </p>
              <p className="text-sm font-mono font-medium text-warm-800">
                {s.value}
              </p>
              <p className="text-[11px] text-warm-400 mt-0.5">{s.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
