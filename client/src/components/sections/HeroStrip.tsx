import { useLayoutEffect, useRef } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";

const topics = [
  "Systems architecture",
  "Open source",
  "Full-stack TypeScript",
  "GSAP & Lenis",
  "Distributed cloud",
];

export function HeroStrip() {
  const strip = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const entry = useMotionValue(0);
  const travel = useMotionValue(1);

  useLayoutEffect(() => {
    const element = strip.current!;
    const measure = () => {
      const top = element.getBoundingClientRect().top + window.scrollY;
      const start = Math.max(0, top - window.innerHeight);
      entry.set(start);
      travel.set(Math.max(1, top + element.offsetHeight - start));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    const hero = element.previousElementSibling;
    if (hero) observer.observe(hero);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [entry, travel]);

  // Start at the first label even when the strip is already visible on load.
  const x = useTransform(() => {
    const progress = (scrollY.get() - entry.get()) / travel.get();
    return `${-50 * Math.max(0, Math.min(1, progress))}%`;
  });

  return (
    <div ref={strip} className="hero-strip" aria-hidden="true">
      <motion.div className="hero-strip-track" style={{ x }}>
        {[0, 1].map(copy => (
          <div className="hero-strip-group" key={copy}>
            {topics.map(topic => (
              <span key={topic}>{topic}</span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
