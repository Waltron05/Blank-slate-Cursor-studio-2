import { Link } from "react-router-dom";
import { ArrowUpRight, Award, Stethoscope } from "lucide-react";
import Reveal from "./Reveal";
import practitionerImg from "@/assets/team-1.jpg";

const credentials = [
  "BA Honours in Biokinetics — Orthopaedic Rehabilitation",
  "BA Human Movement Science",
  "Registered with HPCSA",
  "BASA Member",
  "Experience in rehabilitation, posture restoration & chronic disease management",
  "13+ years in movement, fitness & performance coaching",
];

const PractitionerCard = () => {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="flex items-end justify-between mb-12 md:mb-16 flex-wrap gap-4">
        <h2 className="text-3xl md:text-[2.75rem] lg:text-5xl font-serif leading-[1.15]">
          <span className="text-foreground/35">Meet your</span>{" "}
          <span className="italic">biokineticist</span>
        </h2>
      </div>

      <Reveal>
        <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-stretch">
          <div className="relative aspect-[4/5] md:aspect-auto rounded-xl overflow-hidden bg-cream-dark">
            <img
              src={practitionerImg}
              alt="Walter Garner — Senior Biokineticist"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="bg-forest text-cream rounded-xl p-8 md:p-10 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.15em] text-cream/50 mb-3">Private biokinetics studio</p>
            <h3 className="font-serif text-2xl md:text-4xl mb-1.5">Walter Garner</h3>
            <p className="italic text-cream/70 text-sm mb-6">Senior Biokineticist</p>

            <p className="text-cream/65 leading-relaxed mb-8 max-w-md text-[15px]">
              Providing personalised movement rehabilitation, strength development and exercise-based
              recovery within a premium private biokinetics studio environment.
            </p>

            <ul className="space-y-2.5 mb-8">
              {credentials.map((c, i) => (
                <li key={c} className="flex gap-3 text-sm text-cream/75">
                  {i % 2 === 0 ? (
                    <Stethoscope className="h-3.5 w-3.5 mt-0.5 text-mint/70 shrink-0" />
                  ) : (
                    <Award className="h-3.5 w-3.5 mt-0.5 text-mint/70 shrink-0" />
                  )}
                  {c}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2.5">
              <Link
                to="/book"
                className="btn-pill bg-cream text-forest hover:bg-cream-dark text-[13px] font-semibold"
              >
                Book with Walter
              </Link>
              <Link
                to="/about"
                className="btn-pill border border-cream/20 text-cream/80 hover:bg-cream/15 hover:text-cream text-[13px] font-semibold"
              >
                About the studio <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default PractitionerCard;
