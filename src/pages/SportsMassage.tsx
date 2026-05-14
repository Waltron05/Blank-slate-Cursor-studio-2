import { Link } from "react-router-dom";
import { Check, Phone } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import Reveal from "@/components/site/Reveal";
import PageHero from "@/components/site/PageHero";
import heroImg from "@/assets/tile-sports-massage.jpg";

const includes = [
  "Professional sports massage treatment",
  "Muscle tension and soreness relief",
  "Recovery and injury prevention",
  "Post-training recovery sessions",
  "Mobility and flexibility work",
];

const process = [
  "Consultation about your needs and history",
  "Assessment of muscle tension and movement",
  "Targeted massage and soft tissue work",
  "Recovery and mobility techniques",
  "Recommendations for ongoing care",
];

const benefits = [
  "Reduced muscle tension and soreness",
  "Improved recovery post-training",
  "Enhanced flexibility and range of motion",
  "Injury prevention through tissue care",
  "Improved circulation and blood flow",
];

const forWhom =
  "Athletes, fitness enthusiasts, people with muscle tension, or anyone needing professional recovery and mobility support";

const outcomes =
  "Better muscle recovery, improved mobility, reduced pain and tension, and faster return to training";

const personalized =
  "Each massage is tailored to your specific needs, problem areas, and recovery goals. Our biokineticist adapts the approach based on your feedback.";

const SportsMassage = () => (
  <SiteLayout>
    <PageHero
      image={heroImg}
      eyebrow="Our Services"
      title={
        <>
          Sports Massage <span className="italic">Therapy</span>
        </>
      }
      description="Targeted soft-tissue work that supports recovery and mobility."
      align="left"
    />

    <section className="container-x py-20 md:py-28 grid lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2 space-y-8">
        <Reveal>
          <p className="text-xl md:text-2xl font-serif italic text-foreground/80 leading-snug">
            Sports massage is a powerful complement to active rehabilitation and training. Targeted
            soft-tissue work releases tension, improves circulation, and supports the body's recovery
            process.
          </p>
        </Reveal>

        <Reveal>
          <p className="text-base md:text-lg leading-relaxed text-foreground/85">
            Each session is tailored to what your body needs that day — whether that's deep work on tight
            calves before a race, or a flushing session after a heavy training week. We integrate massage
            into broader treatment plans where appropriate, helping clients move more freely between
            sessions and respond better to their exercise programmes.
          </p>
        </Reveal>

        <Reveal>
          <p className="text-base md:text-lg leading-relaxed text-foreground/85">
            It's hands-on care with a clear purpose: reducing tightness, supporting recovery, and keeping
            you performing at your best. When combined with structured exercise prescription, massage
            becomes more than a feel-good treatment — it becomes a strategic part of your overall
            performance and rehabilitation plan.
          </p>
        </Reveal>

        <Reveal>
          <div>
            <h2 className="font-serif text-2xl md:text-3xl mb-5">What's Included</h2>
            <ul className="space-y-3">
              {includes.map((item) => (
                <li key={item} className="flex gap-3 text-foreground/85">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-forest shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <div>
            <h2 className="font-serif text-2xl md:text-3xl mb-5">How It Works</h2>
            <ol className="space-y-3">
              {process.map((step, i) => (
                <li key={i} className="flex gap-3 text-foreground/85">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest text-cream text-xs font-semibold shrink-0">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <Reveal>
          <div>
            <h2 className="font-serif text-2xl md:text-3xl mb-3">Who This Is For</h2>
            <p className="text-foreground/85 leading-relaxed">{forWhom}</p>
          </div>
        </Reveal>

        <Reveal>
          <div>
            <h2 className="font-serif text-2xl md:text-3xl mb-3">Expected Outcomes</h2>
            <p className="text-foreground/85 leading-relaxed">{outcomes}</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="bg-mint-light/30 border border-mint/20 rounded-xl p-6">
            <p className="text-foreground/75 leading-relaxed">
              <span className="font-semibold text-forest">Personalised Approach: </span>
              {personalized}
            </p>
          </div>
        </Reveal>
      </div>

      {/* Sidebar */}
      <aside className="lg:col-span-1">
        <div className="sticky top-28 space-y-6">
          <Reveal>
            <div className="rounded-3xl bg-forest text-cream p-8">
              <h3 className="font-serif text-2xl mb-5">Key Benefits</h3>
              <ul className="space-y-3">
                {benefits.map((b) => (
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

    {/* Bottom CTA */}
    <section className="container-x pb-24">
      <div className="bg-forest text-cream rounded-3xl p-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6 text-center md:text-left">
        <div>
          <h3 className="text-3xl md:text-4xl font-serif">
            Recover <span className="italic">faster</span>
          </h3>
          <p className="mt-2 text-cream/75 max-w-xl">
            Book a sports massage session and give your body the recovery it deserves.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            to="/book"
            className="btn-pill bg-cream text-forest hover:bg-cream-dark font-semibold"
          >
            Book Now
          </Link>
          <a
            href="tel:+27813505949"
            className="btn-pill border border-cream/30 text-cream hover:bg-cream hover:text-forest font-semibold"
          >
            <Phone className="h-3.5 w-3.5" />
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  </SiteLayout>
);

export default SportsMassage;
