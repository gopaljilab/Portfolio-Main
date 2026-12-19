import { motion as reduce, onScrollFrame } from "./motion";
import { addStrip, enableZoom } from "./browsing";
import { PROJECTS } from "../data/projects";
import calendar from "../data/githubActivity.json";
import { badges, docs, urls, projectData, rooms, trophies } from "./data";
const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s)),
  root = document.documentElement,
  touch = matchMedia("(pointer:coarse)"),
  narrow = matchMedia("(max-width:820px)"),
  clamp = (n) => Math.max(0, Math.min(1, n));
function enter(el) {
  if (!reduce.matches)
    el.animate(
      [
        { opacity: 0.2, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 320, easing: "ease-out" },
    );
}
const intro = $("#overture"),
  menu = $("#menu"),
  nav = $("#nav"),
  theme = $("#theme"),
  modal = $("#dialog");

function show(title, html, browse) {
  $("#dialogTitle").textContent = title;
  $("#dialogBody").innerHTML = html;
  enableZoom(modal, browse);
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
modal.onclick = (e) => {
  if (
    (e.target === modal && e.clientX < modal.getBoundingClientRect().left) ||
    (e.target === modal && e.clientX > modal.getBoundingClientRect().right)
  )
    modal.close();
};
function updateTheme() {
  let dark = root.dataset.theme === "dark";
  root.classList.toggle("dark", dark);
  $("meta[name=theme-color]").content = dark ? "#1c201e" : "#f7f3ea";
  theme.setAttribute(
    "aria-label",
    "Switch to Nordic " + (dark ? "Paper light" : "Night dark") + " mode",
  );
  theme.innerHTML =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">' +
    (dark
      ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>'
      : '<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>') +
    "</svg>";
}
updateTheme();
addEventListener("storage", (event) => {
  if (event.key === "theme" || event.key === null) {
    root.dataset.theme = event.newValue === "dark" ? "dark" : "light";
    updateTheme();
  }
});
let changingTheme;
function stopTransition() {
  changingTheme?.skipTransition();
  changingTheme = undefined;
}
// Avoid starting a new viewport snapshot while the old one is being resized.
let resizedAt = -Infinity;
addEventListener("resize", () => {
  resizedAt = performance.now();
  stopTransition();
});
theme.onclick = () => {
  const toggle = () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    updateTheme();
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {}
  };
  if (
    !document.startViewTransition ||
    reduce.matches ||
    changingTheme ||
    performance.now() - resizedAt < 500
  ) {
    stopTransition();
    return toggle();
  }
  let b = theme.getBoundingClientRect(),
    x = b.left + b.width / 2,
    y = b.top + b.height / 2;
  stopTransition();
  const change = document.startViewTransition(toggle);
  changingTheme = change;
  change.finished.finally(() => {
    if (changingTheme === change) changingTheme = undefined;
  });
  change.ready
    .then(() =>
      root.animate(
        {
          clipPath: [
            "circle(0px at " + x + "px " + y + "px)",
            "circle(" +
              Math.hypot(innerWidth, innerHeight) +
              "px at " +
              x +
              "px " +
              y +
              "px)",
          ],
        },
        {
          duration: 610,
          easing: "cubic-bezier(.22,.65,.26,1)",
          pseudoElement: "::view-transition-new(root)",
        },
      ),
    )
    .catch(() => {});
};
const more = $("#more");
const minimal = $("#motion");
function motionLabel() {
  minimal.setAttribute("aria-pressed", reduce.matches);
  minimal.disabled = reduce.system.matches;
  minimal.textContent = reduce.system.matches
    ? "Reduced motion (system)"
    : "Minimal motion · " + (reduce.matches ? "On" : "Off");
}
minimal.onclick = () => {
  const anchor = [...all("main>section,.last-page")]
    .reverse()
    .find((el) => el.getBoundingClientRect().top <= 100);
  const offset = anchor?.getBoundingClientRect().top;
  reduce.toggle();
  if (anchor)
    requestAnimationFrame(() => {
      const top = anchor.getBoundingClientRect().top + scrollY;
      window.scrollTo({
        top:
          top -
          Math.max(offset, Math.min(80, innerHeight - anchor.offsetHeight)),
        behavior: "instant",
      });
    });
};
reduce.addEventListener("change", motionLabel);
motionLabel();
more.onclick = () =>
  more.setAttribute(
    "aria-expanded",
    more.getAttribute("aria-expanded") !== "true",
  );
nav.addEventListener("focusout", (e) => {
  if (e.relatedTarget && !nav.contains(e.relatedTarget))
    more.setAttribute("aria-expanded", "false");
});
function navigation(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-label", (open ? "Close" : "Open") + " menu");
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => navigation(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!more.contains(e.target) && e.target !== minimal)
    more.setAttribute("aria-expanded", "false");
  if (!menu.contains(e.target) && e.target !== minimal) navigation(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && more.getAttribute("aria-expanded") === "true") {
    more.setAttribute("aria-expanded", "false");
    more.focus();
  }
  if (e.key === "Escape" && nav.classList.contains("open")) {
    navigation(false);
    menu.focus();
  }
});
navigation(false);
nav.addEventListener("click", (event) => {
  const a = event.target.closest("a");
  if (!a) return;
  const title = $(a.hash)?.querySelector("h1,h2");
  if (title) {
    event.preventDefault();
    if (location.hash !== a.hash) history.pushState(null, "", a.hash);
    $(a.hash).scrollIntoView({
      behavior: reduce.matches ? "instant" : "smooth",
    });
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }
});
let timer,
  leaving = false;
