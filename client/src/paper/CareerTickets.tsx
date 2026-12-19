import { motion, onScrollFrame } from "./motion";
import { useEffect, useRef, useState } from "react";
import "./tickets.css";

const roles = [
  {
    date: "May–Aug 2026",
    title: "Project Admin & Contributor",
    org: "GirlScript Summer of Code",
    detail: "Managed repository roadmaps, triaged issues, mentored contributors and reviewed pull requests for full-stack modules.",
    mark: "M-23 -27a11 11 0 1 1 0 -22a11 11 0 1 1 0 22V26a11 11 0 1 1 0 22a11 11 0 1 1 0 -22M-23 -12Q28 -12 28 22a11 11 0 1 1 0 22a11 11 0 1 1 0 -22",
    color: "#ffdbab",
    kind: "Mentorship",
  },
  {
    date: "Jan–Feb 2026",
    title: "ECWoC’26 Contributor",
    org: "Elite Coders",
    detail: "Contributed Spring Boot request-mapping fixes, DAO test refactoring and collaborative pull request reviews.",
    mark: "M-16 -32L-50 0L-16 32M16 -32L50 0L16 32",
    color: "#bbd2ba",
    kind: "Open source",
  },
  {
    date: "Nov 2025–Jan 2026",
    title: "Open Source Contributor",
    org: "Social Winter of Code 2025",
    detail: "Fixed pagination, contributed OpenAPI documentation and improved the contributor onboarding guide.",
    mark: "M0 -50V50M-44 -25L44 25M44 -25L-44 25M-14 -41L0 -27L14 -41M-14 41L0 27L14 41",
    color: "#b4d2e1",
    kind: "Open source",
  },
  {
    date: "Dec 2024–Feb 2025",
    title: "Java Intern",
    org: "NativeSoftTech",
    detail: "Built REST endpoints for an employee management module, worked with Spring Boot and Hibernate, and tested and debugged authentication logic.",
    mark: "M-40 -12H28V9Q28 35 0 35H-10Q-40 35 -40 9ZM28 -9Q65 -9 45 13L27 17M-20 -30L-12 -45M3 -30L11 -45",
    color: "#ffb69e",
    kind: "Internship",
  },
  {
    date: "Dec 2024–Jan 2025",
    title: "SQL Intern",
    org: "RD Infro Technology",
    detail: "Wrote more than 30 queries, normalized 10,000 records across 12 tables and created indexed views for monthly reports.",
    mark: "M-42 -29A42 15 0 1 0 42 -29A42 15 0 1 0 -42 -29V29A42 15 0 0 0 42 29V-29M-42 0A42 15 0 0 0 42 0",
    color: "#e9cf89",
    kind: "Internship",
  },
  {
    date: "Jul–Sep 2023",
    title: "Java with JSP Training",
    org: "Arcane Programming Infotech",
    detail: "Completed Java Server Pages and MVC training, building a CRUD student portal using JSP, Servlets and JDBC.",
    mark: "M-50 -32Q-20 -37 0 -21Q20 -37 50 -32V34Q20 29 0 43Q-20 29 -50 34ZM0 -21V43",
    color: "#d2c3e4",
    kind: "Training",
  },
];

const last = roles.length - 1;
const number = (index: number) => String(index + 1).padStart(2, "0");

