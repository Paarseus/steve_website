const features = [
  {
    title: "Motor Control",
    body: "Robstride RS-series motors over SocketCAN. Position and velocity command interfaces with spline-interpolated trajectories.",
    tag: "steveros_hardware",
  },
  {
    title: "VR Teleoperation",
    body: "Real-time inverse kinematics with Pink IK solver. Control every joint from a VR headset with sub-frame latency.",
    tag: "steveros_ik",
  },
  {
    title: "MuJoCo Simulation",
    body: "Full physics simulation matching the production URDF. Validate trajectories and controllers before deploying to hardware.",
    tag: "steveros_mujoco",
  },
];

export default function Capabilities() {
  return (
    <section className="px-6 py-28 md:py-40">
      <div className="max-w-6xl mx-auto">
        <div className="reveal mb-20">
          <p className="text-[11px] font-mono font-medium tracking-[0.15em] uppercase text-green-600 mb-5">
            Capabilities
          </p>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-display leading-[1.05] tracking-[-0.01em] text-warm-900 max-w-md">
            What it can do
          </h2>
        </div>

        <div className="space-y-20 md:space-y-32">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`reveal flex flex-col gap-8 md:gap-16 ${
                i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
              } md:items-center`}
            >
              {/* Media */}
              <div className="flex-1">
                <div className="aspect-[4/3] rounded-2xl bg-green-100/30 border border-green-200/50 shadow-[0_8px_40px_rgba(0,0,0,0.04)] flex items-center justify-center overflow-hidden">
                  <p className="text-sm text-warm-400 font-mono">
                    {feature.title.toLowerCase()}
                  </p>
                </div>
              </div>

              {/* Text */}
              <div className="flex-1 md:max-w-md">
                <span className="inline-block px-2.5 py-1 text-[10px] font-mono font-medium tracking-wide uppercase text-green-700 bg-green-50 rounded-md border border-green-200/50 mb-5">
                  {feature.tag}
                </span>
                <h3 className="text-[clamp(1.5rem,2.5vw,2rem)] font-display leading-[1.15] text-warm-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-[15px] text-warm-500 leading-relaxed mb-8">
                  {feature.body}
                </p>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[13px] font-medium text-green-600 hover:text-green-500 transition-colors duration-200"
                >
                  View source
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    <path d="M1 7h12M8 2l5 5-5 5" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
