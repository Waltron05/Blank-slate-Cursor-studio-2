import { useState } from "react";
import SiteLayout from "@/components/site/SiteLayout";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";

import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import hero from "@/assets/hero-contact-studio.jpg";
import { toast } from "sonner";

const reasons = [
  "Biokinetic Assessment",
  "Chronic Disease Rehabilitation",
  "Post-Surgical Rehabilitation",
  "Functional Capacity Evaluation",
  "Sports Performance Testing",
  "Corporate Wellness Enquiry",
  "Other",
];

const hours = [
  { day: "Monday – Friday", time: "06:00 – 19:00" },
  { day: "Saturday", time: "08:00 – 13:00" },
  { day: "Sunday", time: "Closed" },
];

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    reason: reasons[0],
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          type: "contact",
          to: "UrbanCulture298@gmail.com",
          data: {
            name: form.name,
            email: form.email,
            phone: form.phone,
            reason: form.reason,
            message: form.message,
          },
        }),
      });

      if (!res.ok) throw new Error("Failed to send enquiry");

      toast.success("Thanks — your enquiry has been received.", {
        description: "Our biokineticist will be in touch within one working day.",
      });
      setForm({ name: "", email: "", phone: "", reason: reasons[0], message: "" });
    } catch {
      toast.error("Something went wrong", {
        description: "Your message could not be sent. Please try again or contact us directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteLayout>
      <PageHero
        image={hero}
        eyebrow="Get in touch"
        title={
          <>
            Let's start your <span className="italic">movement</span> journey
          </>
        }
        description="Book an assessment, ask a question or send our biokineticist a message — we respond personally."
        height="short"
      />


      {/* Contact methods */}
      <section className="container-x pb-20">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              icon: Phone,
              label: "Get in Touch",
              value: "Tap to call",
              sub: "Mon–Fri · 06:00 – 19:00",
              href: "tel:+27813505949",
            },
            {
              icon: Mail,
              label: "Email us",
              value: "UrbanCulture298@gmail.com",
              sub: "Replies within 1 working day",
              href: "mailto:UrbanCulture298@gmail.com",
            },
            {
              icon: MapPin,
              label: "Visit the studio",
              value: "Bloubergstrand, Cape Town",
              sub: "South Africa, 7441",
              href: "#",
            },
          ].map((c, i) => (
            <Reveal key={c.label} delay={i * 120}>
              <a
                href={c.href}
                className="block bg-card rounded-xl p-6 border border-border/40 hover-lift h-full"
              >
                <div className="h-10 w-10 rounded-lg bg-mint/20 text-forest flex items-center justify-center mb-4">
                  <c.icon className="h-4.5 w-4.5" />
                </div>
                <p className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground mb-2">
                  {c.label}
                </p>
                <p className="text-lg font-serif mb-1">{c.value}</p>
                <p className="text-sm text-muted-foreground">{c.sub}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Form + sidebar */}
      <section className="container-x pb-24">
        <div className="grid lg:grid-cols-3 gap-8">
          <Reveal className="lg:col-span-2">
            <form
              onSubmit={onSubmit}
              className="bg-card rounded-xl p-8 md:p-10 border border-border/40"
            >
              <h2 className="text-2xl md:text-3xl font-serif mb-2">
                Send us a <span className="italic">message</span>
              </h2>
              <p className="text-muted-foreground text-[15px] mb-8">
                Fill in the form and our biokineticist will respond personally.
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground mb-2 block">
                    Full name
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-background border border-border/60 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-foreground/40 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground mb-2 block">
                    Email address
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-background border border-border/60 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-foreground/40 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground mb-2 block">
                    Phone (optional)
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-background border border-border/60 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-foreground/40 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground mb-2 block">
                    Reason for enquiry
                  </label>
                  <select
                    value={form.reason}
                    onChange={(e) => setForm({ ...form, reason: e.target.value })}
                    className="w-full bg-background border border-border/60 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-foreground/40 transition-colors"
                  >
                    {reasons.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground mb-2 block">
                  Tell us a little more
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-background border border-border/60 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-foreground/40 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-pill bg-forest text-cream hover:bg-forest-deep text-[13px] mt-6 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send className="h-3.5 w-3.5" /> {submitting ? "Sending..." : "Send enquiry"}
              </button>
              <p className="text-xs text-muted-foreground/70 mt-3">
                By submitting this form you agree to our privacy policy. We never share your details.
              </p>
            </form>
          </Reveal>

          <Reveal delay={150}>
            <aside className="space-y-4">
              <div className="bg-forest text-cream rounded-xl p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <Clock className="h-4 w-4 text-cream/60" />
                  <h3 className="text-lg font-serif">Studio hours</h3>
                </div>
                <ul className="space-y-2.5">
                  {hours.map((h) => (
                    <li
                      key={h.day}
                      className="flex justify-between text-sm border-b border-cream/10 pb-2.5 last:border-0 last:pb-0"
                    >
                      <span className="text-cream/65">{h.day}</span>
                      <span className="font-medium">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-card border border-border/40 rounded-xl p-6">
                <h3 className="text-lg font-serif mb-2.5">Book online</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  Prefer to skip the form? Pick a time directly from our live calendar and
                  confirm your session in under a minute.
                </p>
                <a href="/book" className="btn-pill bg-forest text-cream hover:bg-forest-deep text-[13px]">
                  Open booking calendar
                </a>
              </div>

              <div className="bg-mint/15 border border-mint/20 rounded-xl p-6">
                <h3 className="text-lg font-serif mb-2.5">Emergency?</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  Biokinetics is non-emergency rehabilitation care. For urgent medical issues
                  please contact your GP or nearest emergency department.
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section className="container-x pb-24">
        <Reveal>
          <h3 className="text-xl md:text-2xl font-serif text-forest mb-5">Find Us</h3>
          <div className="relative w-full rounded-xl overflow-hidden border border-border/40" style={{ height: "400px" }}>
            <iframe
              title="BioPlex location — Bloubergstrand, Cape Town"
              src="https://www.google.com/maps?q=Bloubergstrand%2C%20Cape%20Town%2C%207441%2C%20South%20Africa&output=embed"
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </SiteLayout>
  );
};

export default Contact;
