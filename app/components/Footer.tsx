const links = [
  { label: "GitHub", href: "https://github.com" },
  { label: "Docs", href: "#" },
  { label: "YouTube", href: "#" },
  { label: "Discord", href: "#" },
];

export default function Footer() {
  return (
    <footer className="px-6 py-10 border-t border-green-200/50">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Wordmark */}
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span className="text-sm font-medium text-warm-800">Steve</span>
          <span className="text-[13px] text-warm-400 hidden sm:inline">
            &mdash; A humanoid that moves with you
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-[13px] text-warm-400 hover:text-green-600 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* License + year */}
        <div className="flex items-center gap-3 text-[11px] text-warm-400">
          <span className="px-2 py-0.5 rounded border border-warm-200/80 font-mono text-warm-500">
            MIT
          </span>
          <span>&copy; 2026</span>
        </div>
      </div>
    </footer>
  );
}
