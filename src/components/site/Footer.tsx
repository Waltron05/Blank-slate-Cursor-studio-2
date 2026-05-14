import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Music2, Phone, Twitter, Youtube } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo.png";

const popularServices = [
  "Biokinetic Assessment",
  "Chronic Disease Rehabilitation",
  "Orthopaedic Rehabilitation",
  "Posture & Movement Analysis",
  "Strength & Conditioning",
  "Functional Capacity Evaluation",
  "Pre- & Post-Surgical Rehab",
  "Paediatric Movement Programmes",
  "Senior Mobility Programmes",
  "Corporate Wellness",
  "Performance Testing",
  "Exercise as Medicine",
];

const adviceHubs = [
  "Running",
  "Cycling",
  "Triathlon",
  "Strength Training",
  "Women's Health",
  "Men's Health",
  "Exercise is Medicine",
  "ACL Rehabilitation",
  "Lower Back Pain",
  "Diabetes & Movement",
  "Patient Information Guide",
];

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Book a session", to: "/book" },
  { label: "Contact", to: "/contact" },
  { label: "Blog", to: "/blog" },
];

const Footer = () => {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-forest text-cream rounded-t-[1.5rem] mt-16">
      {/* Footer CTA */}
      <div className="container-x pt-14 pb-10 border-b border-cream/8 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-2xl md:text-3xl font-serif leading-[1.2]">
            Book your <span className="italic">session</span> today
          </h3>
          <p className="mt-3 text-cream/55 text-sm max-w-md leading-relaxed">
            Take the first step toward better movement. Our biokineticist is ready to help.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Link to="/book" className="btn-pill bg-cream text-forest hover:bg-cream-dark font-semibold text-[13px]">
              Book Now
            </Link>
            <a href="tel:+27813505949" aria-label="Get in touch with BioPlex" className="btn-pill border border-cream/20 text-cream/80 hover:bg-cream/15 hover:text-cream font-semibold text-[13px]">
              <Phone className="h-3.5 w-3.5" />
              Get in Touch
            </a>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setEmail("");
          }}
          className="flex flex-col gap-3 md:max-w-sm md:ml-auto w-full"
        >
          <h4 className="text-[11px] uppercase tracking-[0.15em] text-cream/45">Subscribe to our newsletter</h4>
          <div className="flex items-center gap-2.5">
            <input
              type="email"
              required
              placeholder="Your email…"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-transparent border border-cream/15 rounded-full px-5 py-2.5 text-sm placeholder:text-cream/30 focus:outline-none focus:border-cream/40 transition-colors"
            />
            <button
              type="submit"
              className="btn-pill bg-cream text-forest hover:bg-cream-dark text-[13px] font-semibold"
            >
              Submit
            </button>
          </div>
        </form>
      </div>

      {/* Main footer */}
      <div className="container-x py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-4 space-y-5">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="BioPlex" className="h-9 w-9 object-contain" />
            <span className="font-serif text-base">
              Bio<span className="italic">Plex</span>
            </span>
          </Link>
          <p className="text-sm text-cream/55 leading-relaxed max-w-xs">
            Biokineticist-led care, combining evidence-based movement therapy and exercise prescription —
            for chronic conditions, rehabilitation and lifelong performance.
          </p>
          <div className="flex items-center gap-2.5">
            {[Linkedin, Instagram, Facebook, Youtube, Twitter, Music2].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-8 w-8 rounded-full border border-cream/15 flex items-center justify-center hover:bg-cream hover:text-forest transition-colors"
                aria-label="Social link"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-[11px] uppercase tracking-[0.15em] text-cream/40 mb-5">Popular Services</h4>
          <ul className="space-y-2">
            {popularServices.map((s) => (
              <li key={s}>
                <a href="#" className="text-sm text-cream/70 hover:text-cream transition-colors">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-[11px] uppercase tracking-[0.15em] text-cream/40 mb-5">Advice Hubs</h4>
          <ul className="space-y-2">
            {adviceHubs.map((s) => (
              <li key={s}>
                <a href="#" className="text-sm text-cream/70 hover:text-cream transition-colors">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-[11px] uppercase tracking-[0.15em] text-cream/40 mb-5">Quick Links</h4>
          <ul className="space-y-2">
            {quickLinks.map((s) => (
              <li key={s.to}>
                <Link to={s.to} className="text-sm text-cream/70 hover:text-cream transition-colors">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/8">
        <div className="container-x py-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-cream/40">
          <div className="flex flex-wrap gap-5">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms &amp; Conditions</a>
          </div>
          <p>&copy; {new Date().getFullYear()} BioPlex — Biokinetics &amp; Movement Health</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
