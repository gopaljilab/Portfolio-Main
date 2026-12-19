import { onScrollFrame } from "./motion";
import { useEffect, useRef, useState } from "react";
import landscape from "./ascent.svg";
import hills from "./hills.svg";
import "./ascent.css";

const stops = [
  [
    "B.E. in Computer Science & Engineering",
    "Bangalore Technological Institute",
    "Lateral entry · Focus on distributed systems, DBMS and advanced algorithms.",
    "2025–2028 (Expected)",
  ],
  [
    "Diploma in Computer Science & Engineering",
    "Mahamaya Polytechnic of Information Technology",
    "Foundation in data structures, object-oriented programming, SQL and web technologies.",
    "2021–2024",
  ],
  [
    "High School (Class 10)",
    "J A S Inter College, Khurja",
    "UP Board",
    "Completed in 2021",
  ],
  [
    "Advance Diploma in IT & System Management",
    "Trivedi College of IT & Management",
    "450-hour diploma in information systems, system architecture and IT management.",
    "2018–2019",
  ],
].reverse();
const last = stops.length - 1;
const number = (i: number) => String(i + 1).padStart(2, "0");

export function AcademicAscent() {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [title, school, detail, date] = stops[active];

  function geometry() {
    const outer = section.current!;
    const inner = panel.current!;
    return {
      start: outer.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(inner).top),
      distance: outer.offsetHeight - inner.offsetHeight,
    };
  }

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const { start, distance } = geometry();
      if (!distance) return;
      const progress = Math.min(1, Math.max(0, (window.scrollY - start) / distance));
      panel.current!.style.setProperty("--progress", String(progress));
      setActive(Math.round(progress * last));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(section.current!);
    observer.observe(panel.current!);
    const unsubscribe = onScrollFrame(update, section.current!);
    update();
    return () => {
      observer.disconnect();
      unsubscribe();
      cancelAnimationFrame(frame);
    };
  }, []);

  function jump(i: number) {
    const { start, distance } = geometry();
    if (distance) {
      window.scrollTo({ top: start + distance * i / last, behavior: "smooth" });
    } else {
      setActive(i);
    }
  }

  return (
    <section ref={section} id="education" className="ascent" aria-labelledby="ascent-title">
      <div ref={panel} className="ascent-panel" style={{ "--stop": active / last } as React.CSSProperties}>
        <div className="eyebrow">Academic background</div>
        <a className="jump" href="#achievements">Skip education ↓</a>
        <div className="ascent-row">
          <h2 id="ascent-title">Education &amp; <em>foundations.</em></h2>
          <small>Academic ascent / {number(active)} — {number(last)}</small>
        </div>
        <svg className="ascent-scene" viewBox="0 0 1200 450" preserveAspectRatio="none" aria-hidden="true">
          <rect className="sunset" width="1200" height="450" />
          <circle cx="850" cy="233" r="104" />
          <image className="hills" href={hills} x="-60" width="1320" height="450" preserveAspectRatio="none" />
          <image href={landscape} width="1200" height="450" preserveAspectRatio="none" />
          <path d="M0 150L1200 30" stroke="#162f29" strokeWidth="4" />
          <g className="ascent-car" fill="#18352f">
            <path d="M-24 2L24 -2M0 0V31L-20 50H20L0 31" stroke="#18352f" strokeWidth="8" fill="none"/>
            <rect x="-63" y="47" width="126" height="99" rx="24" fill="#c94924" stroke="#18352f" strokeWidth="6"/>
            <rect x="-55" y="59" width="110" height="47" rx="12" fill="#ffebbf" stroke="#18352f" strokeWidth="5"/>
            <path d="M-21 59V106M21 59V106" stroke="#18352f" strokeWidth="6"/>
            <path d="M-59 119H59" stroke="#ffe4b6" strokeWidth="5"/>
            <text textAnchor="middle" y="139" fontSize="16" fontWeight="bold" fill="#fff4dd">{number(active)}</text>
          </g>
        </svg>
        <div className="ascent-years" role="group" aria-label="Education milestones">
          {stops.map(([name, , , year], i) => (
            <button key={name} aria-current={active === i ? "step" : undefined}
              aria-label={year + ", " + name} onClick={() => jump(i)}>
              {year.replace("Completed in ", "").replace(" (Expected)", "").replace("–20", "–")}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <article key={title}>
            <div><small>{date}</small><h3>{title}</h3></div>
            <div><strong>{school}</strong><p>{detail}</p></div>
          </article>
        </div>
        <div className="ascent-row" aria-hidden="true">
          <small>{active === last ? "↑ Scroll back" : "↓ Scroll to explore"}</small>
          <small>Stop {number(active)} / {number(last)}</small>
        </div>
      </div>
    </section>
  );
}
