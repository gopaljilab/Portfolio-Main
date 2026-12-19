import { useEffect, useRef, useState } from "react";
import { skills, type Skill } from "../components/sections/arcana/skillsData";

export function Skills() {
  const [selected, setSelected] = useState(4);
  const modal = useRef<HTMLDialogElement>(null);
  const skill: Skill = skills[selected];
  useEffect(() => {
    const mobile = matchMedia("(max-width: 820px)");
    const close = () => modal.current?.close();
    mobile.addEventListener("change", close);
    return () => mobile.removeEventListener("change", close);
  }, []);
  const details = (
    <>
      <div className="skill-title">
        <img src={`/paper/skill${selected}.webp`} alt={skill.mascot} />
        <div>
          <div className="mini">{skill.category}</div>
          <h3>{skill.name}</h3>
        </div>
      </div>
      <div className="detail-block">
        <h4>Where I learned</h4>
        <p>{skill.source}</p>
      </div>
      <div className="detail-block">
        <h4>What I learned</h4>
        <ul>
          {skill.topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>
      <div className="detail-block">
        <h4>Used in</h4>
        <p>
          {skill.uses.map(({ label, href }, index) => (
            <span key={label}>
              {index > 0 && " · "}
              {href ? (
                <a href={href} onClick={() => modal.current?.close()}>
                  {label}
                </a>
              ) : (
                label
              )}
            </span>
          ))}
        </p>
      </div>
    </>
  );
  return (
    <div className="skill-layout">
      <div
        className="skill-cards"
        role="group"
        aria-label="Choose a technology"
      >
        {skills.map((item, i) => (
          <button
            id={`arc-${item.id}`}
            className="skill"
            aria-pressed={i === selected}
            key={item.id}
            onClick={() => {
              setSelected(i);
              if (matchMedia("(max-width: 820px)").matches) {
                modal.current?.showModal();
                modal.current
                  ?.querySelector("button")
                  ?.focus({ preventScroll: true });
              }
            }}
          >
            <img src={`/paper/skill${i}.webp`} loading="lazy" alt="" />
            <span>{item.name}</span>
          </button>
        ))}
      </div>
      <div id="skillDetail" className="card skill-detail" aria-live="polite">
        {details}
      </div>
      <dialog
        className="skill-modal"
        ref={modal}
        aria-label={skill.name}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
      >
        <div>
          {details}
          <button
            className="btn outline"
            onClick={() => modal.current?.close()}
          >
            Back to cards
          </button>
        </div>
      </dialog>
    </div>
  );
}
