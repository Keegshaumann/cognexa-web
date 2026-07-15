import Image from "next/image";
import Reveal from "@/components/Reveal";
import { features } from "@/lib/content";

/**
 * Features — white section. Header with the red "OUT" accent, then three
 * numbered blocks as alternating image/text rows.
 */
export default function Features() {
  return (
    <section id="features" className="section bg-paper text-ink">
      <div className="container-edge">
        <Reveal delay={0}>
          <h2
            className="max-w-4xl font-display"
            style={{
              fontSize: "clamp(30px, 4.6vw, 58px)",
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
            }}
          >
            {features.headline} <span className="accent-out">{features.headlineAccent}</span>.
          </h2>
        </Reveal>

        <div className="mt-16 flex flex-col gap-16 lg:gap-24">
          {features.items.map((item, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal key={item.num} delay={i * 60}>
                <div
                  className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16"
                  style={{
                    borderTop: i === 0 ? "none" : "1px solid rgba(10,10,10,0.08)",
                    paddingTop: i === 0 ? 0 : "clamp(40px, 6vw, 80px)",
                  }}
                >
                  {/* Text */}
                  <div className={flip ? "lg:order-2" : "lg:order-1"}>
                    <span
                      className="font-mono grad-cobalt"
                      style={{
                        fontSize: "clamp(40px, 6vw, 64px)",
                        fontWeight: 500,
                        letterSpacing: "-0.02em",
                        display: "block",
                      }}
                    >
                      {item.num}
                    </span>
                    <h3
                      className="mt-4 font-display"
                      style={{ fontSize: "clamp(24px, 3vw, 32px)", letterSpacing: "-0.02em", lineHeight: 1.1 }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="mt-5 text-ink-dim"
                      style={{ maxWidth: "48ch", fontSize: "16px", lineHeight: 1.7 }}
                    >
                      {item.copy}
                    </p>
                  </div>

                  {/* Image tile */}
                  <div className={flip ? "lg:order-1" : "lg:order-2"}>
                    <div
                      className="relative mx-auto flex items-center justify-center overflow-hidden"
                      style={{
                        width: "100%",
                        maxWidth: 420,
                        aspectRatio: "4 / 5",
                        borderRadius: "var(--radius-card)",
                        border: "1px solid rgba(10,10,10,0.06)",
                        background:
                          "radial-gradient(120% 120% at 50% 0%, #16225c 0%, #0c1a48 72%)",
                      }}
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        width={780}
                        height={1040}
                        className="h-full w-auto object-contain"
                        style={{ padding: "10px" }}
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
