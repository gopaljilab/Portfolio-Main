import { useRef, useState } from "react";
import { ArrowUp, BookOpen, CodeXml, GraduationCap, Sparkle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useLenis } from "@/components/layout/SmoothScrollProvider";
import { skills, type MascotId } from "./arcana/skillsData";
import { SkillMascot } from "./arcana/SkillMascot";
import "./arcana/skills.css";

type Card = typeof skills[number];

function SkillCard({ skill, selected, onSelect }: {
  skill: Card;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button type="button" id={`arc-${skill.id}`} className="arc-card"
      aria-pressed={selected} aria-controls="arc-panel"
      data-cursor="Explore" onClick={onSelect}>
      <span className="arc-medal" aria-hidden="true"><span>{skill.numeral}</span></span>
      <span className="arc-print" aria-hidden="true">
        <span className="arc-rays" aria-hidden="true" />
        <Sparkle className="arc-star" aria-hidden="true" />
        <Sparkle className="arc-star" aria-hidden="true" />
        <SkillMascot id={skill.id} />
      </span>
      <span className="arc-label">{skill.name}</span>
      {selected && <svg aria-hidden="true" className="arc-flash" viewBox="0 0 32 56" fill="var(--lime)" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M30 18 9 7 14 1ZM26 27 1 30 2 21ZM28 36 10 53 6 45Z"/>
      </svg>}
    </button>
  );
}

function SkillDetails({ skill }: { skill: Card }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className="arc-sheet" initial={reduced ? false : { opacity: 0.5, y: 5 }}
      animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }}>
      <div className="arc-title">
        <span className="arc-medal">{skill.numeral}</span>{skill.title}
        <Sparkle aria-hidden="true" />
      </div>
      <div className="arc-intro">
        <div className="arc-portrait"><SkillMascot id={skill.id} label={skill.mascot} /></div>
        <div>
          <h3 className={skill.name.length > 9 ? "arc-long" : undefined}>{skill.name}</h3>
          <span className="arc-pill">{skill.category}</span>
          <p>{skill.description}</p>
        </div>
      </div>
      <div className="arc-row">
        <BookOpen aria-hidden="true" />
        <div><h4 className="arc-pill">Where I learned</h4><p>{skill.source}</p></div>
      </div>
      <div className="arc-row">
        <GraduationCap aria-hidden="true" />
        <div><h4 className="arc-pill">What I learned</h4>
          <ul>{skill.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
        </div>
      </div>
      <div className="arc-row">
        <CodeXml aria-hidden="true" />
        <div><h4 className="arc-pill">Used in</h4>
          <p>{skill.uses.map((use, index) => (
            <span key={use.label}>
              {index > 0 && " · "}
              {"href" in use && use.href
                ? <a href={use.href} target={use.href.startsWith("#") ? undefined : "_blank"} rel="noopener noreferrer">{use.label}</a>
                : use.label}
            </span>
          ))}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function Skills() {
  const [active, setActive] = useState<MascotId>("java");
  const current = skills.find(skill => skill.id === active)!;
  const panel = useRef<HTMLElement>(null);
  const lenis = useLenis();

  function reveal(element: HTMLElement | null) {
    if (!element) return;
    element.focus({ preventScroll: true });
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis?.current && !reduced) {
      // A numeric target avoids applying both Lenis and CSS anchor offsets.
      const top = window.scrollY + element.getBoundingClientRect().top;
      lenis.current.scrollTo(top - (element === panel.current ? 96 : 112), { duration: 0.6 });
    } else {
      element.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
    }
  }

  function select(id: MascotId) {
    setActive(id);
    if (matchMedia("(max-width: 959px)").matches) {
      requestAnimationFrame(() => reveal(panel.current));
    }
  }

  return (
    <section id="skills" className="arcana" aria-labelledby="arc-heading">
      <div className="arc-wrap">
        <div className="arc-rule"><span>04.1 / The Tech Arcana</span><Sparkle aria-hidden="true" /></div>
        <h2 id="arc-heading">The tools behind what I <mark>build.</mark></h2>
        <p className="arc-caption">{skills.length} technologies · tap a card to explore the journey</p>
        <div className="arc-layout">
          <div className="arc-deck" role="group" aria-label="Choose a technology">
            {skills.map(skill => <SkillCard key={skill.id} skill={skill} selected={active === skill.id}
              onSelect={() => select(skill.id)} />)}
          </div>
          <aside id="arc-panel" tabIndex={-1} ref={panel} aria-label={`${current.name} skill details`}>
            <SkillDetails key={current.id} skill={current} />
            <button type="button" className="arc-back" onClick={() => reveal(document.getElementById(`arc-${active}`))}>
              <ArrowUp aria-hidden="true" size={16}/>Back to cards
            </button>
          </aside>
        </div>
        <span className="sr-only" role="status">{current.name} selected. {current.category}. {current.description}</span>
      </div>
    </section>
  );
}
