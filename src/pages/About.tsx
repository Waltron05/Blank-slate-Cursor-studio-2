import SiteLayout from "@/components/site/SiteLayout";
import PageHero from "@/components/site/PageHero";
import StatsBand from "@/components/site/StatsBand";
import Reveal from "@/components/site/Reveal";
import { Link } from "react-router-dom";
import heroPoster from "@/assets/hero-about-studio.jpg";
import walterImg from "@/assets/Screenshot_(435)1_(2).png";

const credentials = [
  "BA Honours in Biokinetics: Orthopaedic Rehabilitation",
  "BA in Human Movement Science",
  "Registered HPCSA",
  "Member of BASA",
  "13+ years Movement & Performance Coaching",
  "Advanced Posture Restoration Certified",
  "First Aid and CPR Certified",
];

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

      {/* Walter Garner — Centered Profile & Story */}
      <section className="container-x py-20 md:py-24">
        <Reveal>
          <div className="bg-forest/5 border border-forest/10 rounded-3xl p-8 md:p-12 lg:p-16 shadow-soft">
            <div className="max-w-2xl mx-auto text-center">
              <div className="mx-auto mb-8 h-52 w-52 md:h-60 md:w-60 rounded-2xl overflow-hidden ring-2 ring-mint-light/50 shadow-md">
                <img
                  src={walterImg}
                  alt="Walter Garner — Biokineticist & Movement Specialist"
                  className="h-full w-full object-cover"
                />
              </div>

              <h2 className="font-serif text-3xl md:text-4xl mb-2">Walter Garner</h2>
              <p className="text-forest font-medium text-sm uppercase tracking-[0.12em] mb-8">Biokineticist & Movement Specialist</p>

              <div className="flex flex-wrap justify-center gap-2.5 mb-10">
                {credentials.map((c) => (
                  <span
                    key={c}
                    className="pill bg-mint/15 border border-mint/30 text-forest text-[10px] md:text-[11px] font-medium"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="max-w-2xl mx-auto space-y-5 text-foreground/80 leading-[1.8] text-[15px]">
              <p>
                Walter didn't arrive at biokinetics by accident. Growing up with a deep passion for sport and the human body, he spent over a decade working as a sport scientist, personal trainer and human movement science specialist before completing his BA Honours in Biokinetics with a specialisation in Orthopaedic Rehabilitation. That 13-year foundation in movement, performance and coaching gave him something most clinicians don't have — a real understanding of what it feels like to train hard, get injured, and need to come back stronger.
              </p>
              <p>
                What drives Walter is simple: he believes that intelligent, evidence-based movement is one of the most powerful medicines available. He has personally guided rehabilitation programs for over 160 patients, achieving measurable improvements in mobility and strength — and a 90% patient satisfaction rate. Whether he is working with someone recovering from ACL surgery, managing a chronic condition like diabetes or cardiovascular disease, or helping an athlete return to peak performance, Walter brings the same level of care, precision and commitment to every session.
              </p>
              <p>
                Walter has a particular passion for working with people who feel let down by generic gym programs or who have been told to 'just rest' after an injury. He works closely with physicians, physiotherapists and other healthcare professionals to make sure every client receives comprehensive, connected care — not an isolated session. His clients range from desk-bound professionals dealing with chronic back pain, to competitive athletes, to patients managing long-term conditions through exercise as medicine.
              </p>

              <div className="pt-4 text-center">
                <Link to="/book" className="btn-pill bg-forest text-cream hover:bg-forest-deep text-[13px] font-semibold">
                  Book a session with Walter
                </Link>
              </div>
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
      <section className="container-x py-20 md:py-24">
        <Reveal>
          <div className="bg-forest/5 border border-forest/10 rounded-3xl p-8 md:p-12 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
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
              <img src="https://images.pexels.com/photos/3808517/pexels-photo-3808517.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Biomechanical and movement assessment analysis" loading="lazy" className="rounded-2xl aspect-[4/3] object-cover w-full shadow-md" />
            </div>
          </div>
        </Reveal>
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
    </SiteLayout>
  );
};

export default About;
