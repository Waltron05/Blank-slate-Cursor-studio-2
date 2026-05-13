import { ReactNode } from "react";

type Props = {
  videoSrc: string;
  posterSrc?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  align?: "center" | "left";
  height?: "full" | "tall" | "short";
};

const heightClass: Record<NonNullable<Props["height"]>, string> = {
  full: "h-screen min-h-[640px]",
  tall: "h-[80vh] min-h-[560px]",
  short: "h-[65vh] min-h-[460px]",
};

const VideoHero = ({
  videoSrc,
  posterSrc,
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref = "#",
  secondaryLabel,
  secondaryHref = "#",
  align = "center",
  height = "full",
}: Props) => {
  return (
    <section className="relative w-full">
      <div className={`relative w-full overflow-hidden ${heightClass[height]}`}>
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />

        {/* readability overlays */}
        <div className="absolute inset-0 bg-forest-deep/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-transparent to-forest-deep/80" />

        {/* drifting glows for premium feel */}
        <div className="absolute -top-32 -left-32 h-[36rem] w-[36rem] rounded-full bg-mint/15 blur-3xl animate-drift-slow" />
        <div className="absolute -bottom-40 -right-32 h-[32rem] w-[32rem] rounded-full bg-gold/10 blur-3xl animate-drift-medium" />

        <div className="relative z-10 h-full container-x flex flex-col justify-center pt-24">
          <div className={`max-w-4xl ${align === "center" ? "mx-auto text-center" : ""}`}>
            {eyebrow && (
              <span
                className="pill bg-cream/10 border-cream/20 text-cream/90 mb-6 animate-fade-up"
                style={{ animationDelay: "0.1s" }}
              >
                {eyebrow}
              </span>
            )}
            <h1
              className="text-cream font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.02] animate-fade-up"
              style={{ animationDelay: "0.25s" }}
            >
              {title}
            </h1>
            {description && (
              <p
                className={`mt-6 text-cream/85 text-base md:text-lg leading-relaxed animate-fade-up max-w-2xl ${
                  align === "center" ? "mx-auto" : ""
                }`}
                style={{ animationDelay: "0.55s" }}
              >
                {description}
              </p>
            )}
            {(ctaLabel || secondaryLabel) && (
              <div
                className={`mt-10 flex flex-wrap gap-3 animate-fade-up ${
                  align === "center" ? "justify-center" : ""
                }`}
                style={{ animationDelay: "0.8s" }}
              >
                {ctaLabel && (
                  <a
                    href={ctaHref}
                    className="btn-pill bg-cream text-forest hover:bg-cream-dark hover:scale-105 text-sm md:text-base px-6 py-3"
                  >
                    {ctaLabel}
                  </a>
                )}
                {secondaryLabel && (
                  <a
                    href={secondaryHref}
                    className="btn-pill border border-cream/30 bg-cream/10 text-cream hover:bg-cream hover:text-forest text-sm md:text-base px-6 py-3"
                  >
                    {secondaryLabel}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* scroll cue */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-cream/70 text-[10px] uppercase tracking-[0.3em]">
          <span>Scroll</span>
          <span className="h-10 w-px bg-cream/40 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default VideoHero;
