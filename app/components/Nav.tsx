"use client";

import { useState, useEffect } from "react";

const navItems = [
  { label: "Technology", href: "#technology" },
  { label: "Specs", href: "#specs" },
  { label: "Community", href: "#community" },
  { label: "Log", href: "#build-log" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-green-50/80 backdrop-blur-xl border-b border-green-200/40"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="w-2 h-2 rounded-full bg-green-500 group-hover:scale-125 transition-transform duration-300" />
          <span className="text-sm font-medium tracking-tight text-warm-900">
            Steve
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] text-warm-500 hover:text-warm-900 transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-medium text-green-700 hover:text-green-500 transition-colors duration-200"
          >
            GitHub &rarr;
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 -mr-2 text-warm-600"
          aria-label="Toggle menu"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            {menuOpen ? (
              <path d="M5 5l10 10M15 5L5 15" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-64 border-b border-warm-200/50" : "max-h-0"
        }`}
      >
        <div className="px-6 py-4 space-y-3 bg-green-50/95 backdrop-blur-xl">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block text-sm text-warm-600 hover:text-warm-900"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-sm font-medium text-green-600"
          >
            GitHub &rarr;
          </a>
        </div>
      </div>
    </header>
  );
}
