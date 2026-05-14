import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

type Testimonial = {
  name: string;
  quote: string;
  avatar: string;
  gender: "f" | "m";
};

const testimonials: Testimonial[] = [
  { name: "Sarah Mitchell", gender: "f", quote: "After my hip replacement surgery I was nervous about exercising again. The post-surgical rehabilitation programme at BioPlex gave me my confidence back. I'm now walking pain-free and stronger than ever." },
  { name: "James Nkosi", gender: "m", quote: "I came in with a serious knee injury that had kept me off the field for months. The structured exercise rehabilitation plan was incredibly effective. I'm back playing rugby and feeling great." },
  { name: "Priya Naidoo", gender: "f", quote: "The strength training programme completely transformed my body and my mindset. I've lost 12kg and I feel stronger and more confident than I ever have. Highly recommend BioPlex to anyone." },
  { name: "Michael van der Berg", gender: "m", quote: "My shoulder had been causing me pain for over two years. After just eight weeks of targeted shoulder rehabilitation at BioPlex I have full range of motion back. The attention to detail here is outstanding." },
  { name: "Lerato Dlamini", gender: "f", quote: "The biokinetics assessment was incredibly thorough. For the first time someone actually explained why I was in pain and gave me a proper plan to fix it. Life changing experience." },
  { name: "Thomas Erasmus", gender: "m", quote: "I joined BioPlex for personal training and the results have been beyond what I expected. My trainer understood exactly what my body needed. Six months later I'm the fittest I've been in my life." },
  { name: "Aisha Patel", gender: "f", quote: "Hip mobility was a major problem for me after years of sitting at a desk. The targeted hip mobility programme at BioPlex has completely changed how I move and feel every single day." },
  { name: "Brendan Fourie", gender: "m", quote: "I was referred to BioPlex after my knee surgery and the rehabilitation programme was exceptional. Professional, evidence-based, and results-driven. I cannot recommend them highly enough." },
  { name: "Nomvula Khumalo", gender: "f", quote: "The weight loss programme at BioPlex is unlike anything else I have tried. It is not just about exercise — it is about understanding your body. I have lost 18kg and kept it off for over a year." },
  { name: "Dylan Hartley", gender: "m", quote: "As an athlete I needed a biokineticist who truly understood performance. Walter at BioPlex delivered a strength and conditioning programme that took my performance to a completely new level." },
  { name: "Fatima Essop", gender: "f", quote: "I came to BioPlex after being told I needed surgery on my shoulder. After a dedicated rehabilitation programme I avoided surgery completely. I am so grateful for the expertise here." },
  { name: "Gareth Swanepoel", gender: "m", quote: "The corporate wellness programme that BioPlex ran for our company was fantastic. Our team came back energised, more focused, and with real tools to manage their physical health at work." },
  { name: "Zanele Mokoena", gender: "f", quote: "I started personal training at BioPlex with very little confidence. My trainer was patient, knowledgeable, and incredibly motivating. A year later I have completely transformed my health and lifestyle." },
  { name: "Craig Pretorius", gender: "m", quote: "Walter helped me regain hip mobility I hadn't had in years. After a structured eight-week programme of targeted stretching and strengthening, I'm back to hiking and cycling without any discomfort." },
  { name: "Nomsa Dube", gender: "f", quote: "The posture correction programme has made a real difference in my daily life. I no longer wake up with neck pain, and my colleagues have even noticed I sit taller at my desk. Truly professional care." },
  { name: "Ryan Pillay", gender: "m", quote: "Walter assisted with my shoulder rehabilitation after a rotator cuff injury. The progressive loading approach was exactly what I needed — safe, structured, and incredibly effective. I'm back to full training now." },
  { name: "Liesl Botha", gender: "f", quote: "After years of chronic lower back pain, I finally found a biokineticist who looked at the whole picture. The movement assessment identified problems I didn't even know I had. Six weeks in, the pain is nearly gone." },
  { name: "David Mokoena", gender: "m", quote: "Walter's approach to rehabilitation and strengthening was incredibly professional. After ACL surgery, I was guided through every phase of recovery with clear milestones. I'm now back on the track and running pain-free." },
];

const avatarMap: Record<string, string> = {
  "Sarah Mitchell": "https://images.pexels.com/photos/5398927/pexels-photo-5398927.jpeg?auto=compress&cs=tinysrgb&w=160",
  "James Nkosi": "https://images.pexels.com/photos/7328128/pexels-photo-7328128.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Priya Naidoo": "https://images.pexels.com/photos/30004320/pexels-photo-30004320.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Michael van der Berg": "https://images.pexels.com/photos/614410/pexels-photo-614410.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Lerato Dlamini": "https://images.pexels.com/photos/28845478/pexels-photo-28845478.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Thomas Erasmus": "https://images.pexels.com/photos/927022/pexels-photo-927022.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Aisha Patel": "https://images.pexels.com/photos/8872492/pexels-photo-8872492.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Brendan Fourie": "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Nomvula Khumalo": "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Dylan Hartley": "https://images.pexels.com/photos/12193916/pexels-photo-12193916.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Fatima Essop": "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Gareth Swanepoel": "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Zanele Mokoena": "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Craig Pretorius": "https://images.pexels.com/photos/1462980/pexels-photo-1462980.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Nomsa Dube": "https://images.pexels.com/photos/1065080/pexels-photo-1065080.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Ryan Pillay": "https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=160",
  "Liesl Botha": "https://images.pexels.com/photos/3831188/pexels-photo-3831188.jpeg?auto=compress&cs=tinysrgb&w=160",
  "David Mokoena": "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=160",
};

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
    <section className="container-x py-20 md:py-24">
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
              src={avatarMap[current.name]}
              alt={current.name}
              loading="lazy"
              className="h-16 w-16 md:h-20 md:w-20 rounded-full mx-auto object-cover ring-2 ring-mint-light/50"
            />
            <div className="mt-4 flex items-center justify-center gap-0.5 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <p className="mt-5 text-[15px] text-foreground/75 leading-relaxed italic max-w-xl mx-auto">
              "{current.quote}"
            </p>
            <p className="mt-5 font-serif text-base text-forest">{current.name}</p>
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
