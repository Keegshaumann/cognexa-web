import Image from "next/image";
import Reveal from "@/components/Reveal";
import { hero, trustedAvatars } from "@/lib/content";

/**
 * TrustedBy — slim inline strip embedded inside the Hero blue area.
 * Renders an overlapping avatar cluster followed by the trusted label.
 * No <section> / container: it inherits the hero background.
 */
export default function TrustedBy() {
  return (
    <Reveal
      delay={240}
      className="flex flex-wrap items-center gap-4"
    >
      <div className="flex items-center">
        {trustedAvatars.map((src, i) => (
          <span
            key={src}
            className="inline-flex overflow-hidden rounded-full bg-brand-deep"
            style={{
              width: 44,
              height: 44,
              marginLeft: i === 0 ? 0 : -12,
              boxShadow: "0 0 0 2px #ffffff",
              zIndex: trustedAvatars.length - i,
            }}
          >
            <Image
              src={src}
              alt="Cognexa client"
              width={44}
              height={44}
              className="h-full w-full"
              style={{ objectFit: "cover", borderRadius: "50%" }}
            />
          </span>
        ))}
      </div>
      <span
        className="font-mono text-mist-dim"
        style={{ fontSize: 12, letterSpacing: "0.04em" }}
      >
        {hero.trustedLabel}
      </span>
    </Reveal>
  );
}
