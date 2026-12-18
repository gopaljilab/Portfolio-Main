import { useRef, useEffect } from "react";
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { OPEN_SOURCE_STATS } from "@/data/openSourceContributions";
import "./hero.css";
import { gsap } from "@/lib/gsap";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-label-reveal",
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" },
      );
      gsap.fromTo(
        ".hero-title-reveal",
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 0.85, delay: 0.15, ease: "power3.out" },
      );
      gsap.fromTo(
        ".hero-sub-reveal",
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.7, delay: 0.35, ease: "power3.out" },
      );
      gsap.fromTo(
        ".hero-actions-reveal",
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.65, delay: 0.5, ease: "power3.out" },
      );
      gsap.fromTo(
        ".hero-portrait-frame",
        { autoAlpha: 0, scale: 0.96 },
        { autoAlpha: 1, scale: 1, duration: 0.9, delay: 0.25, ease: "power2.out" },
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={heroRef} className="cover bg-background text-foreground">
      <div className="cover-layout">
        <div className="cover-copy">
          <p className="hero-label-reveal cover-status">Open to internships</p>
          <h1 id="portfolio-heading" tabIndex={-1} className="hero-title-reveal focus-visible:outline-0">
            Engineering ideas<br />into <em className="text-primary">impact.</em>
          </h1>
          <div className="hero-sub-reveal">
            <p>I’m Gopal Gupta, a Java full-stack developer building reliable backend systems and thoughtful web experiences.</p>
            <ul className="cover-stack" aria-label="Core technologies">
              {["Java", "Spring Boot", "React", "PostgreSQL"].map(skill => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
          <div className="hero-actions-reveal cover-actions">
            <a href="#projects" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Explore my work <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="/resume.pdf" download="Gopal_Gupta_Resume.pdf" className="border border-current hover:text-primary">
              Download CV <ArrowDown aria-hidden="true" />
            </a>
            <div className="cover-social">
              <a href="https://github.com/gopaljilab" target="_blank" rel="noopener noreferrer" aria-label="Gopal Gupta on GitHub">
                <Github aria-hidden="true" fill="currentColor" />
              </a>
              <a href="https://www.linkedin.com/in/guptagopal001/" target="_blank" rel="noopener noreferrer" aria-label="Gopal Gupta on LinkedIn">
                <Linkedin aria-hidden="true" />
              </a>
            </div>
          </div>
          <ul className="cover-stats" aria-label="Portfolio highlights">
            <li><em>{PROJECTS.length}</em> Featured builds</li>
            <li><em>{OPEN_SOURCE_STATS.mergedPRs}</em> PRs merged</li>
            <li><em>2</em> Internships</li>
          </ul>
        </div>
        <figure>
          <div className="hero-portrait-frame">
            <div className="cover-photo" role="img" aria-label="Portrait of Gopal Gupta" />
          </div>
          <figcaption>Gopal Gupta <span /> Bengaluru, India</figcaption>
        </figure>
      </div>
    </section>
  );
}
