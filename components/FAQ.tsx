import Reveal from "@/components/Reveal";
import { faq, site } from "@/lib/content";
import { Plus } from "@/components/icons";

/**
 * FAQ — native <details>/<summary> accordion (fully keyboard-accessible).
 * The "+" indicator rotates to an "×" when its <details> is open.
 */
export default function FAQ() {
  return (
    <section id="faq" className="section bg-paper text-ink">
      <div className="container-edge">
        <Reveal delay={0}>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(28px, 4.4vw, 48px)", letterSpacing: "-0.03em" }}
          >
            {faq.headline}
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-4 text-ink-dim" style={{ fontSize: "16px" }}>
            Still curious? Email{" "}
            <a href={`mailto:${site.email}`} className="text-cobalt underline underline-offset-2">
              {site.email}
            </a>{" "}
            and a human answers.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-10 max-w-3xl">
            {faq.items.map((item, i) => (
              <details
                key={item.q}
                className="group border-t border-[rgba(10,10,10,0.1)]"
                style={i === faq.items.length - 1 ? { borderBottom: "1px solid rgba(10,10,10,0.1)" } : undefined}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 transition-colors duration-200 hover:text-cobalt [&::-webkit-details-marker]:hidden">
                  <span className="font-display" style={{ fontSize: "clamp(18px, 2.2vw, 24px)", letterSpacing: "-0.01em" }}>
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex shrink-0 items-center justify-center rounded-full border border-[rgba(10,10,10,0.16)] text-ink-dim transition-transform duration-300 ease-out group-open:rotate-45 group-open:border-cobalt group-open:text-cobalt"
                    style={{ width: 34, height: 34 }}
                  >
                    <Plus width={16} height={16} />
                  </span>
                </summary>
                <div className="pb-6 text-ink-dim" style={{ maxWidth: 720, fontSize: "16px", lineHeight: 1.7 }}>
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
