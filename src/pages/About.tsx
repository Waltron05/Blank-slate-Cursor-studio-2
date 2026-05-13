import SiteLayout from "@/components/site/SiteLayout";
import VideoHero from "@/components/site/VideoHero";

import StatsBand from "@/components/site/StatsBand";
import PractitionerCard from "@/components/site/PractitionerCard";
import Reveal from "@/components/site/Reveal";
import { Play } from "lucide-react";
import { Link } from "react-router-dom";
import heroVideo from "@/assets/hero-about.mp4.asset.json";
import heroPoster from "@/assets/hero-about.jpg";
// Premium home studio hero image from Pexels
import treatment from "@/assets/cat-womens.jpg";
import runners from "@/assets/cat-running.jpg";

const About = () => {
  return (
    <SiteLayout>
      <VideoHero
        videoSrc={heroVideo.url}
        posterSrc={heroPoster}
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
            Meet Walter Garner
          </Link>
          <Link to="/contact" className="flex-1 px-5 py-2.5 text-[13px] rounded-full hover:bg-cream-dark transition-colors text-center md:text-left">
            Contact the studio
          </Link>
          <Link to="/book" className="btn-pill bg-forest text-cream hover:bg-forest-deep text-[13px] w-full md:w-auto">Book</Link>
        </div>
      </div>

      {/* Mission */}
      <section className="container-x py-24 md:py-32">
        <Reveal>
          <div className="bg-forest text-cream rounded-2xl p-8 md:p-14 grid md:grid-cols-2 gap-10 items-center">
            <img src={treatment} alt="Biokineticist with client" loading="lazy" className="rounded-xl aspect-[4/5] object-cover w-full" />
            <div>
              <h2 className="text-2xl md:text-[2.5rem] font-serif leading-[1.2] mb-6">
                At BioPlex, <span className="italic">we believe intelligent movement is one of the most powerful tools</span> for long-term health, rehabilitation and performance.
              </h2>
              <p className="text-cream/65 mb-5 leading-relaxed text-[15px]">
                Led by Walter Garner, a registered Biokineticist with a background in Human Movement Science
                and Orthopaedic Rehabilitation, BioPlex combines evidence-based rehabilitation, movement
                analysis and personalised exercise therapy to help clients move better, recover stronger and
                perform with confidence.
              </p>
              <p className="text-cream/65 mb-8 leading-relaxed text-[15px]">
                With experience across rehabilitation, posture restoration, chronic disease management and
                performance-focused conditioning, every program is designed around the individual — not a
                one-size-fits-all approach.
              </p>
              <Link to="/book" className="btn-pill bg-cream text-forest hover:bg-cream-dark text-[13px]">Make a booking</Link>
            </div>
          </div>
        </Reveal>
      </section>


      {/* BioPlex Experience video */}
      <section className="container-x py-24 md:py-32">
        <h2 className="text-center text-3xl md:text-[2.75rem] font-serif mb-12 leading-[1.15]">
          The <span className="italic">BioPlex Experience</span> Overview
        </h2>
        <div className="relative rounded-2xl overflow-hidden aspect-video bg-forest group cursor-pointer">
          <img src={runners} alt="BioPlex experience" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-75 group-hover:opacity-85 transition-opacity duration-500" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-16 w-16 rounded-full bg-cream/90 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <Play className="h-6 w-6 text-forest fill-forest ml-0.5" />
            </div>
          </div>
        </div>
      </section>

      {/* Origin */}
      <section className="container-x py-16 md:py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-5 text-muted-foreground leading-relaxed text-[15px]">
          <p>
            Every BioPlex journey begins with a detailed biomechanical and movement assessment to better
            understand how your body moves, compensates and performs.
          </p>
          <p>
            From injury rehabilitation and pain management to posture correction, mobility development and
            long-term physical performance, each program is carefully tailored to your body, lifestyle and goals.
          </p>
          <p>
            Walter works closely with evidence-based rehabilitation principles to create structured, progressive
            exercise programs that support recovery, improve movement efficiency and build long-term resilience.
          </p>
        </div>
        <img src={runners} alt="People moving outdoors" loading="lazy" className="rounded-xl aspect-[4/3] object-cover w-full" />
      </section>

      {/* Stats */}
      <section className="container-x py-16 md:py-20">
        <StatsBand />
      </section>

      {/* Tagline */}
      <section className="container-x py-16 md:py-20">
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
