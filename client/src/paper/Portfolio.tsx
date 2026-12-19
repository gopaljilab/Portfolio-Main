import { Skills } from "./Skills";
import { Hands } from "./Hands";
import "./paper.css";
import "./motion.css";

export function Portfolio() {
  return (
    <>
      <div id="cursor" aria-hidden="true"></div>
      <dialog id="overture" aria-label="Portfolio Introduction">
        <div className="stage">
          <div id="illustration">
            <Hands />
          </div>
          <div className="welcome">
            Welcome to my <em>corner</em> of the internet.
          </div>
        </div>
        <button className="btn outline" id="skip">
          Skip intro
        </button>
      </dialog>
      <header className="top">
        <div className="wrap nav">
          <a className="brand" href="#home">
            <span className="mark">&lt;/&gt;</span> Gopal Gupta
          </a>
          <nav className="links" id="nav" aria-label="Portfolio">
            <a href="#home">Home</a>
            <a href="#projects">Work</a>
            <a href="#open-source">Open Source</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#achievements">Credentials</a>
            <a href="#out-in-the-world">Rooms</a>
            <a href="#trophy-cabinet">Trophies</a>
          </nav>
          <div className="nav-actions">
            <button
              className="round"
              id="theme"
              aria-label="Switch to dark theme"
            >
              ☾
            </button>
            <a className="contactbtn" href="#contact">
              Contact
            </a>
            <button
              className="menu"
              aria-label="Open navigation"
              aria-controls="nav"
              id="menu"
            >
              ☰
            </button>
          </div>
        </div>
        <div id="line"></div>
      </header>
      <main>
        <section className="hero" id="home">
          <div className="wrap hero-grid">
            <div>
              <div className="status">
                <span className="dot"></span>Open to internships
              </div>
              <h1 id="portfolio-heading" tabIndex={-1}>
                <span>Engineering ideas</span>{" "}
                <span>
                  into <em>impact.</em>
                </span>
              </h1>
              <p className="intro">
                I’m <strong>Gopal Gupta</strong>, a Java full-stack developer in
                Bengaluru. I build Spring Boot APIs and the React interfaces
                that use them.
              </p>
              <div className="stack">
                Java <span className="sep">✦</span> Spring Boot{" "}
                <span className="sep">✦</span> React{" "}
                <span className="sep">✦</span> PostgreSQL
              </div>
              <div className="actions">
                <a className="btn primary" href="#projects">
                  Explore my work
                </a>
                <a
                  href="resume.pdf"
                  className="btn outline"
                  download="Gopal_Gupta_Resume.pdf"
                >
                  Download CV
                </a>
                <a className="social" href="https://github.com/gopaljilab">
                  GitHub
                </a>
                <a
                  className="social"
                  href="https://www.linkedin.com/in/guptagopal001/"
                >
                  LinkedIn
                </a>
              </div>
              <div className="proof">
                <div>
                  <b>7</b>
                  <span>Featured builds</span>
                </div>
                <div>
                  <b>12</b>
                  <span>PRs merged</span>
                </div>
                <div>
                  <b>2</b>
                  <span>Internships</span>
                </div>
              </div>
            </div>
            <figure className="portrait hero-portrait-frame">
              <img
                className="light-photo"
                src="/hero-light.jpg"
                alt="Gopal Gupta, light theme"
              />
              <img
                className="dark-photo"
                src="/hero-dark.jpg"
                alt="Gopal Gupta, dark theme"
              />
              <figcaption>
                <span>Gopal Gupta</span>
                <i></i>
                <span>Bengaluru, India</span>
              </figcaption>
            </figure>
          </div>
        </section>
        <div className="marquee" aria-hidden="true">
          <div className="track">
            <span>Systems architecture</span>
            <b>✦</b>
            <span>Open source</span>
            <b>✦</b>
            <span>Full-stack TypeScript</span>
            <b>✦</b>
            <span>GSAP &amp; Lenis</span>
            <b>✦</b>
            <span>Distributed cloud</span>
            <b>✦</b>
          </div>
        </div>
        <section className="section" id="rewind">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">CODOLIO REWIND · 2026</div>
                <h2 className="heading">
                  My year <em>in code.</em>
                </h2>
              </div>
              <p>
                My longest streak in 2026 lasted 48 days. Wednesdays were my
                busiest days.
              </p>
            </div>
            <div className="rewind-grid">
              <div className="card score">
                <div>
                  <div className="mini">Codolio C-score</div>
                  <div className="number">710</div>
                  <h3>Architect · Dev &amp; Build</h3>
                </div>
                <p style={{ fontSize: 12, color: "var(--muted)" }}>
                  Marathoner · Weekender
                  <br />
                  Practitioner · Builder
                </p>
              </div>
              <div className="card wide">
                <div className="metric-columns">
                  <div>
                    <strong>207</strong>
                    <small>Active days</small>
                  </div>
                  <div>
                    <strong>48</strong>
                    <small>Day streak</small>
                  </div>
                  <div>
                    <strong>Wed</strong>
                    <small>Power day</small>
                  </div>
                </div>
                <div className="mini-grid">
                  <div>
                    <strong>1,300</strong>GitHub contributions
                  </div>
                  <div>
                    <strong>Top 22%</strong>Codolio rank
                  </div>
                  <div>
                    <strong>#1</strong>At BTI
                  </div>
                  <div>
                    <strong>1</strong>Badge
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="mini">Peak day</div>
                <div className="number">Apr 6</div>
                <h3>43 submissions</h3>
              </div>
            </div>
          </div>
        </section>
        <section className="section tinted" id="projects">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">Selected work · 2024–2026</div>
                <h2 className="heading">
                  Stuff I couldn’t stop <em>building.</em>
                </h2>
              </div>
              <p>
                <span id="currentProject">01</span> / 07
              </p>
            </div>
            <div className="deck" id="projectDeck"></div>
          </div>
        </section>
        <section className="section sage" id="open-source">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">Open source</div>
                <h2 className="heading">
                  Built <em>in the open.</em>
                </h2>
              </div>
              <p>12 merged pull requests across seven upstream repositories.</p>
            </div>
            <div className="card metro">
              <div className="mini">Contribution routes</div>
              <p>Pick a line to explore the merged pull requests.</p>
              <div id="map">
                <svg
                  viewBox="0 0 700 392"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                ></svg>
                <div id="routes"></div>
              </div>
              <article id="pulls" aria-live="polite"></article>
            </div>
            <div className="card activity">
              <div className="badges">
                <a href="https://github.com/gopaljilab">
                  <strong>@gopaljilab</strong>
                </a>
                <p>
                  1,671 contributions across 316 active days from August 2023 to
                  November 2026.
                </p>
                <div id="badgeRow"></div>
                <div id="badgeText"></div>
              </div>
              <div className="wheel">
                <svg
                  id="wheel"
                  viewBox="-160 -160 320 320"
                  role="img"
                  aria-label="GitHub activity by month across four years"
                ></svg>
                <div id="dayTotal"></div>
              </div>
              <div>
                <div className="mini">Active days by weekday</div>
                <div id="week"></div>
                <button className="social" id="resetDays">
                  Show all days
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="skills">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">The tech arcana</div>
                <h2 className="heading">
                  The tools behind what I <em>build.</em>
                </h2>
              </div>
              <p>
                Choose a technology card to explore where I learned it and how I
                apply it.
              </p>
            </div>
            <Skills />
          </div>
        </section>
        <section className="section tinted" id="experience">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">Career ledger</div>
                <h2 className="heading">
                  Experience &amp; <em>open source.</em>
                </h2>
              </div>
              <p>
                Java development, project mentorship, open-source contributions
                and hands-on training.
              </p>
            </div>
            <div className="timeline" id="timeline"></div>
          </div>
        </section>
        <section className="section" id="education">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">Academic background</div>
                <h2 className="heading">
                  Education &amp; <em>foundations.</em>
                </h2>
              </div>
              <p>Computer science, software engineering and IT management.</p>
            </div>
            <div className="education-grid" id="educationCards"></div>
          </div>
        </section>
        <section className="section tinted" id="achievements">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">Accreditations</div>
                <h2 className="heading">Credentials.</h2>
              </div>
              <p>Proof of learning, building and continuous growth.</p>
            </div>
            <div className="filters" id="categories"></div>
            <div className="card archive">
              <div className="mini" id="position"></div>
              <div className="shelf">
                <button
                  className="round"
                  id="prev"
                  aria-label="Previous certificate"
                >
                  ‹
                </button>
                <div id="fan"></div>
                <button
                  className="round"
                  id="next"
                  aria-label="Next certificate"
                >
                  ›
                </button>
              </div>
              <div className="archive-info">
                <div id="credential" aria-live="polite"></div>
                <button className="btn primary" id="inspectCert">
                  Inspect document
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="out-in-the-world">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">Out in the world</div>
                <h2 className="heading">
                  Rooms I <em>sneaked into.</em>
                </h2>
              </div>
              <p>
                Drag a photo to rearrange the wall, or open it for a closer
                look.
              </p>
            </div>
            <div className="rooms" id="roomCards"></div>
          </div>
        </section>
        <section className="section tinted" id="trophy-cabinet">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">Wins · Milestones · Recognition</div>
                <h2 className="heading">
                  The trophy <em>cabinet.</em>
                </h2>
              </div>
              <p>
                <select id="year" aria-label="Filter milestones by year">
                  <option value="">All years</option>
                  <option>2026</option>
                  <option>2025</option>
                </select>
              </p>
            </div>
            <div className="filters" id="kinds"></div>
            <div className="trophy-layout">
              <article
                className="card featured-trophy"
                id="trophyDetail"
                aria-live="polite"
              ></article>
              <div id="trophyList" className="trophy-list"></div>
            </div>
          </div>
        </section>
        <section className="contact" id="contact">
          <div id="hands">
            <Hands />
          </div>
          <div className="wrap">
            <div className="status">
              <span className="dot"></span> Open to new work · Bengaluru or
              remote
            </div>
            <h2 className="heading">
              Let’s build
              <br />
              what’s <em>next.</em>
            </h2>
            <div className="actions">
              <a className="btn primary" href="mailto:gopaljilab@gmail.com">
                gopaljilab@gmail.com
              </a>
              <button className="btn outline" id="copy">
                Copy email
              </button>
              <a className="btn outline" href="https://github.com/gopaljilab">
                GitHub
              </a>
              <a
                className="btn outline"
                href="https://www.linkedin.com/in/guptagopal001/"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap">
          <div className="foot-top">
            <div>
              <div className="mini">Talk</div>
              <a
                className="social"
                href="https://www.linkedin.com/in/guptagopal001/"
              >
                LinkedIn
              </a>
            </div>
            <div>
              <div className="mini">More work</div>
              <p>
                <a href="https://github.com/gopaljilab">GitHub</a>
              </p>
            </div>
            <div>
              <div className="mini">Based in</div>
              <p>Bengaluru, Karnataka</p>
            </div>
            <div>
              <div className="mini">A note from Gopal</div>
              <p>
                I like building things that are easy to use and easy to
                maintain.
              </p>
            </div>
          </div>
          <div className="quote">
            <p>Shared with me by my father</p>
            <div className="sanskrit" lang="sa"></div>
            <p id="meaning" aria-live="polite"></p>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Gopal Gupta</span>
            <a href="#home">Back to top</a>
            <button id="replay" className="social">
              Replay intro
            </button>
          </div>
        </div>
      </footer>
      <dialog id="dialog" aria-labelledby="dialogTitle">
        <h3 id="dialogTitle"></h3>
        <div id="dialogBody"></div>
        <button
          className="btn outline"
          onClick={(e) => e.currentTarget.closest("dialog")?.close()}
          style={{ marginTop: 18 }}
        >
          Close
        </button>
      </dialog>
    </>
  );
}
