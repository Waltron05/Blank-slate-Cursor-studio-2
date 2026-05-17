import { Link } from "react-router-dom";
import { ArrowUpRight, Award, Stethoscope } from "lucide-react";
import Reveal from "./Reveal";
import practitionerImg from "@/assets/team-1.jpg";

const credentials = [
  "BA Honours in Biokinetics: Orthopaedic Rehabilitation — UWC University (2021)",
  "BA in Human Movement Science — NMMU University (2012)",
  "Registered with the Health Professions Council of South Africa (HPCSA)",
  "Member of the Biokinetics Association of South Africa (BASA)",
  "13+ years in movement, fitness and performance coaching",
  "4 years specialising in biokinetics and rehabilitation",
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
              src={practitionerImg}
              alt="Walter Garner — Biokineticist at BioPlex"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="bg-forest text-cream rounded-xl p-8 md:p-10 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.15em] text-cream/50 mb-3">Private biokinetics studio</p>
            <h3 className="font-serif text-2xl md:text-4xl mb-1.5">Walter Garner</h3>
            <p className="italic text-cream/70 text-sm mb-6">Biokineticist & Movement Specialist</p>

            <p className="text-cream/80 leading-relaxed mb-5 text-[15px]">
              Walter didn't arrive at biokinetics by accident. Growing up with a deep passion for sport and the human body, he spent over a decade working as a sport scientist, personal trainer and Pilates instructor before completing his BA Honours in Biokinetics with a specialisation in Orthopaedic Rehabilitation at UWC. That 13-year foundation in movement, performance and coaching gave him something most clinicians don't have — a real understanding of what it feels like to train hard, get injured, and need to come back stronger.
            </p>

            <p className="text-cream/80 leading-relaxed mb-5 text-[15px]">
              What drives Walter is simple: he believes that intelligent, evidence-based movement is one of the most powerful medicines available. He has personally guided rehabilitation programs for over 160 patients, achieving measurable improvements in mobility and strength — and a 90% patient satisfaction rate. Whether he is working with someone recovering from ACL surgery, managing a chronic condition like diabetes or cardiovascular disease, or helping an athlete return to peak performance, Walter brings the same level of care, precision and commitment to every session.
            </p>

            <p className="text-cream/80 leading-relaxed mb-8 text-[15px]">
              Walter has a particular passion for working with people who feel let down by generic gym programs or who have been told to 'just rest' after an injury. He works closely with physicians, physiotherapists and other healthcare professionals to make sure every client receives comprehensive, connected care — not an isolated session. His clients range from desk-bound professionals dealing with chronic back pain, to competitive athletes, to patients managing long-term conditions through exercise as medicine.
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
