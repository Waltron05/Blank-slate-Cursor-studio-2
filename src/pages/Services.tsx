import SiteLayout from "@/components/site/SiteLayout";
import VideoHero from "@/components/site/VideoHero";
import Reveal from "@/components/site/Reveal";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import heroVideo from "@/assets/hero-services.mp4.asset.json";
import heroPoster from "@/assets/hero-services.jpg";

import { services } from "@/data/services";

const Services = () => {
  return (
    <SiteLayout>
      <VideoHero
        videoSrc={heroVideo.url}
        posterSrc={heroPoster}
        height="short"
        eyebrow="Services"
        title={<>When it comes to movement,<br /><span className="italic">it's all connected</span></>}
        description="From elite athletes to weekend movers — our integrated biokinetic services are designed around how you move."
        ctaLabel="Book Now"
        ctaHref="/book"
        secondaryLabel="Get in Touch"
        secondaryHref="tel:+27813505949"
      />

      <section className="container-x py-20 md:py-28">
        <div className="mb-12 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-serif">
            <span className="text-foreground/40">Discover</span> how we ensure you get the care
            you need through <span className="italic">our Specialist Services</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60}>
              <div className="group rounded-3xl overflow-hidden bg-cream-dark hover-lift h-full flex flex-col">
                <Link to={`/services/${s.slug}`} className="block">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-forest-deep/0 group-hover:bg-forest-deep/30 transition-colors duration-500" />
                  <span className="absolute top-4 right-4 h-10 w-10 rounded-full bg-cream/90 text-forest flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                  </div>
                </Link>
                <div className="p-6 md:p-7 flex-1 flex flex-col">
                  <h3 className="font-serif text-xl md:text-2xl mb-2">{s.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed flex-1">
                    {s.shortDescription}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <Link
                      to="/book"
                      className="btn-pill bg-forest text-cream hover:bg-forest-deep text-xs font-semibold"
                    >
                      Book Now
                    </Link>
                    <Link
                      to={`/services/${s.slug}`}
                      className="btn-pill border border-foreground/20 text-foreground hover:bg-foreground hover:text-background text-xs font-semibold"
                    >
                      Learn more
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

    </SiteLayout>
  );
};

export default Services;
