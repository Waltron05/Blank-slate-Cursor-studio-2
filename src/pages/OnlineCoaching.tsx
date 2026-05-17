import { Link } from "react-router-dom";
import { Check, Laptop, Phone, Wifi } from "lucide-react";
import SiteLayout from "@/components/site/SiteLayout";
import Reveal from "@/components/site/Reveal";
import PageHero from "@/components/site/PageHero";
import heroImg from "@/assets/tile-online-coaching.jpg";

const includes = [
  "Live video sessions via Google Meet",
  "Personalised exercise programming",
  "Real-time form correction and feedback",
  "Progress tracking and programme adjustment",
  "Follow-up support between sessions",
];

const process = [
  "Book your initial consultation",
  "Discuss your goals and movement history",
  "Receive your tailored online programme",
  "Attend guided coaching sessions",
  "Progress with ongoing support",
];

const benefits = [
  "Convenience of training from home",
  "Personalised attention and programming",
  "Flexible scheduling",
  "Cost-effective compared to studio training",
  "Real-time expert guidance",
];

const forWhom =
  "Athletes, remote professionals, busy executives, or anyone wanting premium personal training from home";

const outcomes =
  "Improved fitness, strength gains, better movement patterns, and sustained progress toward your goals";

const personalized =
  "Every programme is tailored to your fitness level, equipment availability, space constraints, and personal objectives. Our biokineticist works closely with you to ensure success.";

const setupItems = [
  { icon: Laptop, label: "Laptop, tablet or phone with camera" },
  { icon: Wifi, label: "Stable internet connection" },
  { icon: Laptop, label: "Google Meet link (sent before your session)" },
];

const onlineSteps = [
  {
    step: 1,
    title: "Book your session online",
    description: "Choose Online Coaching from the booking page, pick a date and time that suits your timezone, and confirm your session. You will receive a Google Meet link by email within 24 hours.",
  },
  {
    step: 2,
    title: "Complete your movement assessment",
    description: "Your first session begins with a thorough movement and health assessment conducted via video. Walter will guide you through a series of movements on screen to assess your posture, mobility, strength and any areas of concern — no equipment required.",
  },
  {
    step: 3,
    title: "Receive your personalised program",
    description: "Within 48 hours of your assessment you will receive a fully written, individualised exercise program designed specifically for your goals, equipment availability and schedule — with clear video demonstrations for every exercise.",
  },
  {
    step: 4,
    title: "Ongoing check-ins and progression",
    description: "Regular follow-up sessions via Google Meets keep your program progressing. Walter monitors your technique, adjusts your program as you improve, and provides continuous support between sessions.",
  },
];

