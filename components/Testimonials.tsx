import Reveal from "@/components/Reveal";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  return (
    <section className="section bg-paper text-ink">
      <div className="container-edge">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal delay={0}>
            <p className="eyebrow justify-center">Testimonials</p>
          </Reveal>

          <Reveal delay={80}>
            <h2
              className="mt-6 font-display"
              style={{
                fontSize: "clamp(30px, 5vw, 56px)",
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
              }}
            >
              {testimonials.headline}
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <p
              className="mx-auto mt-6 text-ink-dim"
              style={{ maxWidth: "560px", fontSize: "17px", lineHeight: 1.6 }}
            >
              Real results from teams that put AI to work with Cognexa.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.items.map((item, i) => (
            <Reveal key={item.name} as="li" delay={i * 80}>
              <figure
                className="card flex h-full flex-col"
                style={{ padding: "30px", gap: "18px" }}
              >
                <div
                  className="text-accent-blue"
                  role="img"
                  aria-label="5 out of 5 stars"
                  style={{ fontSize: "17px", letterSpacing: "3px", lineHeight: 1 }}
                >
                  <span aria-hidden="true">★★★★★</span>
                </div>

                <blockquote
                  className="flex-1 font-display text-ink"
                  style={{ fontSize: "18px", lineHeight: 1.5 }}
                >
                  {item.quote}
                </blockquote>

                <figcaption>
                  <cite
                    className="block not-italic"
                    style={{
                      borderTop: "1px solid rgba(10,10,10,0.1)",
                      paddingTop: "18px",
                    }}
                  >
                    <strong
                      className="block font-display text-ink"
                      style={{ fontSize: "15px", fontWeight: 600 }}
                    >
                      {item.name}
                    </strong>
                    <span
                      className="mt-1 block font-mono uppercase text-ink-dim"
                      style={{ fontSize: "11px", letterSpacing: "0.12em" }}
                    >
                      {item.role}
                    </span>
                  </cite>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