function begin() {
  leaving = false;
  root.classList.remove("arrive");
  intro.showModal();
  timer = setTimeout(finish, reduce.matches ? 0 : 1500);
}
function finish() {
  if (leaving) return;
  leaving = true;
  clearTimeout(timer);
  root.classList.add("arrive");
  if (reduce.matches) {
    intro.close();
    return;
  }
  const grid = document.createElement("canvas");
  const step = Math.max(narrow.matches ? 28 : 14, Math.round(innerWidth / 85));
  grid.width = innerWidth;
  grid.height = innerHeight;
  grid.style =
    "position:fixed;inset:0;width:100%;height:100%;z-index:200;pointer-events:none";
  const ctx = grid.getContext("2d"),
    style = getComputedStyle(root),
    paper = style.getPropertyValue("--paper"),
    ink = style.getPropertyValue("--accent");
  const cells = [];
  for (let x = 0; x < innerWidth; x += step)
    for (let y = 0; y < innerHeight; y += step)
      cells.push([
        x,
        y,
        Math.random() * 0.25 +
          (0.5 * Math.hypot(x - innerWidth * 0.5, y - innerHeight * 0.5)) /
            Math.hypot(innerWidth * 0.5, innerHeight * 0.5),
        Math.random() < 0.08 ? ink : paper,
      ]);
  const start = performance.now();
  function paint(now) {
    let t = (now - start) / (narrow.matches ? 360 : 580);
    ctx.clearRect(0, 0, grid.width, grid.height);
    for (const [x, y, delay, c] of cells) {
      const size = clamp((t - delay) * 4);
      if (size >= 1) continue;
      ctx.fillStyle = c;
      ctx.globalAlpha = c === ink ? 0.36 * (1 - size) : 1;
      ctx.fillRect(
        x + (size * step) / 2,
        y + (size * step) / 2,
        step * (1 - size) + 0.5,
        step * (1 - size) + 0.5,
      );
    }
    if (t < 1) requestAnimationFrame(paint);
    else grid.remove();
  }
  if (arguments.length) {
    intro.close();
    return;
  }
  document.body.append(grid);
  intro.close();
  paint(start);
}
intro.addEventListener("touchstart", () => finish(), { passive: true });
intro.oncancel = (e) => {
  e.preventDefault();
  finish();
};
intro.onclick = finish;
intro.addEventListener(
  "wheel",
  (e) => {
    if (e.deltaY > 0) {
      e.preventDefault();
      finish();
    }
  },
  { passive: false },
);
intro.onclose = () => {
  $("#portfolio-heading").focus({ preventScroll: true });
  if (scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" });
};
$("#replay").onclick = () => {
  history.replaceState(null, "", location.pathname + location.search);
  $(".brand").focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "instant" });
  begin();
};
let play = !location.hash && !reduce.matches;
try {
  play = play && !sessionStorage.getItem("introShown");
  sessionStorage.setItem("introShown", "1");
} catch {}
if (play) begin();
else root.classList.add("arrive");
const track = $(".track");
let loop = "<div>" + track.innerHTML + "</div>";
track.innerHTML = loop.repeat(4);

