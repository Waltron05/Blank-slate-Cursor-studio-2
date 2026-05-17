import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "What is a biokineticist?",
    a: "A biokineticist is a registered allied health professional who uses scientific exercise as medicine to treat and rehabilitate a wide range of conditions. Unlike a personal trainer or physiotherapist, a biokineticist specialises specifically in the prescription of exercise to improve physical functioning after injury, surgery or illness — and to manage chronic conditions such as diabetes, heart disease and arthritis. In South Africa, biokineticists are registered with the Health Professions Council of South Africa (HPCSA) and work closely alongside doctors, physiotherapists and surgeons as part of a multidisciplinary healthcare team.",
  },
  {
    q: "Do I need a referral to see a biokineticist?",
    a: "No referral is required to book a session at BioPlex. You are welcome to contact us directly and book your initial assessment online. However, if you have been referred by your doctor, physiotherapist or specialist, please bring your referral letter or any relevant medical reports to your first session — this helps Walter design the most appropriate and safe program for your specific condition from day one.",
  },
  {
    q: "Is biokinetics covered by medical aid?",
    a: "Yes — biokinetics is recognised and covered by most major South African medical aids, including Discovery Health, Momentum, Bonitas, Medshield and others. The amount covered depends on your specific plan and available benefits. We recommend contacting your medical aid directly to confirm your biokinetics benefit allocation before your first session. Walter is registered with the HPCSA, which is the required registration for medical aid claims.",
  },
  {
    q: "What should I expect at my first session?",
    a: "Your first session is a comprehensive Initial Assessment lasting approximately 80 minutes. Walter will take a detailed medical and lifestyle history, assess your posture, movement patterns, joint range of motion, muscle strength and functional capacity. From there he will explain his findings clearly and outline a personalised program plan with specific goals and measurable milestones. You do not need to bring any special equipment — just comfortable clothing and any relevant medical reports or scan results if you have them.",
  },
  {
    q: "Can I do sessions online if I am not based in Cape Town?",
    a: "Absolutely. BioPlex offers fully professional online coaching and rehabilitation sessions via Google Meet for clients anywhere in South Africa and internationally. Online sessions are conducted exactly like in-person sessions — Walter will assess your movement on screen, prescribe a personalised program, and provide ongoing check-ins to monitor your progress and adjust your program as you improve. No special software is needed. Clients currently train remotely from the UK, Singapore, Hong Kong, Dubai and across South Africa.",
  },
  {
    q: "How many sessions will I need?",
    a: "This depends entirely on your individual condition, goals and starting point. Most rehabilitation clients attend between one and two sessions per week for an initial period of six to twelve weeks, after which progress is reassessed and the program is adjusted accordingly. Some clients continue with monthly check-ins for long-term maintenance, while others achieve their goals and are discharged with a home program to continue independently. Walter will give you a realistic timeline and expectation at your initial assessment.",
  },
  {
    q: "What conditions do you treat?",
    a: "BioPlex treats a wide range of conditions including post-surgical rehabilitation (ACL, rotator cuff, hip and knee replacement), chronic lower back and neck pain, sports injuries and return-to-sport programs, cardiac rehabilitation, Type 2 diabetes management, hypertension, osteoarthritis, posture correction, and general strength and conditioning for health and performance. If you are unsure whether biokinetics is right for your condition, contact us and Walter will advise you honestly.",
  },
  {
    q: "Is online biokinetics as effective as in-person sessions?",
    a: "For the majority of conditions and goals, yes — online biokinetics is highly effective and delivers comparable results to in-person sessions. The assessment, program design and ongoing coaching are all conducted with the same level of professional rigour remotely as they are in studio. The key advantage of online sessions is accessibility — clients in different cities or countries can access the same quality of care without geographical limitations. Walter will always advise you honestly if your specific condition requires in-person assessment or treatment.",
  },
];

const FAQSection = () => (
  <section className="container-x py-20 md:py-24">
    <Reveal>
      <div className="max-w-2xl mx-auto">
        <span className="pill border-forest/15 bg-mint-light/30 text-forest mb-5 inline-block">
          FAQ
        </span>
        <h2 className="text-3xl md:text-[2.75rem] font-serif leading-[1.15] mb-10">
          Frequently asked <span className="italic text-forest/50">questions</span>
        </h2>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="border-forest/10"
            >
              <AccordionTrigger className="text-left text-[15px] font-medium text-foreground/80 hover:text-foreground hover:no-underline py-4">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-sm">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Reveal>
  </section>
);

export default FAQSection;
