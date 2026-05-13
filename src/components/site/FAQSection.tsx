import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "What is biokinetics?",
    a: "Biokinetics is a registered health profession that uses exercise as medicine. A biokineticist designs personalised exercise programmes to rehabilitate injuries, manage chronic conditions, and improve physical performance.",
  },
  {
    q: "What does a biokineticist do for a person?",
    a: "A biokineticist assesses your movement, posture, strength, and flexibility and then designs a personalised exercise programme specifically for your body and goals. They work with people recovering from injuries, managing chronic conditions like diabetes or back pain, improving athletic performance, or simply wanting to move and feel better in everyday life.",
  },
  {
    q: "What is the difference between a biokineticist and a physiotherapist?",
    a: "A physiotherapist focuses on the early stages of rehabilitation using hands-on treatment such as massage, manipulation, and electrotherapy. A biokineticist takes over in the final stage of rehabilitation using prescribed exercise to restore full function, strength, and movement. The two professions work together and complement each other very well.",
  },
  {
    q: "How do I set up for an online session?",
    a: "For an online session you will need a smartphone, tablet, or laptop with a working camera and microphone. We use Google Meet for all virtual sessions. Once you have booked your session you will receive a Google Meet link via email. Simply click the link at your appointment time, make sure you have enough space around you to move, and wear comfortable exercise clothing.",
  },
  {
    q: "What do I need to join a Google Meet session?",
    a: "You will need a stable internet connection, a device with a camera and microphone, and the free Google Meet app installed on your phone or tablet — or simply open meet.google.com on your laptop browser. No special equipment is needed. Your biokineticist will guide you through every exercise during the session.",
  },
  {
    q: "How long is a session?",
    a: "A standard session at BioPlex is approximately 45 to 60 minutes depending on the type of assessment or programme you are on.",
  },
  {
    q: "What should I wear to my session?",
    a: "Please wear comfortable exercise clothing and supportive training shoes. You will be doing movement assessments and exercises during your session.",
  },
  {
    q: "How many sessions will I need?",
    a: "This depends on your individual goals and condition. After your initial assessment your biokineticist will recommend a personalised programme with a clear timeline.",
  },
  {
    q: "Can biokinetics help with chronic pain or conditions?",
    a: "Yes. Biokinetics is highly effective for managing chronic conditions such as lower back pain, arthritis, osteoporosis, diabetes, hypertension, and post-surgical rehabilitation. Exercise prescribed by a biokineticist is evidence-based and tailored specifically to your condition.",
  },
  {
    q: "Where are you located?",
    a: "Please visit our contact page for our full address and Google Maps location.",
  },
];

const FAQSection = () => (
  <section className="container-x py-24 md:py-32">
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
