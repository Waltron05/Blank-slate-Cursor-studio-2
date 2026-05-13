import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export type AccordionItem = {
  title: string;
  description: string;
  cta?: string;
  href?: string;
};

type Props = {
  items: AccordionItem[];
  variant?: "dark" | "light";
};

const ServiceAccordion = ({ items, variant = "dark" }: Props) => {
  const [open, setOpen] = useState<number | null>(0);

  const isDark = variant === "dark";

  return (
    <div className={cn("rounded-xl overflow-hidden", isDark ? "bg-forest text-cream" : "bg-cream-dark text-foreground")}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.title}
            className={cn(
              "border-b last:border-b-0",
              isDark ? "border-cream/8" : "border-foreground/8"
            )}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-6 px-5 md:px-8 py-4 md:py-5 text-left transition-colors"
            >
              <span className="font-serif text-base md:text-xl">{item.title}</span>
              <span
                className={cn(
                  "h-7 w-7 md:h-8 md:w-8 rounded-full flex items-center justify-center shrink-0 transition-colors",
                  isDark
                    ? isOpen ? "bg-cream text-forest" : "bg-cream/8 text-cream/60"
                    : isOpen ? "bg-forest text-cream" : "bg-foreground/8 text-foreground/50"
                )}
              >
                {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              </span>
            </button>
            <div
              className={cn(
                "grid transition-all duration-500 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 md:px-8 pb-6 max-w-2xl">
                  <p className={cn("text-sm leading-relaxed", isDark ? "text-cream/60" : "text-muted-foreground")}>
                    {item.description}
                  </p>
                  {item.cta && item.href && (
                    <Link
                      to={item.href}
                      className={cn(
                        "btn-pill mt-4 text-[13px]",
                        isDark
                          ? "bg-cream text-forest hover:bg-cream-dark"
                          : "bg-forest text-cream hover:bg-forest-deep"
                      )}
                    >
                      {item.cta}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ServiceAccordion;
