import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

type Testimonial = {
  name: string;
  descriptor: string;
  quote: string;
  avatar: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Sarah M.",
    descriptor: "Post-ACL Reconstruction, Cape Town",
    quote: "After my ACL surgery I was terrified I would never run again. Walter built my rehab program from the ground up — methodical, progressive and always explained why each exercise mattered. Eight months later I completed my first 10km race. I genuinely could not have done it without him.",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "James T.",
    descriptor: "Online Coaching Client, London UK",
    quote: "I was sceptical about online biokinetics sessions but Walter made the whole process incredibly easy through Google Meets. His assessment was thorough, the program he designed fits perfectly around my schedule, and the results have been remarkable. Worth every cent.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Priya N.",
    descriptor: "Chronic Lower Back Pain, Singapore",
    quote: "I had been dealing with lower back pain for three years before I found BioPlex. Walter identified movement patterns my previous practitioners had completely missed. Within six weeks of following his program I was pain-free for the first time in years. His knowledge is exceptional.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Mark D.",
    descriptor: "Cardiac Rehabilitation, Bloubergstrand",
    quote: "Following my heart attack my cardiologist referred me to Walter for cardiac rehab. The care and professionalism he showed throughout my recovery gave me real confidence. He worked alongside my medical team seamlessly and I am now back to living a full, active life.",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    name: "Leanne V.",
    descriptor: "Corporate Wellness Client, Cape Town",
    quote: "Our company brought Walter in for a corporate wellness assessment day and the feedback from staff was overwhelmingly positive. He has a rare ability to make complex movement science feel accessible and motivating. Several staff members have since booked individual sessions.",
    avatar: "https://randomuser.me/api/portraits/women/55.jpg",
  },
  {
    name: "Ruan P.",
    descriptor: "Rugby Player, Post-Shoulder Surgery, Stellenbosch",
    quote: "I had a rotator cuff repair and needed to get back on the field. Walter designed a return-to-sport program that was structured, challenging and safe. His understanding of athletic performance on top of rehab science is what sets him apart. I came back stronger than before my injury.",
    avatar: "https://randomuser.me/api/portraits/men/18.jpg",
  },
  {
    name: "Anita K.",
    descriptor: "Type 2 Diabetes Management, Hong Kong",
    quote: "My physician recommended exercise therapy to help manage my blood glucose levels. I was nervous about training online but Walter's approach was so professional and reassuring. My HbA1c has improved significantly and I feel more energetic than I have in years. I do all my sessions remotely via Google Meets.",
    avatar: "https://randomuser.me/api/portraits/women/85.jpg",
  },
  {
    name: "David L.",
    descriptor: "Chronic Lower Back Pain, Remote Client, Dubai",
    quote: "I have worked with several biokineticists over the years but Walter is on a different level. The depth of his initial assessment alone told me I was in good hands. He identified the root cause of my recurring back pain within the first session and built a program around fixing it properly — not just managing symptoms.",
    avatar: "https://randomuser.me/api/portraits/men/52.jpg",
  },
  {
    name: "Michelle S.",
    descriptor: "Post-Knee Replacement, Bloubergstrand",
    quote: "At 61 I was not sure what to expect from biokinetics after my knee replacement. Walter was patient, knowledgeable and incredibly encouraging throughout the entire process. He set realistic milestones and celebrated every small win with me. I am now walking pain-free and back to my morning beach walks.",
    avatar: "https://randomuser.me/api/portraits/women/90.jpg",
  },
  {
    name: "Brendan F.",
    descriptor: "Sports Performance, Cape Town",
    quote: "As a competitive cyclist I needed more than just a gym program. Walter understood the specific demands of my sport and built a strength and conditioning program around my training schedule. My power output has improved significantly and I have not had a single overuse injury this season. Exceptional work.",
    avatar: "https://randomuser.me/api/portraits/men/36.jpg",
  },
  {
    name: "Claire H.",
    descriptor: "Posture Correction, Online Client, Manchester UK",
    quote: "Years of desk work had left me with chronic neck and shoulder tension. Walter's posture and movement assessment online was incredibly detailed — far more thorough than I expected remotely. The corrective program he designed has completely changed how I sit, stand and move. I wish I had found him sooner.",
    avatar: "https://randomuser.me/api/portraits/women/38.jpg",
  },
  {
    name: "Anton S.",
    descriptor: "Post-Hip Replacement, Durbanville",
    quote: "My orthopaedic surgeon specifically recommended Walter for my post-hip replacement rehabilitation. The structured progressive program gave me confidence at every stage of recovery. Walter has an exceptional ability to push you just enough without ever making you feel unsafe. I recovered faster than expected and am back to hiking.",
    avatar: "https://randomuser.me/api/portraits/men/62.jpg",
  },
];

const TestimonialsCarousel = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = testimonials.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next, paused]);

  const current = testimonials[index];

  return (
    <section className="container-x py-16 md:py-20">
      <div className="text-center max-w-lg mx-auto mb-10">
        <span className="pill border-forest/15 bg-mint-light/30 text-forest mb-5 inline-block">
          Client Stories
        </span>
        <h2 className="text-3xl md:text-[2.75rem] font-serif leading-[1.15]">
          What our clients <span className="italic text-forest/50">say</span>
        </h2>
      </div>

      <div
        className="relative max-w-2xl mx-auto"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="bg-card border border-border/40 rounded-xl shadow-soft p-8 md:p-10 text-center relative overflow-hidden">
          <div
            key={index}
            className="animate-fade-in"
            style={{ animationDuration: "0.5s" }}
          >
            <img
              src={current.avatar}
              alt={current.name}
              loading="lazy"
              className="h-16 w-16 md:h-20 md:w-20 rounded-full mx-auto object-cover ring-2 ring-mint-light/50"
            />
            <div className="mt-4 flex items-center justify-center gap-0.5 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-6 text-[15px] text-foreground/75 leading-relaxed italic max-w-xl mx-auto">
              "{current.quote}"
            </p>
            <p className="mt-5 font-serif text-base text-forest">{current.name}</p>
            <p className="text-xs text-muted-foreground mt-1">{current.descriptor}</p>
          </div>

          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="absolute left-2.5 md:left-4 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-background/80 border border-border/40 text-forest/60 hover:bg-forest hover:text-cream transition-colors flex items-center justify-center"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="absolute right-2.5 md:right-4 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-background/80 border border-border/40 text-forest/60 hover:bg-forest hover:text-cream transition-colors flex items-center justify-center"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-1.5 mt-5 flex-wrap">
          {testimonials.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === index ? "w-5 bg-forest" : "w-1.5 bg-forest/20 hover:bg-forest/40"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
