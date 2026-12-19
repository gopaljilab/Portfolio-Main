import { motion, onScrollFrame } from "./motion";
import { useEffect, useRef, useState } from "react";
import "./notebook.css";

const passages = [
  ["काकचेष्टा", "Keep trying like a crow."],
  ["बको ध्यानं", "Focus like a heron."],
  ["श्वाननिद्रा तथैव च ।", "Sleep lightly like a dog."],
  ["अल्पहारी", "Eat in moderation."],
  ["गृहत्यागी", "Step away from distractions."],
  ["विद्यार्थी पञ्च लक्षणम् ॥", "These are the five qualities of a student."],
];
const hindi = [
  "कौए की तरह निरंतर प्रयास करो।", "बगुले की तरह एकाग्र रहो।",
  "कुत्ते की तरह सतर्क होकर सोओ।", "संयम से भोजन करो।",
  "ध्यान भटकाने वाली चीज़ों से दूर रहो।", "ये विद्यार्थी के पाँच गुण हैं।",
];
const last = passages.length - 1;
const opening = 0.36;

function Mandala() {
  return (
    <svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i} transform={`rotate(${22.5 * i})`}>
          <path d="M0 0Q-31 -42 0 -84Q31 -42 0 0M0 -24V-75M-5 -78Q0 -90 5 -78"/>
          <circle cy="-94" r="2" fill="currentColor"/>
        </g>
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} transform={`rotate(${30 * i})`} d="M0 0Q-26 -28 0 -54Q26 -28 0 0" fill="var(--petal)"/>
      ))}
      <circle r="19" fill="currentColor"/>
      <circle r="12" stroke="var(--petal)" strokeDasharray="2 2"/>
    </svg>
  );
}

function ReadPassage({ text }: { text: string }) {
  const [voice, setVoice] = useState<SpeechSynthesisVoice>();
  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const findVoice = () => setVoice(synth.getVoices().find(v => v.localService && /^sa(-|$)/i.test(v.lang)));
    findVoice();
    synth.addEventListener("voiceschanged", findVoice);
    return () => synth.removeEventListener("voiceschanged", findVoice);
  }, []);
  if (!voice) return null;
  return <button className="translation" onClick={() => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = voice.lang;
    speech.voice = voice;
    window.speechSynthesis.speak(speech);
  }}>Listen</button>;
}

export function LastPage() {
  const [translated, translate] = useState(false);
  const area = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<"closed" | "turning" | "open" | "static">("closed");
  const readable = phase === "open" || phase === "static";

  function bounds() {
    const outer = area.current!;
    const inner = panel.current!;
    return {
      start: outer.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(inner).top),
      distance: outer.offsetHeight - inner.offsetHeight,
    };
  }

  useEffect(() => {
    const outer = area.current!;
    const inner = panel.current!;
    const reduced = motion;
    let frame = 0;
    let previous = -1;
    function update() {
      frame = 0;
      const { start, distance } = bounds();
      if (!distance) {
        previous = -1;
        setPhase("static");
        return;
      }
      const progress = Math.max(0, Math.min(1, (scrollY - start) / distance));
      if (progress === previous) return;
      previous = progress;
      // Ease the hinge first, then use the remaining travel to read the verse.
      const u = Math.min(1, progress / opening);
      const turn = u * u * (3 - 2 * u);
      const passage = Math.max(0, (progress - opening) / (1 - opening)) * last;
      inner.style.setProperty("--turn", String(turn));
      inner.style.setProperty("--rotation", passage * 36 + "deg");
      setPhase(u >= .998 ? "open" : scrollY > start + 1 ? "turning" : "closed");
      setActive(Math.round(passage));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function measure() {
      outer.classList.toggle("unfolded", reduced.matches || inner.offsetHeight > innerHeight - 79);
      schedule();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(inner);
    observer.observe(outer);
    reduced.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    const unsubscribe = onScrollFrame(update, outer);
    measure();
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      unsubscribe();
      cancelAnimationFrame(frame);
    };
  }, []);

  function go(index: number) {
    const { start, distance } = bounds();
    if (!distance) {
      setActive(Math.max(0, index));
      return;
    }
    const progress = index < 0 ? 0 : opening + (1 - opening) * index / last;
    window.scrollTo({ top: start + distance * progress, behavior: "smooth" });
  }

  const count = `0${active + 1} / 0${passages.length}`;
  return (
    <div className="last-page" ref={area} onKeyDown={event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        go(event.key === "ArrowLeft" ? active - 1 : readable ? Math.min(last, active + 1) : 0);
      }
    }}>
      <div className="notebook-panel" ref={panel}>
        <div className="notebook">
          <div className="verse-page" aria-hidden={!readable}>
            <small>From my notebook</small>
            <h2>Shared with me by <em>my father.</em></h2>
            <div lang="sa">
              {passages.map(([text], i) => (
                <button key={text} disabled={!readable} aria-pressed={active === i} onClick={() => go(i)}>
                  {text}
                </button>
              ))}
            </div>
          </div>
          <div className="meaning-page" aria-hidden={!readable}>
            <Mandala />
            <p lang={translated ? "hi" : "en"} aria-live="polite">{translated ? hindi[active] : passages[active][1]}</p>
            <button className="translation" disabled={!readable} onClick={() => translate(!translated)}>
              {translated ? "English" : "हिन्दी"}
            </button>
            {readable && <ReadPassage text={passages[active][0]} />}
            <small>Passage {count}</small>
          </div>
          <button className="book-cover" aria-label="Open notebook" disabled={readable}
            aria-hidden={readable} onClick={() => go(0)}>
            <small>Gopal Gupta</small>
            <Mandala />
            <strong>From my father</strong>
            <small>✦ &nbsp; The last page &nbsp; ✦</small>
          </button>
        </div>
        <a className="jump" href="#home">Back to top ↑</a>
        <div className="book-controls">
          <button aria-label={active ? "Previous phrase" : "Close notebook"}
            disabled={phase === "closed" || (phase === "static" && !active)}
            onClick={() => go(active - 1)}>←</button>
          <small>{readable ? (phase === "static" ? "Tap" : "Scroll") + " to explore · " + count
            : phase === "closed" ? "↓ Scroll to open" : "↓ Keep scrolling"}</small>
          <button aria-label={readable ? "Next phrase" : "Reveal verse"} disabled={active === last}
            onClick={() => go(readable ? active + 1 : 0)}>→</button>
        </div>
      </div>
    </div>
  );
}
