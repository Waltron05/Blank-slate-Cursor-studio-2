import { ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  /** Render extra content (e.g. <br/> + italic span) after the animated words */
  trailing?: ReactNode;
  /** Stagger delay in ms between words */
  stagger?: number;
};

/**
 * Word-by-word reveal heading. Each word slides up + fades in
 * once the element scrolls into view.
 */
const AnimatedHeading = ({
  text,
  className,
  as: Tag = "h2",
  trailing,
  stagger = 70,
}: Props) => {
  const ref = useRef<HTMLHeadingElement>(null);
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
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <Tag ref={ref} className={cn("font-serif overflow-visible", className)}>
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          className="inline-block align-bottom overflow-visible"
          style={{ overflow: "visible" }}
        >
          <span
            className="inline-block will-change-transform"
            style={{
              transform: visible ? "translateY(0)" : "translateY(110%)",
              opacity: visible ? 1 : 0,
              transition: `transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${
                i * stagger
              }ms, opacity 0.6s ease ${i * stagger}ms`,
            }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
      {trailing}
    </Tag>
  );
};

export default AnimatedHeading;
