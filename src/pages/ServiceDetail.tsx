import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import Reveal from "@/components/site/Reveal";
import { getServiceBySlug, services } from "@/data/services";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return (
      <SiteLayout>
        <section className="container-x py-32 text-center">
          <h1 className="font-serif text-4xl mb-4">Service not found</h1>
          <Link to="/services" className="story-link text-forest">Back to services</Link>
        </section>
      </SiteLayout>
    );
  }

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative w-full">
        <div className="relative h-[55vh] min-h-[420px] w-full overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="absolute inset-0 h-full w-full object-cover scale-110 animate-float"
            style={{ animationDuration: "22s" }}
          />
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="absolute inset-0 bg-forest-deep/40" />
          <div className="relative z-10 h-full container-x flex flex-col justify-end pb-14 pt-24">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-cream/85 hover:text-cream text-sm mb-6 animate-fade-up"
            >
              <ArrowLeft className="h-4 w-4" /> All services
            </Link>
            <span className="pill bg-cream/10 border-cream/20 text-cream/90 mb-4 w-fit">Service</span>
            <h1 className="text-cream font-serif leading-[1.05] text-5xl md:text-7xl max-w-4xl">
              {service.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="container-x py-20 md:py-28 grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <Reveal>
            <p className="text-xl md:text-2xl font-serif italic text-foreground/80 leading-snug">
              {service.shortDescription}
            </p>
          </Reveal>
          {service.longDescription.map((p, i) => (
            <Reveal key={i} delay={i * 80}>
              <p className="text-base md:text-lg leading-relaxed text-foreground/85">{p}</p>
            </Reveal>
          ))}

          <Reveal>
            <div className="mt-10">
              <h2 className="font-serif text-2xl md:text-3xl mb-3">Who it's for</h2>
              <p className="text-foreground/85 leading-relaxed">{service.forWho}</p>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-10">
              <h2 className="font-serif text-2xl md:text-3xl mb-4">Example scenarios</h2>
              <ul className="space-y-2">
                {service.scenarios.map((s) => (
                  <li key={s} className="flex gap-3 text-foreground/85">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-forest shrink-0" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-28 space-y-6">
            <Reveal>
              <div className="rounded-3xl bg-forest text-cream p-8">
                <h3 className="font-serif text-2xl mb-5">Key benefits</h3>
                <ul className="space-y-3">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex gap-3 text-cream/90 text-sm leading-relaxed">
                      <Check className="h-4 w-4 mt-1 text-mint shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/book"
                  className="btn-pill bg-cream text-forest hover:bg-cream-dark mt-7 w-full"
                >
                  Book a Session
                </Link>
              </div>
            </Reveal>
            <Reveal>
              <div className="rounded-3xl bg-mint-light p-8">
                <h3 className="font-serif text-xl mb-2">Not sure where to start?</h3>
                <p className="text-sm text-foreground/80 mb-5">
                  Begin with an Initial Assessment and we'll guide you to the right plan.
                </p>
                <Link to="/services/initial-assessment" className="story-link text-forest text-sm">
                  Learn about assessments
                </Link>
              </div>
            </Reveal>
          </div>
        </aside>
      </section>

      {/* Related services */}
      <section className="container-x pb-24">
        <h2 className="font-serif text-3xl md:text-4xl mb-8">
          <span className="text-foreground/40">Other</span> <span className="italic">services</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {related.map((r) => (
            <Link
              key={r.slug}
              to={`/services/${r.slug}`}
              className="group block rounded-3xl overflow-hidden bg-cream-dark hover-lift"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={r.image}
                  alt={r.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-forest-deep/0 group-hover:bg-forest-deep/25 transition-colors duration-500" />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl">{r.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
};

export default ServiceDetail;
