import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { motion } from "./motion";

const ImageGeneration = lazy(async () => {
  const { ImageGeneration, PRESETS, setFrameRate } = await import("img-fx");
  // img-fx stores timing on the shared preset, in seconds, for each theme.
  for (const mode of Object.values(PRESETS["pixels-organic"].modes)) {
    mode.revealConfig = {
      ...mode.revealConfig,
      duration: 0.9,
      pixDuration: 0.76,
    };
  }
  setFrameRate(24);
  return { default: ImageGeneration };
});

// The underlying responsive image remains available if WebGL initialization fails.
class EffectBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// Software WebGL can block the main thread for seconds when compiling this shader.
let accelerated: boolean | undefined;
function supportsReveal() {
  if (accelerated !== undefined) return accelerated;
  const gl = document.createElement("canvas").getContext("webgl2", {
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return false;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : "";
  accelerated = !/swiftshader|llvmpipe|softpipe|software rasterizer/i.test(
    renderer,
  );
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return accelerated;
}

function Reveal({ src, theme }: { src: string; theme: "dark" | "light" }) {
  const [finished, finish] = useState(false);
  useEffect(() => {
    // A lost graphics context or stalled texture must never hide the portrait.
    const timer = window.setTimeout(() => finish(true), 1800);
    return () => clearTimeout(timer);
  }, []);
  if (finished) return null;
  return (
    <EffectBoundary>
      <Suspense fallback={null}>
        <ImageGeneration
          className="portrait-reveal"
          preset="pixels-organic"
          theme={theme}
          images={[src]}
          autoReveal
          revealInitialDelay={0}
          borderRadius={13}
          onCycle={({ phase }) => {
            if (phase === "visible") finish(true);
          }}
        >
          <div aria-hidden="true" />
        </ImageGeneration>
      </Suspense>
    </EffectBoundary>
  );
}

const root = document.documentElement;
const currentTheme = (): "dark" | "light" =>
  root.dataset.theme === "dark" ? "dark" : "light";
const canPlay = () => root.classList.contains("arrive") && !motion.matches;

export function HeroPortrait() {
  const [theme, setTheme] = useState(currentTheme);
  const [play, setPlay] = useState(false);
  const [image, setImage] = useState("");

  useEffect(() => {
    const sync = () => {
      setTheme(currentTheme());
      setPlay(canPlay() && supportsReveal());
    };
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributeFilter: ["class", "data-theme"] });
    sync();
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portrait-image">
      <img
        key={theme}
        id="hero-photo"
        className={theme + "-photo"}
        alt="Gopal Gupta"
        {...{ fetchpriority: "high" }}
        sizes="(max-width:820px) min(85vw, 370px), (max-width:1440px) 36vw, 530px"
        srcSet={`/hero-${theme}-640.webp 640w, /hero-${theme}-1120.webp 1120w`}
        src={`/hero-${theme}-1120.webp`}
        onLoad={(e) => setImage(e.currentTarget.currentSrc)}
      />
      {play && image.includes(`/hero-${theme}-`) && (
        <Reveal key={"reveal-" + theme} src={image} theme={theme} />
      )}
    </div>
  );
}
