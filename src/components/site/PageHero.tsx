import { ReactNode } from "react";

type Props = {
  image: string;
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  height?: "tall" | "short";
};

const PageHero = ({ image, eyebrow, title, description, align = "center", height = "tall" }: Props) => {
  return (
    <section className="relative w-full">
      <div className={`relative ${height === "tall" ? "h-[70vh] min-h-[520px]" : "h-[50vh] min-h-[380px]"} w-full overflow-hidden`}>
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover scale-110 animate-float"
          style={{ animationDuration: "22s" }}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-forest-deep/30" />

        {/* drifting glows */}
        <div className="absolute -top-32 -right-32 h-[36rem] w-[36rem] rounded-full bg-mint/15 blur-3xl animate-drift-slow" />
        <div className="absolute -bottom-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-gold/10 blur-3xl animate-drift-medium" />

        <div className="relative z-10 h-full container-x flex flex-col justify-center pt-20">
          <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
            {eyebrow && (
              <span
                className="pill bg-cream/10 border-cream/20 text-cream/90 mb-5 animate-fade-up"
                style={{ animationDelay: "0.1s" }}
              >
                {eyebrow}
              </span>
            )}
            <h1
              className="text-cream text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.05] animate-fade-up"
              style={{ animationDelay: "0.25s" }}
            >
              {title}
            </h1>
            {description && (
              <p
                className="mt-6 text-cream/85 text-base md:text-lg max-w-xl mx-auto leading-relaxed animate-fade-up"
                style={{ animationDelay: "0.55s" }}
              >
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;
