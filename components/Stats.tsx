import { stats } from "@/lib/content";
import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";

/**
 * Stats — deep-blue proof band. Centered headline over a 4-up animated stat
 * grid (2 cols mobile → 4 cols desktop) with thin vertical dividers between
 * columns. Light text on a cobalt radial gradient.
 */
export default function Stats() {
  return (
    <section
      className="section"
      style={{
        background:
          "radial-gradient(125% 120% at 72% 8%, #3d6fe0 0%, #2b47b5 30%, #1c357e 56%, #0c1a48 100%)",
      }}
    >
      <div className="container-edge">
        <Reveal>
          <h2
            className="font-display text-center text-white"
            style={{
              fontSize: "clamp(28px, 4.2vw, 52px)",
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              maxWidth: 940,
              margin: "0 auto",
            }}
          >
            {stats.headline}
          </h2>
        </Reveal>

        <div
          className="grid grid-cols-2 md:grid-cols-4"
          style={{ marginTop: 64 }}
        >
          {stats.items.map((item, i) => (
            <Reveal
              key={item.label}
              delay={i * 80}
              className="flex flex-col items-center text-center px-4 py-6 md:py-2 md:border-l md:first:border-l-0"
              style={{ borderColor: "rgba(255,255,255,.14)" }}
            >
              <CountUp
                value={item.value}
                prefix={item.prefix}
                suffix={item.suffix}
                className="font-display text-white leading-none tracking-[-0.02em] text-[clamp(40px,6vw,76px)]"
              />
              <span
                className="font-mono uppercase text-mist-dim"
                style={{
                  marginTop: 12,
                  fontSize: 12,
                  letterSpacing: "0.12em",
                  lineHeight: 1.4,
                }}
              >
                {item.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
