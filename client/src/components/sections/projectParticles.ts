import { toCanvas } from "html-to-image";

// Adapted from the supplied Canvas UI Particle Scroll shaders for page scrolling.
const HASH = `
float hash (vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}`;
const POINT_VERT = `#version 300 es
precision highp float;
uniform float uLine;
uniform float uBand;
uniform float uHeight;
uniform vec2 uRes;
uniform vec2 uGrid;
uniform float uDensity;
uniform float uStagger;
uniform float uSpread;
uniform float uGravity;
uniform float uDrift;
uniform float uSwirl;
uniform float uTime;
uniform float uFade;
uniform float uSize;
uniform float uDpr;
uniform float uMaxX;
uniform float uLag;
uniform float uScroll;
uniform float uWinStart;
out vec2 vCenter;
out float vSize;
out float vAlpha;
out float vLod;
out float vMerge;
${HASH}
void main () {
  float fid = float(gl_VertexID);
  vec2 local = vec2(mod(fid, uGrid.x), floor(fid / uGrid.x));
  vec2 cell = vec2(local.x, local.y + uWinStart);
  float h1 = hash(cell);
  float h2 = hash(cell + vec2(1.7, 9.1));
  float h3 = hash(cell + vec2(5.5, 2.9));
  float h4 = hash(cell + vec2(8.4, 4.2));
  float d = h1 * uStagger;
  vec2 home = vec2(
    (cell.x + 0.5) * uDensity,
    (cell.y + 0.5) * uDensity - uScroll
  );
  float p = clamp(1.0 - (home.y - uLine) / uBand, 0.0, 1.0);
  float t = clamp((p - d) / max(1.0 - d, 1e-3), 0.0, 1.0);
  float e = 1.0 - pow(1.0 - t, 3.0);
  float vis = (1.0 - step(0.9995, t))
    * step(home.x, uMaxX * uRes.x)
    * step(home.y, uHeight)
    * step(-uDensity, home.y);
  if (vis < 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    vCenter = vec2(0.0);
    vSize = 0.0;
    vAlpha = 0.0;
    vLod = 0.0;
    vMerge = 0.0;
    return;
  }
  vec2 dir = normalize(vec2(h2 - 0.5, h3 - 0.5) + vec2(1e-4, 0.0));
  float reach = 0.08 + 0.92 * pow(h4, 2.4);
  vec2 off = dir * uSpread * reach;
  off.y += uGravity * uSpread * (0.25 + 0.75 * h4);
  vec2 scat = home + off;
  vec2 pos = mix(scat, home, e);
  vec2 perp = vec2(-dir.y, dir.x);
  pos += perp * (h2 - 0.5) * 2.0 * uSwirl * sin(e * 3.14159);
  float tt = uTime * uDrift;
  float amp = (1.0 - e) * (uSpread * 0.05 + 2.5);
  pos += vec2(
    sin(tt * (4.0 + 5.0 * h2) + h3 * 40.0),
    cos(tt * (3.5 + 5.5 * h3) + h2 * 40.0)
  ) * amp;
  pos.y += uLag * (1.0 - e) * (0.5 + 0.5 * h4);
  pos += vec2(h4 - 0.5, h1 - 0.5) * uDensity * 3.0
    * (1.0 - smoothstep(0.5, 0.85, t));
  float grow = smoothstep(0.55, 1.0, e);
  float sizeCss = mix(uSize, uDensity * 1.3, grow);
  vCenter = home + vec2(0.0, uScroll);
  vSize = sizeCss;
  vAlpha = mix(uFade, 1.0, e);
  vLod = (1.0 - e) * 1.5;
  vMerge = smoothstep(0.75, 0.97, t);
  gl_Position = vec4(
    pos.x / uRes.x * 2.0 - 1.0,
    1.0 - pos.y / uHeight * 2.0,
    0.0,
    1.0
  );
  gl_PointSize = max(sizeCss * uDpr, 1.0);
}`;

const POINT_FRAG = `#version 300 es
precision highp float;
uniform sampler2D uContent;
uniform vec2 uRes;
in vec2 vCenter;
in float vSize;
in float vAlpha;
in float vLod;
in float vMerge;
out vec4 outColor;
void main () {
  vec2 o = gl_PointCoord - 0.5;
  vec2 uv = clamp((vCenter + o * vSize) / uRes, 0.0, 1.0);
  vec4 tex = textureLod(uContent, uv, vLod);
  float circle = 1.0 - smoothstep(0.25, 0.5, length(o));
  float mask = mix(circle, 1.0, vMerge);
  float a = vAlpha * mask * tex.a;
  if (a < 0.01) discard;
  outColor = vec4(tex.rgb, a);
}`;

