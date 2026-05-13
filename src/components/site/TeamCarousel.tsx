import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import team4 from "@/assets/team-4.jpg";
import team5 from "@/assets/team-5.jpg";

const team = [
  { name: "Simon Devine", role: "Chief Executive Officer", img: team1 },
  { name: "Sam Byron Evans", role: "Chief Financial Officer", img: team2 },
  { name: "Claire Small", role: "Clinical Director & Senior Biokineticist", img: team3 },
  { name: "Dr John Etherington", role: "Medical Director & Biokineticist", img: team4 },
  { name: "Sam Wilde", role: "Head of Rehabilitation Services", img: team5 },
  { name: "Anna Reeves", role: "Director of Operations", img: team1 },
  { name: "Mark Daniels", role: "Lead Biokineticist", img: team2 },
];

const TeamCarousel = () => {
  const [index, setIndex] = useState(0);
  const visible = 4;
  const max = Math.max(0, team.length - visible);

  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(max, i + 1));

  return (
    <section className="container-x py-20 md:py-28">
      <div className="flex items-end justify-between mb-10 md:mb-14 flex-wrap gap-4">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif">
          <span className="text-foreground/40">Our</span>{" "}
          <span className="italic">Senior Management</span>
          <span className="text-foreground/40"> Team</span>
        </h2>
        <div className="flex items-center gap-3">
          <button
            onClick={prev}
            disabled={index === 0}
            className="h-12 w-12 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-foreground"
            aria-label="Previous"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={next}
            disabled={index === max}
            className="h-12 w-12 rounded-full border border-border flex items-center justify-center hover:bg-foreground hover:text-background transition-colors disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-foreground"
            aria-label="Next"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex gap-5 transition-transform duration-700 ease-out"
          style={{ transform: `translateX(calc(-${index} * (25% + 0px)))` }}
        >
          {team.map((m, i) => (
            <div
              key={i}
              className="w-[85%] sm:w-[45%] md:w-[31%] lg:w-[calc(25%-15px)] shrink-0"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-mint-light">
                <img
                  src={m.img}
                  alt={m.name}
                  loading="lazy"
                  className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="mt-4">
                <p className="font-medium text-base">{m.name}</p>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamCarousel;