export function CareerTickets() {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const [active, setActive] = useState(0);

  function bounds() {
    const outer = section.current!;
    const inner = panel.current!;
    return {
      start: outer.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(inner).top),
      distance: outer.offsetHeight - inner.offsetHeight,
    };
  }

  useEffect(() => {
    const outer = section.current!;
    const inner = panel.current!;
    const cards = stack.current!.querySelectorAll("article");
    let frame = 0;
    let previous = -1;
    function draw() {
      frame = 0;
      const { start, distance } = bounds();
      if (!distance) {
        previous = -1;
        return;
      }
      const position = last * Math.min(1, Math.max(0, (scrollY - start) / distance));
      if (previous === position) return;
      previous = position;
      setActive(Math.round(position));
      inner.style.setProperty("--progress", String(position / last));
      cards.forEach((card, i) => {
        const behind = Math.min(3, Math.max(0, i - position));
        const away = Math.min(1, Math.max(0, position - i));
        card.style.transform = `translate(${behind * 1.1 - away * 61}%, ${behind * 2.1 - away * 31}%) rotate(${behind * 1.25 - away * 17}deg) scale(${1 - behind * .018})`;
        card.style.opacity = String(Math.max(0, Math.min(1, 4 - i + position, 1.4 - away * 2.8)));
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const reduced = motion;
    function measure() {
      outer.classList.toggle("compact", reduced.matches || inner.offsetHeight > window.innerHeight - 79);
      schedule();
    }
    const observer = new ResizeObserver(measure);
    reduced.addEventListener("change", measure);
    measure();
    observer.observe(outer);
    observer.observe(inner);
    window.addEventListener("resize", measure);
    const unsubscribe = onScrollFrame(draw, outer);
    draw();
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", measure);
      unsubscribe();
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame);
    };
  }, []);

  function select(index: number) {
    const target = (index + roles.length) % roles.length;
    const { start, distance } = bounds();
    if (!distance) setActive(target);
    else window.scrollTo({ top: start + distance * target / last, behavior: "smooth" });
  }

  return (
    <section className="career" id="experience" ref={section} aria-labelledby="career-title"
      onKeyDown={e => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          select(active + (e.key === "ArrowLeft" ? -1 : 1));
        }
      }}>
      <div className="career-panel" ref={panel} style={{ "--step": active / last } as React.CSSProperties}>
        <a className="jump" href="#skills">Skip experience ↓</a>
        <div className="eyebrow">Career tickets &nbsp; / &nbsp; 2023–2026</div>
        <h2 className="heading" id="career-title">Experience &amp; <em>open source.</em></h2>
        <div className="career-layout">
          <div className="ticket-stack" ref={stack}
            onPointerDown={e => {
              startX.current = e.clientX;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerUp={e => {
              const delta = startX.current - e.clientX;
              if (Math.abs(delta) > 50) select(active + Math.sign(delta));
            }}>
            {roles.map((role, i) => (
              <article key={role.org} aria-hidden={active !== i}
                style={{ backgroundColor: role.color, zIndex: last - i }}>
                <div className="ticket-stub"><b>GG &nbsp; / &nbsp; {number(i)}</b>{role.date}</div>
                <div className="ticket-content">
                  <svg viewBox="-72 -72 144 144" aria-hidden="true" fill="none" stroke="currentColor">
                    <circle r="66" strokeWidth="2" strokeDasharray="2 4"/>
                    <path d={role.mark} strokeWidth="7"/>
                  </svg>
                  <h3>{role.title}</h3>
                  <strong>{role.org}</strong>
                  <p>{role.detail}</p>
                </div>
                <div className="ticket-stub"><b>{role.kind}</b><span aria-hidden="true"/></div>
              </article>
            ))}
          </div>
          <div className="ticket-controls">
            <div className="eyebrow">Ticket index <span>{number(last)} roles</span></div>
            <div className="ticket-current">{roles[active].org}</div>
            <div className="ticket-index" role="group" aria-label="Select experience">
              {roles.map(({org, date}, i) => (
                <button key={org} aria-label={org} aria-current={i === active ? "step" : undefined}
                  onClick={() => select(i)}>
                  <small>{number(i)}</small>
                  <span>{org}<time>{date}</time></span>
                </button>
              ))}
            </div>
            <div className="ticket-nav">
              <small aria-live="polite">{number(active)} / {number(last)}
                <span>{active === last ? " · ↑ Scroll back" : " · ↓ Scroll to explore"}</span>
              </small>
              <button aria-label="Previous role" onClick={() => select(active - 1)}>←</button>
              <button aria-label="Next role" onClick={() => select(active + 1)}>→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
