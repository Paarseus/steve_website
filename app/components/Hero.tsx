export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-start overflow-hidden px-6 pt-[clamp(60px,12vh,140px)]">
      {/* Green gradient wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 35%, rgba(94,140,49,0.14) 0%, rgba(94,140,49,0.05) 40%, transparent 70%)",
        }}
      />

      {/* Text — floats above robot */}
      <div className="relative z-10 text-center">
        <p className="hero-enter text-[11px] font-mono font-medium tracking-[0.15em] uppercase text-green-600 mb-8">
          Open source humanoid robotics
        </p>

        <h1 className="hero-enter mb-6">
          <span className="block text-[clamp(3.2rem,8vw,7rem)] font-display leading-[0.95] tracking-[-0.02em] text-warm-900">
            Meet{" "}
          </span>
          <span className="block text-[clamp(3.2rem,8vw,7rem)] font-display italic leading-[0.95] tracking-[-0.02em] green-sweep">
            Steve.
          </span>
        </h1>

        <p className="hero-enter text-lg md:text-xl leading-relaxed text-warm-700 max-w-lg mx-auto mb-10" style={{ textShadow: "0 0 12px rgba(244,248,239,0.5)" }}>
          A 20-DOF humanoid robot powered by ROS2. Built to move,
          designed for research and real-world autonomy.
        </p>

        <div className="hero-enter flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-20 group px-7 py-3.5 text-sm font-medium text-warm-50 bg-green-600 border border-green-600 rounded-full hover:bg-green-500 hover:border-green-500 transition-all duration-300"
          >
            View on GitHub
            <span className="inline-block ml-1.5 transition-transform duration-300 group-hover:translate-x-0.5">
              &rarr;
            </span>
          </a>
          <a
            href="#architecture"
            className="relative z-20 px-7 py-3.5 text-sm text-warm-600 hover:text-warm-900 transition-colors duration-200"
          >
            Read the docs
          </a>
        </div>
      </div>

      {/* Steve — behind text, anchored below headline */}
      <img
        src="/images/steve-front.png"
        alt="Steve — 20-DOF humanoid robot"
        className="absolute -bottom-[142vh] left-1/2 -translate-x-1/2 z-[1] pointer-events-none max-w-none"
        style={{
          height: "200vh",
          width: "auto",
          maskImage: "linear-gradient(to bottom, black 0%, black 50%, transparent 85%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 50%, transparent 85%)",
        }}
      />

      {/* Green glow under robot */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-1/2 h-24 rounded-full bg-green-500/10 blur-3xl z-0" />

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 opacity-40">
        <span className="text-[10px] font-mono tracking-widest uppercase text-warm-300">
          scroll
        </span>
        <div className="w-px h-6 bg-gradient-to-b from-warm-300 to-transparent" />
      </div>
    </section>
  );
}
