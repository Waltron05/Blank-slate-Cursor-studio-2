import { Link } from "react-router-dom";
import { ArrowUpRight, Award, Stethoscope } from "lucide-react";
import Reveal from "./Reveal";
import walterImg from "@/assets/Screenshot_(435)1_(2).png";

const credentials = [
  "BA Honours in Biokinetics: Orthopaedic Rehabilitation",
  "BA in Human Movement Science",
  "Registered with the Health Professions Council of South Africa (HPCSA)",
  "Member of the Biokinetics Association of South Africa (BASA)",
  "13+ years in movement, fitness and performance coaching",
  "Specializing in clinical exercise movement and orthopedic rehabilitation",
  "Advanced Posture Restoration Certified",
  "First Aid and CPR Certified",
];

const PractitionerCard = () => {
  return (
    <section className="container-x py-20 md:py-24">
      <div className="flex items-end justify-between mb-10 md:mb-14 flex-wrap gap-4">
        <h2 className="text-3xl md:text-[2.75rem] lg:text-5xl font-serif leading-[1.15]">
          Meet Walter Garner — <span className="italic">Biokineticist & Movement Specialist</span>
        </h2>
      </div>

      <Reveal>
        <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-stretch">
          <div className="relative aspect-[4/5] md:aspect-auto rounded-xl overflow-hidden bg-cream-dark">
            <img
              src={walterImg}
              alt="Walter Garner — Biokineticist at BioPlex"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="bg-forest text-cream rounded-xl p-8 md:p-10 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.15em] text-cream/50 mb-3">Private biokinetics studio</p>
            <h3 className="font-serif text-2xl md:text-4xl mb-1.5">Walter Garner</h3>
            <p className="italic text-cream/70 text-sm mb-6">Biokineticist & Movement Specialist</p>

            <p className="text-cream/80 leading-relaxed mb-8 text-[15px]">
              Walter Garner is a registered Biokineticist with over 13 years of experience in movement science, personal training and exercise rehabilitation. After completing his BA Honours in Biokinetics with a specialisation in Orthopaedic Rehabilitation, he has guided rehabilitation programs for over 160 patients — achieving a 90% satisfaction rate. Walter believes intelligent, evidence-based movement is one of the most powerful tools for long-term health. He works with everyone from post-surgical patients and chronic disease clients to competitive athletes and remote international clients through online coaching.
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
                Book a session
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
