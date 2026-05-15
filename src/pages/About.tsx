import SiteLayout from "@/components/site/SiteLayout";
import PageHero from "@/components/site/PageHero";

import StatsBand from "@/components/site/StatsBand";
import PractitionerCard from "@/components/site/PractitionerCard";
import Reveal from "@/components/site/Reveal";
import { Link } from "react-router-dom";
import heroPoster from "@/assets/hero-about-studio.jpg";

const About = () => {
  return (
    <SiteLayout>
      <PageHero
        image={heroPoster}
        height="tall"
        eyebrow="About BioPlex"
        title={<>A <span className="italic">quieter</span> kind of studio.</>}
        description="Evidence-based biokinetics and human movement science — helping clients move better, recover stronger and perform with confidence."
      />

      {/* Booking strip */}
      <div className="container-x -mt-10 relative z-10">
        <div className="bg-card border border-border/40 shadow-soft rounded-full p-1.5 flex flex-wrap md:flex-nowrap items-center gap-1.5">
          <Link to="/services" className="flex-1 px-5 py-2.5 text-[13px] rounded-full hover:bg-cream-dark transition-colors text-center md:text-left">
            Browse services
          </Link>
          <Link to="/about" className="flex-1 px-5 py-2.5 text-[13px] rounded-full hover:bg-cream-dark transition-colors text-center md:text-left">
            Meet the biokineticist
          </Link>
          <Link to="/contact" className="flex-1 px-5 py-2.5 text-[13px] rounded-full hover:bg-cream-dark transition-colors text-center md:text-left">
            Contact the studio
          </Link>
          <Link to="/book" className="btn-pill bg-forest text-cream hover:bg-forest-deep text-[13px] w-full md:w-auto">Book</Link>
        </div>
      </div>

      {/* Mission */}
      <section className="container-x py-20 md:py-24">
        <Reveal>
          <div className="bg-forest text-cream rounded-2xl p-8 md:p-14 grid md:grid-cols-2 gap-10 items-stretch">
            <img src="https://images.pexels.com/photos/20860619/pexels-photo-20860619.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Biokineticist assisting client with rehabilitation" loading="lazy" className="rounded-xl w-full h-full object-cover" />
            <div className="flex flex-col justify-center">
              <h2 className="text-2xl md:text-[2.5rem] font-serif leading-[1.2] mb-6 text-cream">
                At BioPlex, <span className="italic text-cream/95">we believe intelligent movement is one of the most powerful tools</span> for long-term health, rehabilitation and performance.
              </h2>
              <p className="text-cream/80 mb-4 leading-relaxed text-[15px]">
                Led by a registered Biokineticist with a background in Human Movement Science
                and Orthopaedic Rehabilitation, BioPlex combines evidence-based rehabilitation, movement
                analysis and personalised exercise therapy to help clients move better, recover stronger and
                perform with confidence.
              </p>
              <p className="text-cream/80 mb-4 leading-relaxed text-[15px]">
                Biokinetics uses exercise as medicine — targeting the root causes of pain and dysfunction
                rather than just managing symptoms. Whether you're dealing with chronic lower back pain,
                recovering from knee or shoulder surgery, or struggling with postural decline from years of
                desk work, a structured exercise programme can restore the strength, mobility and control
                your body needs to function without compensation.
              </p>
              <p className="text-cream/80 mb-4 leading-relaxed text-[15px]">
                For athletes and active individuals, biokinetics bridges the gap between injury and full
                return to sport. We rebuild the physical qualities that matter most — power, endurance,
                movement efficiency and tissue resilience — so you return not just recovered, but better
                prepared than before.
              </p>
              <p className="text-cream/80 mb-6 leading-relaxed text-[15px]">
                Beyond rehabilitation, biokinetics plays a vital role in injury prevention, posture correction,
                biomechanical efficiency and long-term wellness. By identifying movement limitations and
                muscular imbalances before they become injuries, we help you build a body that moves well,
                ages well, and performs at its best for the long haul.
              </p>
              <Link to="/book" className="btn-pill bg-cream text-forest hover:bg-cream-dark text-[13px] self-start">Make a booking</Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* BioPlex Experience video */}
      <section className="container-x py-20 md:py-24">
        <h2 className="text-center text-3xl md:text-[2.75rem] font-serif mb-8 leading-[1.15]">
          The <span className="italic">BioPlex Experience</span> Overview
        </h2>
        <div className="relative rounded-2xl overflow-hidden aspect-video bg-forest">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            poster="https://images.pexels.com/photos/14440147/pexels-photo-14440147.jpeg?auto=compress&cs=tinysrgb&w=800"
          >
            <source src="https://videos.pexels.com/video-files/34292928/14527940_1440_2560_24fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-forest-deep/20" />
        </div>
      </section>

      {/* Origin */}
      <section className="container-x py-20 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-4 text-muted-foreground leading-relaxed text-[15px]">
          <p>
            Every BioPlex journey begins with a detailed biomechanical and movement assessment to better
            understand how your body moves, compensates and performs.
          </p>
          <p>
            From injury rehabilitation and pain management to posture correction, mobility development and
            long-term physical performance, each programme is carefully tailored to your body, lifestyle and goals.
          </p>
          <p>
            Our biokineticist works closely with evidence-based rehabilitation principles to create structured, progressive
            exercise programmes that support recovery, improve movement efficiency and build long-term resilience.
          </p>
          <p>
            With a long-standing personal background in athletics and track, our movement specialist brings a runner's
            understanding to every gait analysis and biomechanics assessment. A deep interest in 5km and 10km
            performance, combined with clinical training in running biomechanics, means we can identify the
            subtle movement patterns that contribute to inefficiency, overload and recurring injury — and
            build targeted interventions that improve both performance and durability.
          </p>
          <p>
            Whether you're a competitive runner looking to shave minutes off your time, a recreational jogger
            dealing with recurring niggles, or someone returning to running after injury, our approach
            combines running gait analysis, posture and technique assessment, and progressive loading to help
            you run with more efficiency and less risk.
          </p>
        </div>
        <img src="https://images.pexels.com/photos/5646004/pexels-photo-5646004.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Running gait analysis and biomechanics assessment" loading="lazy" className="rounded-xl aspect-[4/3] object-cover w-full" />
      </section>

      {/* Stats */}
      <section className="container-x py-14 md:py-16">
        <StatsBand />
      </section>

      {/* Tagline */}
      <section className="container-x py-14 md:py-16">
        <h2 className="text-4xl md:text-6xl font-serif text-foreground/10 leading-tight">
          Intelligent movement.
          <br />
          <span className="italic">Individual results.</span>
        </h2>
      </section>

      <PractitionerCard />
    </SiteLayout>
  );
};

export default About;
