// The same controls drive native touch scrolling, keyboard focus and numbered jumps.
export function addStrip(track, label, mobile, onChange, desktopSelect) {
  const items = [...track.children];
  const controls = document.createElement("div");
  controls.className = "strip-controls";
  const numbered = items
    .map(
      (item, i) =>
        `<button aria-label="Show ${label} ${i + 1}">${String(i + 1).padStart(2, "0")}</button>`,
    )
    .join("");
  controls.innerHTML = `<button aria-label="Previous ${label}">←</button>
    ${numbered}<span aria-live="polite"></span><button aria-label="Next ${label}">→</button>`;
  if (desktopSelect) {
    const picker = document.getElementById("projectPicker");
    picker.append(controls);
    picker.insertAdjacentHTML(
      "beforeend",
      '<a class="social" href="#open-source">Skip work ↓</a>',
    );
  } else track.after(controls);
  const buttons = [...controls.querySelectorAll("button")];
  let current = -1;
  function mark(i) {
    if (current === i) return;
    current = i;
    buttons.slice(1, -1).forEach((button, j) => {
      if (j === i) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    controls.querySelector("span").textContent = i + 1 + " / " + items.length;
    onChange?.(i);
  }
  function choose(i) {
    const target = (i + items.length) % items.length;
    if (!mobile.matches) return desktopSelect?.(target);
    track.scrollTo({ left: items[target].offsetLeft - items[0].offsetLeft });
  }
  buttons.forEach((button, i) => {
    button.onclick = () =>
      choose(
        i === 0 ? current - 1 : i === buttons.length - 1 ? current + 1 : i - 1,
      );
  });
  function measure() {
    if (!mobile.matches) return;
    const stride = items[1].offsetLeft - items[0].offsetLeft;
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 1)
      return mark(items.length - 1);
    if (stride > 0)
      mark(
        Math.min(
          items.length - 1,
          Math.max(0, Math.round(track.scrollLeft / stride)),
        ),
      );
  }
  track.addEventListener("scroll", measure, { passive: true });
  new ResizeObserver(measure).observe(track);
  mark(0);
  return { mark, choose };
}

export function enableZoom(dialog, browse) {
  dialog.onkeydown = null;
  const image = dialog.querySelector("img");
  if (!image) return;
  const frame = document.createElement("div");
  frame.className = "zoom-frame";
  const zoom = document.createElement("button");
  zoom.className = "social";
  zoom.textContent = "Zoom in +";
  image.replaceWith(frame);
  frame.append(image);
  const bar = document.createElement("div");
  bar.className = "viewer-tools";
  frame.after(bar);
  bar.append(zoom);
  if (browse) {
    function step(delta) {
      browse(delta);
      dialog
        .querySelector(
          delta > 0
            ? ".viewer-tools button:last-child"
            : ".viewer-tools button:first-child",
        )
        .focus({ preventScroll: true });
    }
    for (const delta of [-1, 1]) {
      const button = document.createElement("button");
      button.textContent = delta > 0 ? "Next →" : "← Previous";
      button.onclick = () => step(delta);
      if (delta > 0) bar.append(button);
      else bar.prepend(button);
    }
    dialog.onkeydown = (e) => {
      if (frame.classList.contains("zoomed")) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        step(e.key === "ArrowLeft" ? -1 : 1);
      }
    };
    let start;
    frame.ontouchstart = (e) => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    };
    frame.ontouchend = (e) => {
      if (!start || frame.classList.contains("zoomed")) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > Math.max(50, Math.abs(dy))) step(dx < 0 ? 1 : -1);
    };
  }
  image.onclick = zoom.onclick = () => {
    const large = frame.classList.toggle("zoomed");
    zoom.textContent = large ? "Zoom out −" : "Zoom in +";
    frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
  };
}