all(".track div")
  .slice(1)
  .forEach((x) => x.setAttribute("aria-hidden", "true"));
const colors = [
  "#ad5739",
  "#367559",
  "#416b99",
  "#8d528f",
  "#966a2b",
  "#b44546",
  "#397479",
];
$("#projectDeck").innerHTML = projectData
  .map(
    ([title, cat, description, tags, image], i) =>
      `<article class="folder" style="--i:${i};--tab:${colors[i]}"><div class="file"><a href="#project-${i}" class="tab">${title}</a><div class="spread"><div><div class="eyebrow">${cat}</div><h3>${title}</h3><p>${description}</p><div class="tags">${tags
        .split("|")
        .map((t) => "<span>" + t + "</span>")
        .join(
          "",
        )}</div><div class="links-out"><a class="btn" href="${urls[i]}">${i < 4 ? "View codebase" : i === 6 ? "Open prototype" : "Visit website"}</a><button class="social" data-study="${i}">Case study</button><button class="social" data-zoom="${i}">View preview</button></div></div><button class="visual" data-zoom="${i}" aria-label="Enlarge ${title}"><img loading="lazy" src="${image}" srcset="${image.replace(".webp", "-small.webp")} 540w, ${image} 1040w" sizes="(max-width:820px) 82vw, 48vw" alt="${title} preview"></button></div></div></article>`,
  )
  .join("");
