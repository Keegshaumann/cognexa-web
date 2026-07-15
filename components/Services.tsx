import Reveal from "@/components/Reveal";
import { Bot } from "@/components/icons";
import { services } from "@/lib/content";

const CARD_RADIUS = "var(--radius-card)";

export default function Services() {
  const cards = services.cards.filter((c) => !("wide" in c && c.wide));
  const featured = services.cards.find((c) => "wide" in c && c.wide);

  return (
    <section id="services" className="section bg-offwhite text-ink">
      <div className="container-edge">
        {/* Section head */}
        <div className="max-w-2xl">
          <Reveal delay={0}>
            <p className="eyebrow">{services.eyebrow}</p>
          </Reveal>

          <Reveal delay={80}>
            <h2
              className="mt-5 font-display"
              style={{
                fontSize: "clamp(30px, 4.6vw, 52px)",
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
              }}
            >
              {services.headline}
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <p
              className="mt-6 text-ink-dim"
              style={{ maxWidth: "640px", fontSize: "17px", lineHeight: 1.6 }}
            >
              {services.intro}
            </p>
          </Reveal>
        </div>

        {/* Cards grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
          {cards.map((card, i) => (
            <Reveal key={card.num} delay={i * 80} className="h-full">
              <article
                className="card flex h-full flex-col"
                style={{ padding: "32px", gap: "18px" }}
              >
                <span
                  className="font-mono text-accent-blue"
                  style={{ fontSize: "13px", letterSpacing: "0.2em" }}
                >
                  {card.num}
                </span>

                <h3
                  className="font-display"
                  style={{
                    fontSize: "26px",
                    lineHeight: 1.16,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {card.title}
                </h3>

                <p
                  className="flex-1 text-ink-dim"
                  style={{ fontSize: "15px", lineHeight: 1.62 }}
                >
                  {card.copy}
                </p>

                <ul className="flex flex-wrap gap-2">
                  {card.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full font-mono text-ink-dim"
                      style={{
                        border: "1px solid rgba(10,10,10,.14)",
                        padding: "4px 10px",
                        fontSize: "11px",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}

          {/* Featured full-width finale — the JARVIS showpiece */}
          {featured && (
            <Reveal delay={cards.length * 80} className="md:col-span-2">
              <article
                className="relative flex flex-col overflow-hidden text-white"
                style={{
                  borderRadius: CARD_RADIUS,
                  padding: "clamp(32px, 5vw, 56px)",
                  gap: "22px",
                  border: "1px solid rgba(255,255,255,.12)",
                  background:
                    "radial-gradient(125% 140% at 78% 10%, #3d6fe0 0%, #2b47b5 34%, #1c357e 62%, #0c1a48 100%)",
                  boxShadow: "0 40px 90px -42px rgba(12,26,72,.7)",
                }}
              >
                {/* Decorative watermark orb */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 rounded-full"
                  style={{
                    width: "260px",
                    height: "260px",
                    background:
                      "radial-gradient(circle, rgba(122,184,240,.35) 0%, rgba(122,184,240,0) 70%)",
                  }}
                />

                <div className="relative flex items-center justify-between gap-4">
                  <span
                    className="font-mono"
                    style={{
                      fontSize: "13px",
                      letterSpacing: "0.2em",
                      color: "var(--color-mist-dim)",
                    }}
                  >
                    {featured.num}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex items-center justify-center rounded-full"
                    style={{
                      width: "44px",
                      height: "44px",
                      background: "rgba(255,255,255,.1)",
                      border: "1px solid rgba(255,255,255,.22)",
                      color: "var(--color-glow)",
                    }}
                  >
                    <Bot />
                  </span>
                </div>

                <h3
                  className="relative font-display"
                  style={{
                    fontSize: "clamp(28px, 4.4vw, 44px)",
                    lineHeight: 1.05,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {featured.title}
                </h3>

                <p
                  className="relative text-mist"
                  style={{
                    maxWidth: "760px",
                    fontSize: "17px",
                    lineHeight: 1.66,
                  }}
                >
                  {featured.copy}
                </p>

                <ul className="relative flex flex-wrap gap-2.5">
                  {featured.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full font-mono text-mist"
                      style={{
                        border: "1px solid rgba(255,255,255,.25)",
                        background: "rgba(255,255,255,.08)",
                        padding: "5px 12px",
                        fontSize: "11px",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
