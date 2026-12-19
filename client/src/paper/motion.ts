const system = matchMedia("(prefers-reduced-motion: reduce)");
const root = document.documentElement;
const changes = new EventTarget();
let minimal = false;
try {
  minimal = localStorage.getItem("minimalMotion") === "true";
} catch {}

function sync() {
  root.classList.toggle("minimal", minimal || system.matches);
  changes.dispatchEvent(new Event("change"));
}
system.addEventListener("change", sync);
sync();

export const motion = {
  addEventListener: changes.addEventListener.bind(changes),
  removeEventListener: changes.removeEventListener.bind(changes),
  system,
  get matches() {
    return minimal || system.matches;
  },
  toggle() {
    minimal = !minimal;
    try {
      localStorage.setItem("minimalMotion", String(minimal));
    } catch {}
    sync();
  },
};
// Share a frame across all pinned scenes. Only measure nearby sections.
const callbacks = new Set<() => void>();
let pending = 0;
function queue() {
  if (pending) return;
  pending = requestAnimationFrame(() => {
    pending = 0;
    callbacks.forEach((fn) => fn());
  });
}
export function onScrollFrame(update: () => void, section?: Element) {
  const observer =
    section &&
    new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) callbacks.add(update);
        else callbacks.delete(update);
        update();
      },
      { rootMargin: "150px" },
    );
  if (section && observer) observer.observe(section);
  else callbacks.add(update);
  window.addEventListener("scroll", queue, { passive: true });
  return () => {
    observer?.disconnect();
    callbacks.delete(update);
  };
}
