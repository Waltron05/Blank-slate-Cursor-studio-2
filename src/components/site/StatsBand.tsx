import { GraduationCap, BadgeCheck, Activity } from "lucide-react";

const stats = [
  {
    value: "BA Honours",
    label: "in Biokinetics — Orthopaedic Rehabilitation",
    Icon: GraduationCap,
  },
  {
    value: "HPCSA",
    label: "Registered Biokineticist",
    sub: "BASA Member",
    Icon: BadgeCheck,
  },
  {
    value: "13+",
    label: "Years in Movement, Fitness & Performance Coaching",
    Icon: Activity,
  },
];

const StatsBand = () => (
  <section className="bg-forest text-cream rounded-2xl py-8 md:py-10 px-5 md:px-10">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
      {stats.map(({ value, label, sub, Icon }) => (
        <div
          key={label}
          className="bg-cream text-forest rounded-xl p-6 md:p-7 flex items-start justify-between gap-4"
        >
          <div>
            <div className="text-2xl md:text-3xl font-serif leading-tight">{value}</div>
            <div className="mt-2 text-sm text-forest/70 font-medium">{label}</div>
            {sub && (
              <div className="mt-1.5 text-xs text-forest/50 leading-relaxed">{sub}</div>
            )}
          </div>
          <Icon className="h-4 w-4 text-forest/25 shrink-0" />
        </div>
      ))}
    </div>
  </section>
);

export default StatsBand;
