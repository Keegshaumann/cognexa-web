import { hero } from "@/lib/content";
import HeroOrb from "@/components/HeroOrb";
import TrustedBy from "@/components/TrustedBy";
import Reveal from "@/components/Reveal";
import { ArrowRight } from "@/components/icons";

/**
 * Hero — the site's single <h1>. Deep-blue cobalt radial section with a
 * two-column layout: headline + CTAs on the left, the WebGL orb on the right,
 * and the TrustedBy strip beneath. Light text on blue.
 */
export default function Hero() {
  return (
    <section
      className="section"
      style={{
        background:
          "radial-gradient(125% 120% at 72% 8%, #3d6fe0 0%, #2b47b5 30%, #1c357e 56%, #0c1a48 100%)",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        paddingTop: "clamp(120px, 16vh, 168px)",
        minHeight: "92vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Subtle grid + vignette overlays for depth (decorative) */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(120% 90% at 50% 30%, #000 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(120% 90% at 50% 30%, #000 40%, transparent 100%)",
          opacity: 0.7,
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(80% 70% at 50% 120%, rgba(12,26,72,0.65) 0%, transparent 60%)",
        }}
      />

      <div className="container-edge" style={{ position: "relative", width: "100%" }}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          {/* LEFT — copy + actions */}
          <div>
            <Reveal delay={0}>
              <span className="eyebrow eyebrow--on-blue">AI Business Solutions</span>
            </Reveal>

            <Reveal delay={80}>
              <h1
                className="font-display"
                style={{
                  margin: "18px 0 0",
                  fontSize: "clamp(44px, 7.2vw, 96px)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.03em",
                  color: "#fff",
                }}
              >
                Empower your business with{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(180deg, #cfe3ff 0%, #7ab8f0 55%, #4989c0 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    color: "transparent",
                  }}
                >
                  AI Solutions.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p
                className="font-body text-mist-dim"
                style={{
                  maxWidth: 560,
                  marginTop: 28,
                  fontSize: 17,
                  lineHeight: 1.55,
                }}
              >
                {hero.sub}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div
                style={{
                  marginTop: 32,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 14,
                }}
              >
                <a href={hero.ctaPrimary.href} className="btn btn-primary">
                  {hero.ctaPrimary.label}
                  <span className="arrow-badge">
                    <ArrowRight />
                  </span>
                </a>
                <a href={hero.ctaSecondary.href} className="btn btn-translucent">
                  {hero.ctaSecondary.label}
                </a>
              </div>
            </Reveal>
          </div>

          {/* RIGHT — orb stage */}
          <Reveal delay={160} className="hero-orb-col">
            <div
              style={{
                position: "relative",
                width: "100%",
                maxWidth: 520,
                aspectRatio: "1 / 1",
                margin: "0 auto",
              }}
            >
              {/* Soft outer glow behind the orb */}
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  inset: "-12%",
                  pointerEvents: "none",
                  background:
                    "radial-gradient(50% 50% at 50% 50%, rgba(122,184,240,0.35) 0%, transparent 70%)",
                  filter: "blur(8px)",
                }}
              />
              <HeroOrb />
            </div>
          </Reveal>
        </div>

        <div style={{ marginTop: 56 }}>
          <TrustedBy />
        </div>
      </div>
    </section>
  );
}