const folders = all(".folder");
const picker = addStrip(
  $("#projectDeck"),
  "project",
  narrow,
  (i) => ($("#currentProject").textContent = String(i + 1).padStart(2, "0")),
  (i) => {
    const folder = folders[i];
    let top =
      $("#projectDeck").getBoundingClientRect().top +
      scrollY +
      parseFloat(getComputedStyle($("#projectDeck")).paddingTop);
    for (let j = 0; j < i; j++)
      top +=
        folders[j].offsetHeight +
        parseFloat(getComputedStyle(folders[j]).marginBottom);
    window.scrollTo({
      top: top - (parseFloat(getComputedStyle(folder).top) || 180),
      behavior: reduce.matches ? "instant" : "smooth",
    });
  },
);
folders.forEach((el, i) => {
  el.id = "project-" + i;
  el.querySelector(".tab").onclick = (e) => {
    e.preventDefault();
    picker.choose(i);
  };
});
const studies = [
  [
    "A quote needs to be reproducible when a buyer checks the price later.",
    "I separated deterministic pricing from the approval step. A SHA-256 seal records the approved quote so a later change can be detected.",
    "A React and TypeScript interface connects to Java 21 and Spring Boot, with PostgreSQL for procurement records.",
  ],
  [
    "A risk score alone does little to explain a prediction.",
    "I built a research prototype with separate clinician and patient views. SHAP explanations show which inputs influence the model’s output.",
    "The Python model sits alongside an Express API, PostgreSQL and React. This is a research prototype, not a diagnostic tool.",
  ],
  [
    "A monitoring team needs a way to review network detections without reading raw traffic records.",
    "I connected an XGBoost classifier to a dashboard so analysts can inspect classified activity.",
    "FastAPI serves the Python model. A React and TypeScript dashboard displays the detections.",
  ],
  [
    "Shared kitchens need to anticipate attendance and find a use for surplus meals.",
    "I built meal confirmations, demand forecasting and donation tracking for partner NGOs.",
    "React handles meal selection. Express and PostgreSQL support confirmations and donation records.",
  ],
  [
    "Staff need to follow orders across multiple tables while keeping track of stock.",
    "I brought table orders, inventory, shifts and sales reporting into one operations dashboard.",
    "The React dashboard uses Spring Boot REST endpoints backed by MySQL.",
  ],
  [
    "People looking for government loan schemes may need application instructions in different languages.",
    "I built a scheme directory, an EMI calculator and application guidance in English, Hindi and Kannada.",
    "The React interface uses localized content and Tailwind CSS.",
  ],
  [
    "A certificate recipient needs a simple way to share a credential for verification.",
    "I prototyped a QR-based verification flow with wallet signing and decentralized storage.",
    "The prototype combines React, MetaMask, IPFS and Ethereum Sepolia.",
  ],
];
all("[data-study]").forEach((button, i) => {
  button.onclick = () => {
    const links = PROJECTS[i].secondaryLinks
      .map(
        ({ url, label }) =>
          `<a class="social" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`,
      )
      .join("");
    show(
      projectData[i][0],
      '<div class="study">' +
        studies[i]
          .map(
            (text, n) =>
              `<h4>${["Challenge", "My contribution", "Architecture"][n]}</h4><p>${text}</p>`,
          )
          .join("") +
        `<div class="actions">${links}</div></div>`,
    );
  };
});
all("[data-zoom]").forEach(
  (b) =>
    (b.onclick = () => {
      let p = projectData[b.dataset.zoom];
      show(p[0], '<img src="' + p[4] + '" alt="' + p[0] + ' project">');
    }),
);
const days = calendar.days.map(([stamp, count, level]) => {
  let d = new Date(stamp);
  return {
    stamp,
    count,
    level,
    day: (d.getUTCDay() + 6) % 7,
    year: d.getUTCFullYear(),
    month: d.getUTCMonth(),
    date: d.getUTCDate(),
  };
});
const wheel = $("#wheel"),
  palette = ["#6199bd", "#328a78", "#9d9d4a", "#ce7045"];
let dials = "";
for (let r = 75; r <= 129; r += 18)
  dials +=
    '<circle r="' +
    r +
    '" fill="none" stroke="var(--line)" stroke-width="15"/>';
for (let i = 0; i < 12; i++)
  dials +=
    '<text text-anchor="middle" x="' +
    149 * Math.sin(((i + 0.5) * Math.PI) / 6) +
    '" y="' +
    (149 * -Math.cos(((i + 0.5) * Math.PI) / 6) + 4) +
    '">' +
    "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[i] +
    "</text>";
wheel.innerHTML =
  dials +
  days
    .map(
      (d) =>
        `<path d="M0 -${68 + 18 * (d.year - 2023)}v-14" transform="rotate(${d.month * 30 + ((d.date - 0.5) * 30) / new Date(Date.UTC(d.year, d.month + 1, 0)).getUTCDate()})" stroke="${palette[d.level - 1]}" stroke-width="1.3" data-day="${d.day}"><title>${d.stamp} · ${d.count} contributions</title></path>`,
    )
    .join("");
const labels = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
$("#week").innerHTML = labels
  .map(
    (l, i) =>
      `<button data-week="${i}"><span>${l}</span><i style="width:${days.filter((d) => d.day === i).length * 1.85}%"></i><b>${days.filter((d) => d.day === i).length}</b></button>`,
  )
  .join("");
function filterDay(i) {
  all("[data-day]").forEach(
    (p) => (p.style.opacity = i < 0 || +p.dataset.day === i ? 1 : 0.1),
  );
  all("[data-week]").forEach((b) =>
    b.setAttribute("aria-pressed", +b.dataset.week === i),
  );
  $("#dayTotal").innerHTML =
    "<strong>" +
    (i < 0 ? days.length : days.filter((d) => d.day === i).length) +
    "</strong>" +
    (i < 0 ? "active days" : labels[i] + "s");
}
all("[data-week]").forEach((b) => {
  b.onclick = () => filterDay(+b.dataset.week);
  b.onmouseenter = () => filterDay(+b.dataset.week);
});
$("#resetDays").onclick = () => filterDay(-1);
filterDay(-1);
$("#badgeRow").innerHTML = badges
  .map(
    (b) =>
      `<button aria-label="${b.name}"><img loading="lazy" src="/assets/github-achievements/${b.id}.webp" alt=""></button>`,
  )
  .join("");
