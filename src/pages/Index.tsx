import { useState } from "react";
import SiteLayout from "@/components/site/SiteLayout";
import TestimonialsCarousel from "@/components/site/TestimonialsCarousel";
import StatsBand from "@/components/site/StatsBand";
import PractitionerCard from "@/components/site/PractitionerCard";
import ServiceAccordion from "@/components/site/ServiceAccordion";
import AnimatedHeading from "@/components/site/AnimatedHeading";
import FAQSection from "@/components/site/FAQSection";
import ServiceDetailsModal from "@/components/site/ServiceDetailsModal";
import Reveal from "@/components/site/Reveal";
import { ArrowRight, Phone } from "lucide-react";
import heroImage from "@/assets/hero-home.jpg";
import catMens from "@/assets/cat-mens.jpg";
import tileOnline from "@/assets/tile-online-coaching.jpg";
import tileRehab from "@/assets/tile-rehabilitation.jpg";
import tilePerformance from "@/assets/tile-performance.jpg";
import tileMassage from "@/assets/tile-sports-massage.jpg";

const tiles = [
  {
    title: "Online Coaching",
    img: tileOnline,
    desc: "Personal coaching delivered live via video — wherever you train.",
  },
  {
    title: "Rehabilitation",
    img: tileRehab,
    desc: "Structured exercise rehab guided by a registered biokineticist.",
  },
  {
    title: "Performance",
    img: tilePerformance,
    desc: "Strength, conditioning and movement built around your sport.",
  },
  {
    title: "Sports Massage",
    img: tileMassage,
    desc: "Targeted soft-tissue work that supports recovery and mobility.",
  },
];

const services = [
  { title: "Initial Assessment", description: "A complete evaluation of movement, posture, strength and mobility — the foundation of every BioPlex programme.", cta: "Learn more", href: "/services/initial-assessment" },
  { title: "Injury Rehabilitation", description: "Exercise-based recovery for back, knee, shoulder and ankle injuries — bridging medical care and full return to activity.", cta: "Learn more", href: "/services/injury-rehabilitation" },
  { title: "Personal Training & Clinical Fitness", description: "One-on-one training combining strength, mobility and conditioning with a clinical biokinetics approach.", cta: "Learn more", href: "/services/personal-training" },
  { title: "Injury Prevention & Mobility", description: "Targeted programmes that improve flexibility, correct imbalances and reduce risk of injury.", cta: "Learn more", href: "/services/injury-prevention" },
  { title: "Online Coaching", description: "Personalised online programmes with ongoing guidance, video check-ins and progress tracking.", cta: "Learn more", href: "/services/online-coaching" },
  { title: "Posture & Movement Correction", description: "Focused sessions to improve alignment, restore movement quality and reduce daily discomfort.", cta: "Learn more", href: "/services/posture-movement" },
  { title: "Sports Massage Therapy", description: "Hands-on treatment to release tension, support recovery and keep you moving freely between sessions.", cta: "Learn more", href: "/services/sports-massage" },
];

