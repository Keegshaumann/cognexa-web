import Reveal from "@/components/Reveal";
import { tailored } from "@/lib/content";

export default function Tailored() {
  return (
    <section className="section bg-paper text-ink">
      <div className="container-edge">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal delay={0}>
            <p className="eyebrow justify-center">{tailored.eyebrow}</p>
          </Reveal>

          <Reveal delay={80}>
            <h2
              className="mt-6 font-display"
              style={{
                fontSize: "clamp(30px, 5.2vw, 64px)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
              }}
            >
              <span className="block text-ink-dim">{tailored.headlineParts[0]}</span>
              <span className="block text-ink-dim">{tailored.headlineParts[1]}</span>
              <span className="block text-ink">{tailored.headlineParts[2]}</span>
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <p
              className="mx-auto mt-8 text-ink-dim"
              style={{ maxWidth: "720px", fontSize: "17px", lineHeight: 1.6 }}
            >
              {tailored.body}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-12 flex items-center justify-center gap-4">
              <span
                aria-hidden="true"
                className="hidden h-px w-10 bg-ink/15 sm:block"
              />
              <span
                className="font-mono uppercase text-ink-dim"
                style={{ fontSize: "12px", letterSpacing: "0.12em" }}
              >
                {tailored.leaders}
              </span>
              <span
                aria-hidden="true"
                className="hidden h-px w-10 bg-ink/15 sm:block"
              />
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p
              className="grad-cobalt mt-6 font-display"
              style={{
                fontSize: "clamp(28px, 4.5vw, 56px)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
              }}
            >
              {tailored.future}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
