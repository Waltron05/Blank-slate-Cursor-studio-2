import { ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "up" | "fade" | "scale" */
  variant?: "up" | "fade" | "scale";
};

/**
 * Lightweight scroll-reveal wrapper using IntersectionObserver.
 */
const Reveal = ({ children, className, delay = 0, variant = "up" }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hidden =
    variant === "up"
      ? "opacity-0 translate-y-8"
      : variant === "scale"
      ? "opacity-0 scale-95"
      : "opacity-0";
  const shown = "opacity-100 translate-y-0 scale-100";

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        visible ? shown : hidden,
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default Reveal;