const Home = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <>
      <ServiceDetailsModal
        service={selectedService || ""}
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
      />
      <SiteLayout>
      {/* HERO */}
      <section className="relative w-full">
        <div className="relative h-screen min-h-[640px] w-full overflow-hidden">
          <img
            src={heroImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover scale-105 animate-float"
            style={{ animationDuration: "28s" }}
          />
          <div className="absolute inset-0 bg-forest-deep/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/60 via-transparent to-forest-deep/70" />

          <div className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-mint/10 blur-3xl animate-drift-slow" />
          <div className="absolute -bottom-40 -right-32 h-[24rem] w-[24rem] rounded-full bg-gold/8 blur-3xl animate-drift-medium" />

          <div className="relative z-10 h-full container-x flex flex-col justify-center pt-24">
            <div className="max-w-3xl mx-auto text-center">
              <span
                className="inline-flex items-center rounded-full border border-cream/15 bg-transparent px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-cream/70 mb-8 animate-fade-up"
                style={{ animationDelay: "0.1s" }}
              >
                Biokineticist-led care
              </span>
              <h1
                className="text-cream font-serif text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.05] animate-fade-up"
                style={{ animationDelay: "0.25s" }}
              >
                <span className="block">Movement</span>
                <span className="block italic font-light">is medicine.</span>
              </h1>
              <p
                className="mt-8 text-cream/75 text-[15px] md:text-base leading-relaxed animate-fade-up max-w-lg mx-auto"
                style={{ animationDelay: "0.55s" }}
              >
                Evidence-based assessment, rehabilitation and performance care — built around how your body actually moves.
              </p>
              <div
                className="mt-12 flex flex-wrap gap-3 animate-fade-up justify-center"
                style={{ animationDelay: "0.8s" }}
              >
                <a
                  href="/book"
                  className="btn-pill bg-cream text-forest hover:bg-cream-dark text-[13px] font-semibold"
                >
                  Book Now
                </a>
                <a
                  href="tel:+27813505949"
                  aria-label="Get in touch with BioPlex"
                  className="btn-pill border border-cream/20 bg-cream/5 text-cream/80 hover:bg-cream/15 hover:text-cream text-[13px] font-semibold"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Get in Touch
                </a>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-cream/50 text-[10px] uppercase tracking-[0.3em]">
            <span>Scroll</span>
            <span className="h-8 w-px bg-cream/25 animate-pulse" />
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="container-x py-24 md:py-32 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <Reveal>
          <h2 className="text-3xl md:text-[2.75rem] lg:text-5xl font-serif leading-[1.15]">
            Your body <span className="italic font-light text-foreground/50">is your most</span>
            <br />important investment, and it
            <br /><span className="italic font-light text-foreground/50">deserves more.</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <div className="space-y-6">
            <p className="text-[15px] text-muted-foreground leading-relaxed">
              Biokinetics is the science of movement — restoring function, preventing injury and unlocking lifelong
              performance through evidence-based exercise prescription, tailored entirely to you.
            </p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {[
                "Solo, biokineticist-led care at our Bloubergstrand studio",
                "Same-week appointments and ongoing programme support",
                "Individualised exercise prescription, measured and progressed",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-forest shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* CONNECTED CARE */}
      <section className="container-x py-24 md:py-32">
        <div className="max-w-2xl mb-14">
          <AnimatedHeading
            as="h2"
            className="text-3xl md:text-[2.75rem] lg:text-5xl leading-[1.15]"
            text="When it comes to movement,"
            trailing={<><br /><span className="italic shimmer-text">it's all connected</span></>}
          />
          <Reveal delay={300}>
            <p className="mt-6 text-muted-foreground text-[15px] max-w-md leading-relaxed">
              From the first assessment through to long-term programming, every step of your journey
              is delivered personally by Walter — keeping your care continuous, accountable and tailored.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {tiles.map((t, i) => (
            <Reveal key={t.title} delay={i * 120} variant="up">
              <button
                onClick={() => setSelectedService(t.title)}
                className="block w-full text-left h-full"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden group cursor-pointer hover-lift shadow-soft">
                  <img
                    src={t.img}
                    alt={t.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-[1200ms] ease-out"
                  />
                  {/* Premium readability overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/95 via-forest-deep/55 to-forest-deep/15" />
                  <div className="absolute inset-0 bg-forest-deep/15 group-hover:bg-forest-deep/0 transition-colors duration-500" />

                  <div className="absolute top-5 left-5">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-cream/70 font-medium">
                      0{i + 1}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 text-cream">
                    <h3 className="text-xl md:text-2xl font-serif mb-2 drop-shadow-sm">
                      {t.title}
                    </h3>
                    <p className="text-[13px] text-cream/85 leading-relaxed mb-3 max-w-[90%]">
                      {t.desc}
                    </p>
                    <div className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.15em] text-cream/90 font-medium">
                      Learn more
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SERVICES ACCORDION */}
      <section className="container-x py-16 md:py-20">
        <div className="mb-10">
          <h2 className="text-3xl md:text-[2.75rem] font-serif max-w-3xl leading-[1.15]">
            <span className="text-foreground/35">Discover</span> our specialist
            <br />services <span className="italic">at a glance</span>
          </h2>
        </div>
        <ServiceAccordion items={services} variant="dark" />
      </section>

      {/* SECTION BREAK CTA */}
      <section className="container-x py-16 md:py-20">
        <div className="bg-forest text-cream rounded-2xl p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="text-2xl md:text-3xl font-serif">
              Start your <span className="italic">recovery</span> today
            </h3>
            <p className="mt-2 text-cream/65 text-[15px] max-w-md leading-relaxed">
              Book your assessment and take the first step toward better movement.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 justify-center shrink-0">
            <a href="/book" className="btn-pill bg-cream text-forest hover:bg-cream-dark font-semibold text-[13px]">
              Book Now
            </a>
            <a href="tel:+27813505949" aria-label="Get in touch with BioPlex" className="btn-pill border border-cream/20 text-cream/80 hover:bg-cream/15 hover:text-cream font-semibold text-[13px]">
              <Phone className="h-3.5 w-3.5" />
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* STUDIO */}
      <section className="container-x py-24 md:py-32">
        <h2 className="text-center text-3xl md:text-[2.75rem] font-serif mb-14 leading-[1.15]">
          One Practitioner. <span className="italic">One Studio.</span>
        </h2>

        <div className="bg-forest text-cream rounded-2xl overflow-hidden grid md:grid-cols-2">
          <img src={catMens} alt="BioPlex Bloubergstrand private studio" loading="lazy" className="h-full w-full object-cover min-h-[280px]" />
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.15em] text-cream/50 mb-3">Our Studio</p>
            <h3 className="text-2xl md:text-3xl font-serif mb-4">Bloubergstrand</h3>
            <p className="text-cream/65 text-sm leading-relaxed mb-8">
              A premium private biokinetics studio in Bloubergstrand — every assessment,
              rehabilitation and performance session delivered personally by Walter.
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm mb-8">
              <div>
                <p className="text-cream/40 text-[11px] uppercase tracking-[0.12em] mb-1.5">Address</p>
                <p className="text-cream/85">Bloubergstrand, Cape Town<br />South Africa, 7441</p>
              </div>
              <div>
                <p className="text-cream/40 text-[11px] uppercase tracking-[0.12em] mb-1.5">Hours</p>
                <p className="text-cream/85">Mon–Fri 6am–7pm<br />Sat 8am–1pm<br />Sun Closed</p>
              </div>
            </div>
            <a href="/book" className="btn-pill bg-cream text-forest hover:bg-cream-dark self-start font-semibold text-[13px]">
              Book a session
            </a>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="container-x py-16 md:py-20">
        <StatsBand />
      </section>

      {/* PRACTITIONER */}
      <PractitionerCard />

      {/* CORPORATE CTA */}
      <section className="container-x py-16 md:py-20">
        <Reveal delay={150}>
          <div className="bg-forest text-cream rounded-2xl p-8 md:p-12 hover-lift h-full">
            <p className="text-[11px] uppercase tracking-[0.15em] mb-3 text-cream/50">Corporate Wellness</p>
            <h3 className="text-2xl md:text-3xl font-serif mb-4">
              Move better at <span className="italic">work</span>
            </h3>
            <p className="text-cream/65 mb-8 max-w-md text-[15px] leading-relaxed">
              Bespoke biokinetic wellness programmes — posture, movement screening and conditioning —
              designed around your organisation's goals.
            </p>
            <a href="/contact" className="btn-pill bg-cream text-forest hover:bg-cream-dark text-[13px]">
              Enquire now
            </a>
          </div>
        </Reveal>
      </section>

      {/* TESTIMONIALS */}
      <TestimonialsCarousel />

      {/* FAQ */}
      <FAQSection />
    </SiteLayout>
    </>
  );
};

export default Home;
