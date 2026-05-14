import { useMemo, useState } from "react";
import { Calendar as CalendarIcon, Check, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const sessions = [
  { id: "assessment", label: "Biokinetic Assessment", duration: "60 min" },
  { id: "rehab", label: "Rehabilitation Session", duration: "45 min" },
  { id: "personal", label: "Personal Training", duration: "60 min" },
  { id: "online", label: "Online Coaching", duration: "60 min" },
  { id: "massage", label: "Sports Massage Therapy", duration: "60 min" },
];

const weekdaySlots = [
  "06:00", "07:00", "08:00", "09:00", "10:00", "11:00",
  "13:00", "14:00", "15:00", "16:00", "17:00", "18:00",
];
const saturdaySlots = ["08:00", "09:00", "10:00", "11:00", "12:00"];

const blockedFor = (d: Date) => {
  const seed = d.getDate() + d.getMonth() * 31;
  const blocked: string[] = [];
  const pool = d.getDay() === 6 ? saturdaySlots : weekdaySlots;
  pool.forEach((s, i) => {
    if ((seed * 7 + i * 13) % 5 === 0) blocked.push(s);
  });
  return blocked;
};

const monthName = (d: Date) =>
  d.toLocaleString("en-GB", { month: "long", year: "numeric" });

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

type Props = {
  variant?: "light" | "dark";
};

const BookingWidget = ({ variant = "light" }: Props) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [session, setSession] = useState(sessions[0].id);
  const [viewMonth, setViewMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const days = useMemo(() => {
    const first = new Date(viewMonth);
    const startWeekday = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < startWeekday; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(new Date(viewMonth.getFullYear(), viewMonth.getMonth(), d));
    }
    return cells;
  }, [viewMonth]);

  const slots = useMemo(() => {
    if (!selectedDate) return [];
    const dow = selectedDate.getDay();
    if (dow === 0) return [];
    return dow === 6 ? saturdaySlots : weekdaySlots;
  }, [selectedDate]);

  const blocked = selectedDate ? blockedFor(selectedDate) : [];

  const isDark = variant === "dark";

  const onConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      toast.error("Please choose a date and time first.");
      return;
    }

    const sessionLabel = sessions.find((s) => s.id === session)?.label || session;
    const dateStr = selectedDate.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

    setSubmitting(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          type: "booking",
          to: "UrbanCulture298@gmail.com",
          data: {
            name,
            email,
            phone,
            session: sessionLabel,
            date: dateStr,
            time: selectedTime,
          },
        }),
      });

      if (!res.ok) throw new Error("Failed to send booking");

      toast.success("Booking request received", {
        description: `${sessionLabel} on ${dateStr} at ${selectedTime}. Our biokineticist will confirm shortly.`,
      });
      setSelectedDate(null);
      setSelectedTime(null);
      setName("");
      setEmail("");
      setPhone("");
    } catch {
      toast.error("Something went wrong", {
        description: "Your booking could not be sent. Please try again or contact us directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={cn(
        "rounded-xl p-6 md:p-10 border",
        isDark ? "bg-forest text-cream border-cream/10" : "bg-card text-foreground border-border/40"
      )}
    >
      <div className="flex items-center gap-2.5 mb-2">
        <CalendarIcon className={cn("h-4 w-4", isDark ? "text-cream/50" : "text-forest")} />
        <p className={cn("text-[11px] uppercase tracking-[0.15em]", isDark ? "text-cream/50" : "text-muted-foreground")}>
          Online booking
        </p>
      </div>
      <h2 className="text-2xl md:text-3xl font-serif mb-2">
        Book your <span className="italic">session</span>
      </h2>
      <p className={cn("mb-8 text-sm", isDark ? "text-cream/60" : "text-muted-foreground")}>
        Choose a session, pick a date and an available time. Our biokineticist will confirm via email.
      </p>

      {/* Session select */}
      <div className="mb-8">
        <label className={cn("text-[11px] uppercase tracking-[0.15em] mb-3 block", isDark ? "text-cream/50" : "text-muted-foreground")}>
          1. Choose a session
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {sessions.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSession(s.id)}
              className={cn(
                "rounded-lg px-3.5 py-2.5 text-left text-xs md:text-sm border transition-colors",
                session === s.id
                  ? isDark
                    ? "bg-cream text-forest border-cream"
                    : "bg-forest text-cream border-forest"
                  : isDark
                    ? "border-cream/10 text-cream/75 hover:bg-cream/5"
                    : "border-border/60 text-foreground hover:bg-cream-dark"
              )}
            >
              <span className="block font-medium">{s.label}</span>
              <span className={cn("block text-[11px] mt-0.5 opacity-60")}>
                <Clock className="inline h-3 w-3 mr-1 -mt-0.5" />
                {s.duration}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Calendar + slots */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Calendar */}
        <div>
          <label className={cn("text-[11px] uppercase tracking-[0.15em] mb-3 block", isDark ? "text-cream/50" : "text-muted-foreground")}>
            2. Pick a date
          </label>
          <div className={cn("rounded-lg p-4 border", isDark ? "border-cream/10" : "border-border/60")}>
            <div className="flex items-center justify-between mb-3">
              <button
                type="button"
                onClick={() => setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1))}
                className={cn(
                  "h-7 w-7 rounded-full flex items-center justify-center transition-colors",
                  isDark ? "hover:bg-cream/10" : "hover:bg-cream-dark"
                )}
                aria-label="Previous month"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <p className="font-serif text-base">{monthName(viewMonth)}</p>
              <button
                type="button"
                onClick={() => setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1))}
                className={cn(
                  "h-7 w-7 rounded-full flex items-center justify-center transition-colors",
                  isDark ? "hover:bg-cream/10" : "hover:bg-cream-dark"
                )}
                aria-label="Next month"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                <div
                  key={d}
                  className={cn("text-[10px] uppercase tracking-widest py-1.5", isDark ? "text-cream/35" : "text-muted-foreground")}
                >
                  {d}
                </div>
              ))}
              {days.map((d, i) => {
                if (!d) return <div key={i} />;
                const past = d < today;
                const sunday = d.getDay() === 0;
                const disabled = past || sunday;
                const active = selectedDate && sameDay(d, selectedDate);
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      setSelectedDate(d);
                      setSelectedTime(null);
                    }}
                    className={cn(
                      "aspect-square rounded-full text-sm transition-colors",
                      disabled && "opacity-20 cursor-not-allowed",
                      !disabled && !active && (isDark ? "hover:bg-cream/10" : "hover:bg-cream-dark"),
                      active && (isDark ? "bg-cream text-forest" : "bg-forest text-cream"),
                      sameDay(d, today) && !active && "ring-1 ring-current"
                    )}
                  >
                    {d.getDate()}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Time slots */}
        <div>
          <label className={cn("text-[11px] uppercase tracking-[0.15em] mb-3 block", isDark ? "text-cream/50" : "text-muted-foreground")}>
            3. Available times
          </label>
          {!selectedDate ? (
            <div className={cn("rounded-lg p-5 border text-sm", isDark ? "border-cream/10 text-cream/50" : "border-border/60 text-muted-foreground")}>
              Select a date to see available times.
            </div>
          ) : slots.length === 0 ? (
            <div className={cn("rounded-lg p-5 border text-sm", isDark ? "border-cream/10 text-cream/50" : "border-border/60 text-muted-foreground")}>
              The studio is closed on Sundays. Please select another day.
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {slots.map((t) => {
                const isBlocked = blocked.includes(t);
                const active = selectedTime === t;
                return (
                  <button
                    key={t}
                    type="button"
                    disabled={isBlocked}
                    onClick={() => setSelectedTime(t)}
                    className={cn(
                      "rounded-lg py-2.5 text-sm border transition-colors",
                      isBlocked && "opacity-25 line-through cursor-not-allowed",
                      !isBlocked && !active && (isDark ? "border-cream/10 hover:bg-cream/5" : "border-border/60 hover:bg-cream-dark"),
                      active && (isDark ? "bg-cream text-forest border-cream" : "bg-forest text-cream border-forest")
                    )}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Contact details + confirm */}
      <form onSubmit={onConfirm}>
        <label className={cn("text-[11px] uppercase tracking-[0.15em] mb-3 block", isDark ? "text-cream/50" : "text-muted-foreground")}>
          4. Your details
        </label>
        <div className="grid md:grid-cols-3 gap-2.5 mb-5">
          <input
            required
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={cn(
              "rounded-lg px-4 py-2.5 text-sm bg-transparent border focus:outline-none transition-colors",
              isDark ? "border-cream/15 placeholder:text-cream/30 focus:border-cream/40" : "border-border/60 placeholder:text-muted-foreground focus:border-foreground/40"
            )}
          />
          <input
            required
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={cn(
              "rounded-lg px-4 py-2.5 text-sm bg-transparent border focus:outline-none transition-colors",
              isDark ? "border-cream/15 placeholder:text-cream/30 focus:border-cream/40" : "border-border/60 placeholder:text-muted-foreground focus:border-foreground/40"
            )}
          />
          <input
            type="tel"
            placeholder="Phone (optional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={cn(
              "rounded-lg px-4 py-2.5 text-sm bg-transparent border focus:outline-none transition-colors",
              isDark ? "border-cream/15 placeholder:text-cream/30 focus:border-cream/40" : "border-border/60 placeholder:text-muted-foreground focus:border-foreground/40"
            )}
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className={cn(
            "btn-pill text-[13px] font-semibold",
            isDark ? "bg-cream text-forest hover:bg-cream-dark" : "bg-forest text-cream hover:bg-forest-deep",
            submitting && "opacity-60 cursor-not-allowed"
          )}
        >
          <Check className="h-3.5 w-3.5" /> {submitting ? "Sending..." : "Confirm booking"}
        </button>
        <p className={cn("text-xs mt-3", isDark ? "text-cream/40" : "text-muted-foreground/70")}>
          Sessions take place at our Bloubergstrand studio. Our biokineticist will email you to confirm.
        </p>
      </form>
    </div>
  );
};

export default BookingWidget;
