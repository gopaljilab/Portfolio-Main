import { OPEN_SOURCE_REPOS as repos } from "../data/openSourceContributions";
import calendar from "../data/githubActivity.json";
import {
  badges,
  docs,
  urls,
  projectData,
  timeline,
  edu,
  rooms,
  trophies,
} from "./data";
document.getElementById("timeline").innerHTML = timeline
  .map(
    (t) =>
      `<div class="timeline-row"><div class="date">${t[0]}</div><div><h3>${t[1]}</h3><div class="org">${t[2]}</div></div><p>${t[3]}</p></div>`,
  )
  .join("");
document.getElementById("educationCards").innerHTML = edu
  .map(
    (e) =>
      `<article class="card edu"><h3>${e[0]}</h3><div class="school">${e[1]}</div><p>${e[2]}</p><div class="year">${e[3]}</div></article>`,
  )
  .join("");
const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s)),
  root = document.documentElement,
  reduce = matchMedia("(prefers-reduced-motion: reduce)"),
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

function show(title, html) {
  $("#dialogTitle").textContent = title;
  $("#dialogBody").innerHTML = html;
  modal.showModal();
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
  if (!document.startViewTransition || reduce.matches || changingTheme || performance.now()-resizedAt < 500) {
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
function navigation(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-label", (open ? "Close" : "Open") + " menu");
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => navigation(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) navigation(false);
});
document.addEventListener("keydown", (e) => {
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
  timer = setTimeout(finish, reduce.matches ? 1700 : 2350);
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
  const step = Math.max(14, Math.round(innerWidth / 85));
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
    let t = (now - start) / 780;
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
        )}</div><div class="links-out"><a class="btn" href="${urls[i]}">${i < 4 ? "View codebase" : i === 6 ? "Open prototype" : "Visit website"}</a><button class="social" data-zoom="${i}">View preview</button></div></div><button class="visual" data-zoom="${i}" aria-label="Enlarge ${title}"><img loading="lazy" src="${image}" alt="${title} preview"></button></div></div></article>`,
  )
  .join("");
const folders = all(".folder");
folders.forEach((el, i) => {
  el.id = "project-" + i;
  el.querySelector(".tab").onclick = (e) => {
    e.preventDefault();
    let top = $("#projectDeck").getBoundingClientRect().top + scrollY + 55;
    for (let j = 0; j < i; j++)
      top +=
        folders[j].offsetHeight +
        parseFloat(getComputedStyle(folders[j]).marginBottom);
    window.scrollTo({
      top: top - (parseFloat(getComputedStyle(el).top) || 90),
      behavior: reduce.matches ? "instant" : "smooth",
    });
  };
});
all("[data-zoom]").forEach(
  (b) =>
    (b.onclick = () => {
      let p = projectData[b.dataset.zoom];
      show(
        p[0],
        '<img src="' +
          p[4] +
          '" alt="' +
          p[0] +
          ' project">',
      );
    }),
);
const plot = $("#map svg");
function route(i) {
  let r = repos[i];
  all("[data-route]").forEach((b) =>
    b.setAttribute("aria-pressed", +b.dataset.route === i),
  );
  $("#map").classList.add("chosen");
  $("#pulls").innerHTML =
    `<div><span class="mini">${r.category}</span><h3>${r.name}</h3></div><div>${r.prs.map((p) => `<a href="${p.prUrl}"><b>#${p.prNumber}</b> ${p.title.replace(/^PR #\d+: /, "")}</a>`).join("")}</div>`;
  enter($("#pulls"));
}
repos.forEach((r, i) => {
  const y = i * 56 + 28,
    x = 22 + i * 76,
    end = x + 384 - y;
  const path =
    "M " +
    x +
    " 384 L " +
    (end - 6) +
    " " +
    (y + 6) +
    " Q " +
    end +
    " " +
    y +
    " " +
    (end + 10) +
    " " +
    y +
    " H 680";
  plot.insertAdjacentHTML(
    "beforeend",
    `<g data-route="${i}" stroke="${colors[i]}" fill="var(--panel)"><path class="rail" d="${path}" pathLength="1" fill="none" stroke-width="8"/><path d="${path}" stroke="transparent" stroke-width="32" fill="none"/>${r.prs.map((p, j) => `<circle cx="${630 - j * 58}" cy="${y}" r="7" stroke-width="4"/>`).join("")}<circle cx="680" cy="${y}" r="12" stroke-width="6"/></g>`,
  );
  $("#routes").insertAdjacentHTML(
    "beforeend",
    `<button data-route="${i}" style="--tab:${colors[i]}">${r.name}<small>${r.prs.length} merged</small></button>`,
  );
});
all("[data-route]").forEach((el) => {
  let activate = () => {
    if (el.getAttribute("aria-pressed") !== "true") route(+el.dataset.route);
    else $("#map").classList.add("chosen");
  };
  el.onclick = activate;
  el.onpointerenter = (e) => {
    if (e.pointerType === "mouse") activate();
  };
  el.onfocus = activate;
});
route(0);
$("#map").classList.remove("chosen");
$("#map").onpointerleave = () => $("#map").classList.remove("chosen");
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
      `<button aria-label="${b.name}"><img loading="lazy" src="/assets/github-achievements/${b.id}.png" alt=""></button>`,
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
  let [src, title, issuer, year, group] = subset[index];
  $("#position").textContent =
    "Certificate archive · " + (index + 1) + " / " + len;
  $("#credential").innerHTML =
    '<div class="mini">' +
    issuer +
    " · " +
    year +
    "</div><h3>" +
    title +
    "</h3>";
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
  show(title, '<img src="' + src + '" alt="' + title + '">');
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
          d[0] +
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
  b.onpointerdown = (e) => {
    if (e.button !== 0) return;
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
    if (!moved || !e.detail)
      show(
        rooms[i][1],
        '<img src="' +
          rooms[i][0] +
          '" alt="' +
          rooms[i][1] +
          '"><p>' +
          rooms[i][2] +
          "</p>",
      );
  };
});
const year = $("#year");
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
  if (!data.length) {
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
        let t = data[i],
          which = [-1, 0, 5, -1, 4, 2, 1][trophies.indexOf(t)];
        detail.innerHTML =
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
  let b = e.target;
  try {
    await navigator.clipboard.writeText("gopaljilab@gmail.com");
    b.textContent = "Copied";
    setTimeout(() => (b.textContent = "Copy email"), 1800);
  } catch {
    show(
      "Email address",
      '<input aria-label="Email address" readonly value="gopaljilab@gmail.com">',
    );
    $("#dialogBody input").select();
  }
};
let verse = [
    "काकचेष्टा",
    "बको ध्यानं",
    "श्वाननिद्रा तथैव च ।",
    "अल्पहारी",
    "गृहत्यागी",
    "विद्यार्थी पञ्च लक्षणम् ॥",
  ],
  mean = [
    "Keep trying like a crow.",
    "Focus like a heron.",
    "Sleep lightly like a dog.",
    "Eat in moderation.",
    "Step away from distractions.",
    "These are the five qualities of a student.",
  ];
$(".sanskrit").innerHTML = verse
  .map((v) => "<button>" + v + "</button>")
  .join("");
all(".sanskrit button").forEach((b, i) => {
  b.onclick =
    b.onmouseenter =
    b.onfocus =
      () => {
        $("#meaning").textContent = mean[i];
        all(".sanskrit button").forEach((el) =>
          el.setAttribute("aria-pressed", el === b),
        );
        enter($("#meaning"));
      };
});
$(".sanskrit button").click();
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
  ".section-head,.rewind-grid>.card,.metro,.activity,.skill,.timeline-row,.edu,.archive,.room,.trophy-layout,.quote",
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
const anchors = all("#nav a"),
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
  if (box.bottom > 0 && box.top < h) {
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
    $("#currentProject").textContent = "0" + (cur + 1);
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
addEventListener("scroll", queue, { passive: true });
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
  let target = e.target.closest("button,a,[data-route]"),
    label = target?.closest(".room")
      ? "Drag"
      : target?.closest(".skill")
        ? "Explore"
        : target?.closest("[data-route]")
          ? "PRs"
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