const OnlineCoaching = () => (
  <SiteLayout>
    <PageHero
      image={heroImg}
      eyebrow="Our Services"
      title={
        <>
          Online Coaching <span className="italic">&</span> Personal Training
        </>
      }
      description="Personal coaching delivered live via video — wherever you train."
      align="left"
    />

    <section className="container-x py-20 md:py-28 grid lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2 space-y-8">
        <Reveal>
          <p className="text-xl md:text-2xl font-serif italic text-foreground/80 leading-snug">
            Online coaching gives you access to professional biokinetic guidance wherever you are.
            Programmes are written specifically for you — your goals, your equipment, your schedule.
          </p>
        </Reveal>

        <Reveal>
          <p className="text-base md:text-lg leading-relaxed text-foreground/85">
            You'll receive structured workouts through our coaching platform, with clear video
            demonstrations and progress tracking built in. Regular check-ins keep your programme
            adapting to how you feel, what's working, and what needs to change.
          </p>
        </Reveal>

        <Reveal>
          <p className="text-base md:text-lg leading-relaxed text-foreground/85">
            It's the same level of professional oversight as in-person training, delivered in a format
            that fits modern, busy lives. Whether you're travelling for work, training from a home gym,
            or simply prefer the flexibility of remote coaching, every session is designed with the same
            clinical rigour and attention to detail you'd receive in our studio.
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

    {/* How Online Sessions Work — Detailed Step-by-Step */}
    <section className="container-x py-20 md:py-24">
      <div className="max-w-3xl mb-12">
        <h2 className="text-3xl md:text-[2.75rem] font-serif leading-[1.15] mb-4">
          How online <span className="italic">sessions</span> work
        </h2>
        <p className="text-muted-foreground text-[15px] leading-relaxed">
          Professional biokinetic care — wherever you are in the world.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {onlineSteps.map((s) => (
          <Reveal key={s.step} delay={s.step * 80}>
            <div className="bg-card border border-border/40 rounded-xl p-6 md:p-8 h-full">
              <div className="flex items-center gap-4 mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-cream text-lg font-serif font-bold shrink-0">
                  {s.step}
                </span>
                <h3 className="font-serif text-xl md:text-2xl">{s.title}</h3>
              </div>
              <p className="text-foreground/75 leading-relaxed text-[15px]">
                {s.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="mt-10 text-foreground/50 italic text-sm max-w-2xl leading-relaxed">
        Sessions are conducted via Google Meet — no special software required. All you need is a smartphone, tablet or laptop and enough space to move. Walter works with clients across South Africa, the UK, Singapore, Hong Kong, and beyond.
      </p>

      <div className="mt-8">
        <Link
          to="/book"
          className="btn-pill bg-forest text-cream hover:bg-forest-deep text-[13px] font-semibold"
        >
          Book an Online Session
        </Link>
      </div>
    </section>

    {/* What You'll Need */}
    <section className="container-x py-16 md:py-20">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="relative rounded-2xl overflow-hidden aspect-video bg-forest">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            poster="https://images.pexels.com/photos/37184170/pexels-photo-37184170.jpeg?auto=compress&cs=tinysrgb&w=800"
          >
            <source src="https://videos.pexels.com/video-files/6525517/6525517-hd_1080_1920_30fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-forest-deep/15" />
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="font-serif text-xl mb-3">What you'll need</h3>
            <ul className="space-y-3">
              {setupItems.map((item) => (
                <li key={item.label} className="flex gap-3 text-foreground/85 text-[15px]">
                  <item.icon className="h-4 w-4 mt-1 text-forest shrink-0" />
                  <span>{item.label}</span>
                </li>
              ))}
              <li className="flex gap-3 text-foreground/85 text-[15px]">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-forest shrink-0" />
                <span>Exercise mat and comfortable training clothes</span>
              </li>
              <li className="flex gap-3 text-foreground/85 text-[15px]">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-forest shrink-0" />
                <span>Any equipment you have (dumbbells, bands, or just bodyweight)</span>
              </li>
              <li className="flex gap-3 text-foreground/85 text-[15px]">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-forest shrink-0" />
                <span>A sweat towel and water bottle</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl mb-3">Your first session</h3>
            <p className="text-foreground/75 leading-relaxed text-[15px]">
              We'll start with a consultation to understand your goals, movement history and any
              current limitations. Your biokineticist will then guide you through a live session
              with real-time form correction, exercise demonstration and programme adjustments —
              just as you'd receive in the studio.
            </p>
          </div>

          <Link
            to="/book"
            className="btn-pill bg-forest text-cream hover:bg-forest-deep text-[13px] font-semibold inline-flex"
          >
            Book your first session
          </Link>
        </div>
      </div>
    </section>

    {/* Bottom CTA */}
    <section className="container-x pb-24">
      <div className="bg-forest text-cream rounded-3xl p-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6 text-center md:text-left">
        <div>
          <h3 className="text-3xl md:text-4xl font-serif">
            Start coaching <span className="italic">today</span>
          </h3>
          <p className="mt-2 text-cream/75 max-w-xl">
            Book your online consultation and get a personalised programme built around you.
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

export default OnlineCoaching;