all("#badgeRow button").forEach((b, i) => {
  b.onmouseenter = b.onclick = () => {
    $("#badgeText").innerHTML =
      "<strong>" +
      badges[i].name +
      "</strong><p>" +
      badges[i].description +
      "</p>";
    enter($("#badgeText"));
    all("#badgeRow button").forEach((t) =>
      t.setAttribute("aria-pressed", t === b),
    );
  };
});
$("#badgeRow button").click();
function filters(id, options, action) {
  let box = $(id);
  box.innerHTML = ["All", ...new Set(options)]
    .map((label) => "<button>" + label + "</button>")
    .join("");
  box.onclick = (e) => {
    let b = e.target.closest("button");
    if (!b) return;
    Array.from(box.children).forEach((el) =>
      el.setAttribute("aria-pressed", el === b),
    );
    action(b.textContent === "All" ? "" : b.textContent);
  };
  box.firstElementChild.click();
}
let subset = docs,
  index = 0;
const fan = $("#fan");
function flip(delta) {
  let len = subset.length;
  index = (len + index + delta) % len;
  const [, title, issuer, year, , , credentialId] = subset[index];
  $("#position").textContent =
    "Certificate archive · " + (index + 1) + " / " + len;
  $("#credential").innerHTML =
    '<div class="mini">' +
    issuer +
    " · " +
    year +
    "</div><h3>" +
    title +
    "</h3>" +
    (credentialId ? "<small>Credential ID · " + credentialId + "</small>" : "");
  enter($("#credential"));
  all("#fan button").forEach((el, i) => {
    let off = i - index;
    if (off > len / 2) off -= len;
    if (off < -len / 2) off += len;
    el.style.setProperty("--d", off);
    el.style.setProperty("--a", Math.abs(off));
    el.style.zIndex = 15 - Math.abs(off);
    el.tabIndex = off === 0 ? 0 : -1;
    el.setAttribute(
      "aria-label",
      off ? "Select " + subset[i][1] : "Inspect " + title,
    );
  });
  $("#prev").disabled = $("#next").disabled = len === 1;
}
function inspect() {
  let [src, title] = subset[index];
  show(
    title,
    '<img src="' + src + '" alt="' + title + '">',
    subset.length > 1
      ? (delta) => {
          flip(delta);
          inspect();
        }
      : undefined,
  );
}
$("#inspectCert").onclick = inspect;
$("#prev").onclick = () => flip(-1);
$("#next").onclick = () => flip(1);
$(".archive").onkeydown = (e) => {
  if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    flip(e.key === "ArrowLeft" ? -1 : 1);
    fan.children[index].focus({ preventScroll: true });
  }
};
let origin = null,
  suppress = false;
fan.onpointerdown = (e) => {
  origin = e.clientX;
  suppress = false;
};
fan.onpointerup = (e) => {
  if (origin != null && Math.abs(e.clientX - origin) > 35) {
    flip(e.clientX < origin ? 1 : -1);
    suppress = true;
  }
  origin = null;
};
filters(
  "#categories",
  docs.map((d) => d[4]),
  (cat) => {
    subset = docs.filter((d) => !cat || d[4] === cat);
    index = 0;
    fan.innerHTML = subset
      .map(
        (d) =>
          '<button><img loading="lazy" draggable="false" src="' +
          d[5] +
          '" alt=""></button>',
      )
      .join("");
    all("#fan button").forEach(
      (b, i) =>
        (b.onclick = (e) => {
          if (suppress && e.detail) return;
          i === index ? inspect() : flip(i - index);
        }),
    );
    flip(0);
  },
);
let high = 1;
const resets = [];
$("#roomCards").innerHTML = rooms
  .map(
    ([image, caption, where], i) =>
      `<button class="room" style="--paperangle:${[-3, 2, -2, 3, -1, 2][i]}deg;--tape:${["#83a3bc", "#edc35c", "#d09a9f", "#9fb6a1", "#edc35c", "#83a3bc"][i]}"><img src="${image}" draggable="false" loading="lazy" alt="${caption}"><h3>${caption}</h3><p>${where}</p></button>`,
  )
  .join("");
