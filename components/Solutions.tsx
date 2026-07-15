import Image from "next/image";
import Reveal from "@/components/Reveal";
import { solutions } from "@/lib/content";

/**
 * Solutions — offwhite section, three cards. Each card frames a dark-navy
 * product graphic on a brand-deep tile, then title + copy on white.
 */
export default function Solutions() {
  return (
    <section id="solutions" className="section bg-offwhite text-ink">
      <div className="container-edge">
        <div className="max-w-3xl">
          <Reveal delay={0}>
            <p className="eyebrow">Solutions</p>
          </Reveal>
          <Reveal delay={80}>
            <h2
              className="mt-5 font-display"
              style={{
                fontSize: "clamp(30px, 4.4vw, 54px)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
              }}
            >
              We deliver AI solutions that drive growth and efficiency for{" "}
              <span className="grad-cobalt">YOUR</span> business.
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {solutions.cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 90} className="h-full">
              <article className="card flex h-full flex-col overflow-hidden">
                <div
                  className="relative flex items-center justify-center overflow-hidden"
                  style={{
                    aspectRatio: "4 / 5",
                    background:
                      "radial-gradient(120% 120% at 50% 0%, #16225c 0%, #0c1a48 70%)",
                  }}
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    width={585}
                    height={1040}
                    className="h-full w-auto object-contain"
                    style={{ padding: "8px" }}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3" style={{ padding: "26px 26px 30px" }}>
                  <h3
                    className="font-display"
                    style={{ fontSize: "22px", letterSpacing: "-0.02em" }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-ink-dim" style={{ fontSize: "15px", lineHeight: 1.6 }}>
                    {card.copy}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
