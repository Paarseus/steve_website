export default function Intro() {
  return (
    <section className="px-6 py-28 md:py-36">
      <div className="reveal max-w-2xl mx-auto">
        <p className="text-[clamp(1.3rem,2.5vw,1.75rem)] font-display leading-[1.45] text-warm-700 text-center">
          Steve is an open-source humanoid built for researchers and builders.
          Every joint, every gain, every line of code&nbsp;&mdash;{" "}
          <span className="text-green-600">yours to use, modify, and improve.</span>
        </p>
      </div>

      {/* Demo video */}
      <div className="reveal mt-20 max-w-4xl mx-auto">
        <div className="aspect-video rounded-2xl bg-green-100/40 border border-green-200/60 shadow-[0_8px_40px_rgba(0,0,0,0.04)] flex items-center justify-center">
          <p className="text-sm text-warm-400 font-mono">demo video</p>
        </div>
        <p className="mt-5 text-center text-[11px] font-mono tracking-wide text-warm-400 uppercase">
          Single motor end-to-end test &middot; RS03 on can0
        </p>
      </div>
    </section>
  );
}
