import Image from "next/image";
import Link from "next/link";
import { footer, site } from "@/lib/content";
import { Instagram, Linkedin } from "@/components/icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="section bg-brand-deep text-mist">
      <div className="container-edge">
        {/* Logo lockup */}
        <div className="flex items-center">
          <Image
            src="/brand/logo-white.png"
            width={282}
            height={48}
            alt="Cognexa — AI Business Solutions"
            style={{ height: 48, width: "auto" }}
            priority={false}
          />
          <span className="sr-only">{footer.brand}</span>
        </div>

        {/* Main row */}
        <div className="mt-12 flex flex-col gap-12 md:flex-row md:items-start md:justify-between lg:mt-16">
          {/* Tagline */}
          <p
            className="font-display text-2xl leading-snug text-mist-dim italic"
            style={{ maxWidth: 280 }}
          >
            {footer.tagline}
          </p>

          {/* Columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-16">
            {/* Menu */}
            <nav aria-label="Footer" className="flex flex-col gap-3">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-dim">
                Menu
              </h2>
              <ul className="flex flex-col gap-3">
                {footer.menu.map((item) => (
                  <li key={item.href}>
                    {item.href.startsWith("/") ? (
                      <Link
                        href={item.href}
                        className="font-mono text-xs uppercase tracking-[0.08em] text-mist transition-colors duration-150 hover:text-paper"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        className="font-mono text-xs uppercase tracking-[0.08em] text-mist transition-colors duration-150 hover:text-paper"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div className="flex flex-col gap-3">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-dim">
                Contact
              </h2>
              <a
                href={`mailto:${site.email}`}
                className="font-mono text-xs lowercase tracking-[0.02em] text-mist transition-colors duration-150 hover:text-paper break-all"
              >
                {site.email}
              </a>
            </div>

            {/* Socials */}
            <div className="flex flex-col gap-3">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-dim">
                Follow
              </h2>
              <div className="flex items-center gap-3">
                <a
                  href={site.socials.instagram}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Cognexa on Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-mist transition-all duration-150 hover:-translate-y-0.5 hover:border-white/40 hover:text-paper"
                >
                  <Instagram width={18} height={18} />
                </a>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Cognexa on LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-mist transition-all duration-150 hover:-translate-y-0.5 hover:border-white/40 hover:text-paper"
                >
                  <Linkedin width={18} height={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-14 flex flex-col gap-2 pt-6 sm:flex-row sm:items-center sm:justify-between lg:mt-16"
          style={{ borderTop: "1px solid rgba(255,255,255,.12)" }}
        >
          <p className="font-mono text-[11px] tracking-[0.04em] text-mist-dim">
            © {year} Cognexa AI · All rights reserved
          </p>
          <p className="font-mono text-[11px] tracking-[0.04em] text-mist-dim">
            Made in South Africa
          </p>
        </div>
      </div>
    </footer>
  );
}
