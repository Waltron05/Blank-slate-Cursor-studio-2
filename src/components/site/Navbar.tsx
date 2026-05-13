import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
  { to: "/blog", label: "Blog" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border/40 py-2"
          : "bg-transparent py-3"
      )}
    >
      <div className="container-x flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <img
            src={logo}
            alt="BioPlex"
            className={cn(
              "w-auto transition-all object-contain",
              scrolled ? "h-12 md:h-14 lg:h-[4.5rem]" : "h-14 md:h-[4.5rem] lg:h-20"
            )}
          />
          <span
            className={cn(
              "font-serif text-lg md:text-xl tracking-tight transition-colors",
              scrolled ? "text-foreground" : "text-cream"
            )}
          >
            Bio<span className="italic">Plex</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "text-[13px] font-medium transition-colors relative py-1 tracking-wide",
                  scrolled ? "text-foreground/70 hover:text-foreground" : "text-cream/80 hover:text-cream",
                  isActive && "text-foreground after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-current",
                  isActive && !scrolled && "text-cream"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href="tel:+27813505949"
            aria-label="Call BioPlex"
            className={cn(
              "btn-pill border text-[13px] transition-all duration-300",
              scrolled
                ? "border-border/60 bg-transparent text-foreground/70 hover:text-foreground hover:border-foreground/30"
                : "border-cream/20 bg-cream/5 text-cream/80 hover:bg-cream/15 hover:text-cream"
            )}
          >
            <Phone className="h-3.5 w-3.5" />
            Get in Touch
          </a>
          <Link
            to="/book"
            className={cn(
              "btn-pill text-[13px] font-semibold transition-all duration-300",
              scrolled
                ? "bg-forest text-cream hover:bg-forest-deep"
                : "bg-cream text-forest hover:bg-cream-dark"
            )}
          >
            Book Now
          </Link>
        </div>

        <button
          className={cn("lg:hidden p-2 rounded-full", scrolled ? "text-foreground" : "text-cream")}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border/40">
          <div className="container-x py-6 flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="text-foreground/80 py-3 border-b border-border/30 text-sm font-medium"
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-4 flex flex-wrap gap-2">
              <Link to="/book" className="btn-pill bg-forest text-cream font-semibold text-[13px]">
                Book Now
              </Link>
              <a href="tel:+27813505949" aria-label="Call BioPlex" className="btn-pill border border-border/60 text-foreground/70 text-[13px]">
                <Phone className="h-3.5 w-3.5" /> Get in Touch
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
