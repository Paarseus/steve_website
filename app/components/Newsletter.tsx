"use client";

export default function Newsletter() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="reveal max-w-sm mx-auto text-center">
        <h2 className="text-2xl font-display text-warm-900 mb-2">
          Stay in the loop
        </h2>
        <p className="text-[13px] text-warm-400 mb-8">
          Build updates, not spam.
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex gap-2"
        >
          <input
            type="email"
            placeholder="your@email.com"
            className="flex-1 min-w-0 px-4 py-3 text-sm bg-green-100/50 border border-green-200/60 rounded-full text-warm-800 placeholder:text-warm-400 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/20 transition-all duration-300"
          />
          <button
            type="submit"
            className="px-5 py-3 text-sm font-medium text-warm-50 bg-green-600 rounded-full hover:bg-green-500 transition-colors duration-300 shrink-0 shadow-[0_2px_12px_rgba(94,140,49,0.2)]"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