export function startParticles(cards: HTMLElement[]) {
  const list = cards[0]?.parentElement;
  if (!list) return;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { antialias: false });
  const program = gl?.createProgram();
  if (!gl || !program) return;
  for (const [type, source] of [[gl.VERTEX_SHADER, POINT_VERT], [gl.FRAGMENT_SHADER, POINT_FRAG]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program!);
    return;
  }
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const uniform = (name: string) => gl.getUniformLocation(program, "u" + name);
  const density = 2;
  const dpr = Math.min(devicePixelRatio, 2);
  const settings = { Density: density, Dpr: dpr, Size: 1.25, Fade: 0.85,
    Spread: 220, Gravity: 0.35, Drift: 0.7, Swirl: 60, Stagger: 0.7, MaxX: 1 };
  for (const [key, value] of Object.entries(settings)) gl.uniform1f(uniform(key), value);
  const time = uniform("Time"), height = uniform("Height"), band = uniform("Band");
  const grid = uniform("Grid"), res = uniform("Res"), scroll = uniform("Scroll");
  const start = uniform("WinStart"), line = uniform("Line");
  canvas.ariaHidden = "true";
  canvas.style.cssText = "position:absolute;left:0;width:100%;pointer-events:none;z-index:10";
  list.append(canvas);

  const textures = new Map<HTMLElement, WebGLTexture>();
  const actions = cards.map(card => card.querySelector<HTMLElement>("[data-project-actions]"));
  const nearby = new Set<HTMLElement>();
  let frame = 0;
  let generation = 0;
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function draw(now: number) {
    frame = 0;
    const bounds = list!.getBoundingClientRect();
    // Let a whole group of links settle before it becomes tappable.
    const baseline = Math.round(innerHeight * 0.68);
    let y = baseline;
    for (const action of actions) {
      if (!action) continue;
      const { top, bottom } = action.getBoundingClientRect();
      if (top <= baseline + 8 && bottom > baseline - 8) {
        y = Math.min(innerHeight, Math.ceil(bottom + 8));
        break;
      }
    }
    const h = innerHeight - y;
    const w = list!.clientWidth;
    const live = h > 0 && bounds.top < innerHeight && bounds.bottom > y;
    canvas.hidden = !live;
    if (!live) {
      cards.forEach(card => card.style.removeProperty("clip-path"));
      return;
    }
    canvas.style.top = (y - bounds.top) + "px";
    canvas.style.height = h + "px";
    // Give drifting grains room in the page gutters.
    const gutter = Math.max(0, Math.floor(bounds.left));
    canvas.style.left = -gutter + "px";
    canvas.style.width = w + 2 * gutter + "px";
    const pixelWidth = Math.round((w + 2 * gutter) * dpr);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== Math.round(h * dpr)) canvas.height = Math.round(h * dpr);
    gl!.viewport(Math.round(gutter * dpr), 0, Math.round(w * dpr), canvas.height);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.uniform1f(time, now / 1000);
    gl!.uniform1f(height, h);
    gl!.uniform1f(band, Math.min(420, h));
    gl!.uniform1f(line, 0);
    const cols = Math.ceil(w / density);
    for (const [card, texture] of Array.from(textures)) {
      const top = card.getBoundingClientRect().top - 40;
      const offset = y - top;
      const total = card.offsetHeight + 40;
      if (offset >= total || top >= innerHeight || card.matches(":focus-within")) {
        card.style.removeProperty("clip-path");
        continue;
      }
      card.style.clipPath = `inset(-60px -40px ${total - offset}px)`;
      const first = Math.max(0, Math.floor(offset / density));
      const rows = Math.ceil(Math.min(total, offset + h) / density) - first;
      gl!.bindTexture(gl!.TEXTURE_2D, texture);
      gl!.uniform2f(res, w, total);
      gl!.uniform2f(grid, cols, rows);
      gl!.uniform1f(scroll, offset);
      gl!.uniform1f(start, first);
      gl!.drawArrays(gl!.POINTS, 0, cols * rows);
      schedule();
    }
  }

  // Include the protruding folder tab and keep native links above the formation line.
  async function capture(card: HTMLElement) {
    const version = generation;
    const snapshot = await toCanvas(card, {
      pixelRatio: 1, skipFonts: true, height: card.offsetHeight + 40,
      style: { margin: "0", transform: "translateY(40px)", height: card.offsetHeight + "px", clipPath: "none" },
    });
    if (version !== generation || !nearby.has(card) || textures.has(card)) return;
    const texture = gl!.createTexture();
    if (!texture) return;
    gl!.bindTexture(gl!.TEXTURE_2D, texture);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, snapshot);
    gl!.generateMipmap(gl!.TEXTURE_2D);
    textures.set(card, texture);
    schedule();
  }
  function release(card: HTMLElement) {
    card.style.removeProperty("clip-path");
    gl!.deleteTexture(textures.get(card) ?? null);
    textures.delete(card);
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const card = entry.target as HTMLElement;
      if (entry.isIntersecting) {
        nearby.add(card);
        capture(card).catch(() => release(card));
      } else {
        nearby.delete(card);
        release(card);
      }
    }
    schedule();
  }, { rootMargin: "850px" });
  cards.forEach(card => observer.observe(card));
  function refresh() {
    generation++;
    nearby.forEach(card => {
      release(card);
      capture(card).catch(() => release(card));
    });
    schedule();
  }
  const theme = new MutationObserver(refresh);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  let previousWidth = list.clientWidth;
  const resize = new ResizeObserver(() => {
    if (previousWidth === list!.clientWidth) return;
    previousWidth = list!.clientWidth;
    refresh();
  });
  resize.observe(list);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  list.addEventListener("focusin", schedule);
  list.addEventListener("focusout", schedule);
  canvas.addEventListener("webglcontextlost", dispose);
  function dispose() {
    generation++;
    observer.disconnect();
    resize.disconnect();
    theme.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    list!.removeEventListener("focusin", schedule);
    list!.removeEventListener("focusout", schedule);
    cancelAnimationFrame(frame);
    cards.forEach(release);
    gl!.deleteProgram(program!);
    canvas.remove();
  }
  return dispose;
}
