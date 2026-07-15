"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { ArrowRight } from "@/components/icons";

/**
 * Nav — fixed top navigation.
 * Transparent + white text over the hero; on scroll (>24px) it becomes a
 * translucent blurred light bar with ink text. Mobile collapses the inline
 * links into a solid dropdown panel.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Scroll state — toggles the bar's background/text treatment.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow,border-color] duration-300 ease-out",
        scrolled
          ? "bg-[rgba(255,255,255,0.86)] text-ink border-b border-[rgba(10,10,10,0.08)] shadow-[0_1px_20px_rgba(10,10,10,0.06)] backdrop-blur-md"
          : "bg-transparent text-white border-b border-transparent",
      ].join(" ")}
    >
      <div className="container-edge flex h-16 items-center justify-between gap-4">
        {/* Brand wordmark */}
        <a
          href="#top"
          aria-label="Cognexa home"
          className="flex items-center gap-2 shrink-0 transition-opacity duration-200 hover:opacity-80"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-cobalt-bright"
          />
          <span
            className="font-display"
            style={{
              fontWeight: 600,
              letterSpacing: "0.28em",
              fontSize: "18px",
              color: "currentColor",
              lineHeight: 1,
            }}
          >
            COGNEXA
          </span>
        </a>

        {/* Desktop links + CTA */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-mono text-[12px] uppercase tracking-[0.16em] transition-colors duration-200 hover:text-accent-blue"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={nav.cta.href} className="btn btn-primary">
            {nav.cta.label}
            <span className="arrow-badge">
              <ArrowRight />
            </span>
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-200 active:translate-y-px"
        >
          <span className="relative block h-4 w-5" aria-hidden="true">
            <span
              className="absolute left-0 block h-[2px] w-5 rounded-full bg-current transition-transform duration-300 ease-out"
              style={{ top: open ? "7px" : "1px", transform: open ? "rotate(45deg)" : "none" }}
            />
            <span
              className="absolute left-0 top-[7px] block h-[2px] w-5 rounded-full bg-current transition-opacity duration-200 ease-out"
              style={{ opacity: open ? 0 : 1 }}
            />
            <span
              className="absolute left-0 block h-[2px] w-5 rounded-full bg-current transition-transform duration-300 ease-out"
              style={{ top: open ? "7px" : "13px", transform: open ? "rotate(-45deg)" : "none" }}
            />
          </span>
        </button>
      </div>

      {/* Mobile dropdown panel */}
      <div
        id="mobile-menu"
        className={[
          "md:hidden overflow-hidden border-t border-[rgba(10,10,10,0.08)] bg-paper text-ink transition-[max-height,opacity] duration-300 ease-out",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none",
        ].join(" ")}
      >
        <div className="container-edge py-5">
          <ul className="flex flex-col gap-1">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 font-mono text-[13px] uppercase tracking-[0.16em] text-ink transition-colors duration-200 hover:text-accent-blue"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={nav.cta.href}
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-4 w-full justify-center"
          >
            {nav.cta.label}
            <span className="arrow-badge">
              <ArrowRight />
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
