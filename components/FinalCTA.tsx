import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { finalCta, site } from "@/lib/content";
import { ArrowRight, ArrowUpRight } from "@/components/icons";

/**
 * FinalCTA — deep-blue closing section: headline + CTAs + email on the left,
 * the white ContactForm card on the right.
 */
export default function FinalCTA() {
  return (
    <section
      id="contact"
      className="section"
      style={{
        background:
          "radial-gradient(125% 120% at 24% 8%, #3d6fe0 0%, #2b47b5 32%, #1c357e 58%, #0c1a48 100%)",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="container-edge">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left — copy + actions */}
          <Reveal delay={0}>
            <div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(32px, 5vw, 68px)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.03em",
                }}
              >
                <span style={{ color: "#fff" }}>{finalCta.headlineLead}</span>
                <br />
                <span
                  style={{
                    background: "linear-gradient(180deg, #cfe3ff 0%, #7ab8f0 60%, #4989c0 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    color: "transparent",
                  }}
                >
                  {finalCta.headlineEmph}
                </span>{" "}
                <span className="text-mist-dim">{finalCta.headlineTail}</span>
              </h2>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <a href={finalCta.ctaPrimary.href} className="btn btn-on-blue">
                  {finalCta.ctaPrimary.label}
                  <span className="arrow-badge">
                    <ArrowRight />
                  </span>
                </a>
                <a href={finalCta.ctaSecondary.href} className="btn btn-translucent">
                  {finalCta.ctaSecondary.label}
                </a>
              </div>

              <a
                href={`mailto:${site.email}`}
                className="mt-10 inline-flex items-center gap-3 transition-opacity duration-200 hover:opacity-80"
              >
                <span className="font-mono text-mist-dim" style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase" }}>
                  Email
                </span>
                <span className="font-mono text-mist" style={{ fontSize: 15 }}>
                  {site.email}
                </span>
                <ArrowUpRight className="text-glow" />
              </a>
            </div>
          </Reveal>

          {/* Right — contact form */}
          <Reveal delay={120}>
            <div style={{ maxWidth: 460, marginInline: "auto", width: "100%" }}>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