all(".room").forEach((b, i) => {
  let ox = 0,
    oy = 0,
    x = 0,
    y = 0,
    drag = false,
    moved = false;
  resets.push(() => {
    moved = drag = false;
    x = y = 0;
    b.style.translate = b.style.zIndex = "";
  });
  b.onpointerdown = (e) => {
    if (narrow.matches || e.button !== 0) return;
    ox = e.clientX - x;
    oy = e.clientY - y;
    drag = true;
    moved = false;
    b.setPointerCapture(e.pointerId);
    b.style.zIndex = ++high;
  };
  b.onpointermove = (e) => {
    if (!drag || narrow.matches) return;
    if (Math.hypot(e.clientX - ox - x, e.clientY - oy - y) < 5 && !moved)
      return;
    moved = true;
    x = Math.max(-68, Math.min(68, e.clientX - ox));
    y = Math.max(-70, Math.min(70, e.clientY - oy));
    b.style.translate = x + "px " + y + "px";
  };
  b.onpointercancel = b.onpointerup = () => (drag = false);
  b.onclick = (e) => {
    if (!moved || !e.detail) viewPhoto(i);
    moved = false;
  };
});
function viewPhoto(i) {
  const [src, caption, where] = rooms[i];
  show(
    caption,
    '<img src="' + src + '" alt="' + caption + '"><p>' + where + "</p>",
    (delta) => viewPhoto((i + delta + rooms.length) % rooms.length),
  );
}
addStrip($("#roomCards"), "photo", narrow);
$("#resetWall").onclick = () => resets.forEach((reset) => reset());
narrow.addEventListener("change", () => resets.forEach((reset) => reset()));
const year = $("#year");
function medal(kind) {
  const icons = {
    "Open Source": "M-6 -5V5Q-6 8 0 5T6 -5M-9 -5h6m6 0h6",
    Recognition: "M0 -9L3 -3L9 -2L5 2L6 8L0 5L-6 8L-5 2L-9 -2L-3 -3Z",
    Hackathons:
      "M-6 -7H6V-2Q6 5 0 5T-6 -2ZM0 5V9M-5 9H5M-6 -5H-10Q-10 1 -5 1M6 -5H10Q10 1 5 1",
    "Coding milestones": "M-4 -5L-9 0L-4 5M4 -5L9 0L4 5M2 -8L-2 8",
  };
  return `<svg class="award" viewBox="-24 -24 48 56" aria-hidden="true">
    <path d="M-13 12L-17 30L-8 26L-3 31L0 15L4 31L9 26L17 30L13 12" fill="var(--accent)"/>
    <circle r="19" fill="currentColor"/><circle r="16" stroke="var(--paper)" fill="none"/>
    <path d="${icons[kind]}" stroke="#38281d" stroke-width="2" fill="none"/></svg>`;
}
function cabinet(kind) {
  let data = trophies.filter(
    (t) =>
      (!kind || kind === t[1].split(" · ")[0]) &&
      (!year.value ||
        t[1].includes(year.value) ||
        (year.value === "2026" && t[1].includes("–26"))),
  );
  const list = $("#trophyList"),
    detail = $("#trophyDetail");
  const controls = $("#awardControls");
  controls.hidden = data.length < 2;
  if (!data.length) {
    detail.ontouchend = null;
    list.innerHTML = "<button>Clear filters</button>";
    list.firstChild.onclick = () => {
      year.value = "";
      $("#kinds button").click();
    };
    detail.innerHTML = "<p>No milestones match these filters.</p>";
    return;
  }
  list.innerHTML = data
    .map(
      (t) =>
        "<button>" +
        t[0] +
        "<time>" +
        t[1].split(" · ")[1] +
        "</time></button>",
    )
    .join("");
  all("#trophyList button").forEach(
    (b, i) =>
      (b.onclick = () => {
        selected = i;
        controls.querySelector("span").textContent =
          i + 1 + " / " + data.length;
        if (narrow.matches)
          list.scrollTo({ left: b.offsetLeft - list.firstChild.offsetLeft });
        detail.dataset.kind = data[i][1].split(" · ")[0];
        let t = data[i],
          which = [-1, 0, 5, -1, 4, 2, 1][trophies.indexOf(t)];
        detail.innerHTML =
          medal(t[1].split(" · ")[0]) +
          '<div class="eyebrow">' +
          t[1] +
          "</div><h3>" +
          t[0] +
          "</h3><p>" +
          t[2] +
          "</p>" +
          (which >= 0
            ? '<button class="btn outline">Inspect document</button>'
            : "");
        if (which >= 0)
          detail.querySelector("button").onclick = () =>
            show(
              docs[which][1],
              '<img src="' + docs[which][0] + '" alt="' + docs[which][1] + '">',
            );
        all("#trophyList button").forEach((btn) =>
          btn.setAttribute("aria-pressed", btn === b),
        );
        enter(detail);
      }),
  );
  let selected = 0;
  function selectTrophy(i) {
    selected = (i + data.length) % data.length;
    list.children[selected].click();
  }
  controls.firstElementChild.onclick = () => selectTrophy(selected - 1);
  controls.lastElementChild.onclick = () => selectTrophy(selected + 1);
  let start;
  detail.ontouchstart = (e) => {
    start = e.touches[0];
  };
  detail.ontouchend = (e) => {
    if (!start) return;
    const delta = start.clientX - e.changedTouches[0].clientX;
    if (
      Math.abs(delta) <= Math.abs(start.clientY - e.changedTouches[0].clientY)
    )
      return;
    if (Math.abs(delta) > 50 && data.length > 1)
      selectTrophy(delta > 0 ? selected + 1 : selected - 1);
  };
  list.firstChild.click();
}
filters(
  "#kinds",
  trophies.map((t) => t[1].split(" · ")[0]),
  (kind) => {
    year.onchange = () => cabinet(kind);
    cabinet(kind);
  },
);
$("#copy").onclick = async (e) => {
  let b = e.currentTarget;
  try {
    await navigator.clipboard.writeText("gopaljilab@gmail.com");
    b.textContent = "✓ Email copied";
    setTimeout(() => (b.textContent = "Copy email"), 1800);
  } catch {
    show(
      "Email address",
      '<input aria-label="Email address" readonly value="gopaljilab@gmail.com">',
    );
    $("#dialogBody input").select();
  }
};
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add("seen");
      io.unobserve(el);
      if (el.dataset.count && !reduce.matches) {
        let start = performance.now(),
          n = +el.dataset.count;
        function count(now) {
          let t = clamp((now - start) / 1050);
          el.textContent = Math.round(n * (1 - (1 - t) ** 3)).toLocaleString(
            "en-US",
          );
          if (t < 1) requestAnimationFrame(count);
        }
        requestAnimationFrame(count);
      }
    }),
  { rootMargin: "0px 0px -5% 0px" },
);
all(
  ".section-head,.rewind-grid>.card,.explorer,.activity,.skill,.archive,.room,.trophy-layout",
).forEach((el) => {
  el.classList.add("reveal");
  io.observe(el);
});
all(".rewind-grid strong,.rewind-grid .number").forEach((el) => {
  let n = Number(el.textContent.replace(",", ""));
  if (n) {
    el.dataset.count = n;
    io.observe(el);
  }
});
const anchors = all("#nav a").sort((a, b) =>
    $(a.hash).compareDocumentPosition($(b.hash)) &
    Node.DOCUMENT_POSITION_FOLLOWING
      ? -1
      : 1,
  ),
  sections = anchors.map((a) => $(a.hash)),
  photo = $(".portrait"),
  work = $("#projects"),
  contact = $("#contact"),
  line = $("#line"),
  files = all(".file");
