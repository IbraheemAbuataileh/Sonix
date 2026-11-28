import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import type { DotLottie } from "@lottiefiles/dotlottie-react";

// The player (and its WebAssembly renderer) is code-split and only requested when a scene nears the viewport.
const LottiePlayer = lazy(() => import("./lottie-player"));

/**
 * Reusable, decorative Lottie animation.
 *
 * - Lazy-loads the official dotLottie player when the scene is about to scroll into view.
 * - Reserves its space up front (via CSS aspect-ratio) so nothing shifts when it loads.
 * - Fades in once the first frame is ready.
 * - Honours prefers-reduced-motion by showing a single still frame instead of playing.
 * - Rendering is frozen automatically while off-screen (dotLottie's freezeOnOffscreen default).
 */
export function LottieScene({
  src,
  label,
  className = "",
  speed = 1,
}: {
  src: string;
  /** Accessible description; pass an empty string for purely decorative scenes. */
  label: string;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const onPlayer = useCallback(
    (player: DotLottie | null) => {
      if (!player) return;
      player.addEventListener("load", () => {
        if (still) player.setFrame(Math.floor(player.totalFrames / 2));
        setReady(true);
      });
    },
    [still],
  );

  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };

  return (
    <div ref={ref} className={`lottie-scene ${ready ? "is-ready" : ""} ${className}`} {...a11y}>
      {near && (
        <Suspense fallback={null}>
          <LottiePlayer
            key={still ? "still" : "motion"}
            src={src}
            autoplay={!still}
            loop={!still}
            speed={speed}
            renderConfig={{ autoResize: true }}
            dotLottieRefCallback={onPlayer}
          />
        </Suspense>
      )}
    </div>
  );
}