let queued = false,
  active = -1;
function scrollScene() {
  queued = false;
  $(".top").dataset.scrolled = String(scrollY > 24);
  let h = innerHeight,
    at = sections.reduce(
      (a, s, i) => (s.getBoundingClientRect().top < h * 0.32 ? i : a),
      0,
    );
  if (contact.getBoundingClientRect().top < h * 0.4) at = -1;
  if (at !== active) {
    anchors.forEach((a, i) =>
      i === at
        ? a.setAttribute("aria-current", "location")
        : a.removeAttribute("aria-current"),
    );
    more.classList.toggle("selected", Boolean(anchors[at]?.closest("#extras")));
    active = at;
  }
  line.style.transform =
    "scaleX(" + clamp(scrollY / Math.max(1, root.scrollHeight - h)) + ")";
  let box = work.getBoundingClientRect();
  const stacked = !reduce.matches && !narrow.matches && h >= 650;
  work.dataset.stacked = String(stacked);
  if (!stacked && files[0].style.getPropertyValue("--cover"))
    files.forEach((f) => {
      f.querySelector(".spread").inert = false;
      f.style.removeProperty("--cover");
    });
  if (!narrow.matches && box.bottom > 0 && box.top < h) {
    let tops = folders.map((el) => el.getBoundingClientRect().top),
      cur = 0;
    tops.forEach((t, i) => {
      if (t < h * 0.5) cur = i;
      if (stacked) {
        let progress =
          i === folders.length - 1
            ? 0
            : clamp(1 - (tops[i + 1] - t - 15) / (h * 0.68));
        files[i].style.setProperty("--cover", progress);
        files[i].querySelector(".spread").inert = progress > 0.9;
      }
    });
    picker.mark(cur);
  }
  if (reduce.matches) {
    photo.style.removeProperty("--dy");
    return;
  }
  if (scrollY < h * 2)
    photo.style.setProperty("--dy", Math.min(scrollY * 0.065, 48) + "px");
  let ct = contact.getBoundingClientRect().top;
  if (ct < h && ct > -h)
    $("#hands").style.setProperty(
      "--reach",
      clamp((ct - h * 0.06) / (h * 0.8)) * 9 + "%",
    );
}
function queue() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(scrollScene);
  }
}
reduce.addEventListener("change", queue);
onScrollFrame(scrollScene);
addEventListener("resize", () => {
  files.forEach((file) => (file.querySelector(".spread").inert = false));
  queue();
});
document.fonts.ready.then(() => {
  const target = document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView({ behavior: "instant" });
  queue();
});
queue();
const pointer = $("#cursor");
document.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse" || reduce.matches || intro.open || modal.open)
    return;
  let target = e.target.closest("button,a"),
    label = target?.closest(".room")
      ? "Drag"
      : target?.closest(".skill")
        ? "Explore"
        : target?.closest(".visual")
          ? "View"
          : "";
  pointer.textContent = label;
  pointer.style.opacity = target && !label ? 0 : 1;
  pointer.style.transform =
    "translate3d(" + (e.clientX + 14) + "px," + (e.clientY + 15) + "px,0)";
});
document.documentElement.onmouseleave = () => (pointer.style.opacity = 0);
photo.onpointermove = (e) => {
  if (reduce.matches || touch.matches) return;
  let b = photo.getBoundingClientRect();
  photo.style.setProperty(
    "--ry",
    ((e.clientX - b.left) / b.width - 0.5) * 11 + "deg",
  );
  photo.style.setProperty(
    "--rx",
    (0.5 - (e.clientY - b.top) / b.height) * 10 + "deg",
  );
};
photo.onpointerleave = () => {
  photo.style.setProperty("--ry", "0deg");
  photo.style.setProperty("--rx", "0deg");
};
all('a[href^="https://"]').forEach((a) => {
  a.target = "_blank";
  a.rel = "noopener noreferrer";
});
