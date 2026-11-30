import { useEffect, useState } from "react";
import type { Copy } from "@/lib/sonex-content";
import { useLanguage } from "./language";

/**
 * Looping, muted video with a still poster.
 *
 * The poster renders on the server; the video source is attached only on the client,
 * and never for visitors who prefer reduced motion or have Save-Data enabled, so they
 * get the still image without downloading the video. Without a poster, the video is
 * always attached (so its first frame shows) but only autoplays when motion is allowed.
 */
export function HeroVideo({
  src,
  poster,
  label,
  className = "",
  width = 1284,
  height = 724,
}: {
  src: string;
  poster?: string | undefined;
  label: Copy;
  className?: string;
  width?: number;
  height?: number;
}) {
  const { t } = useLanguage();
  const [videoSrc, setVideoSrc] = useState<string>();
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      ?.saveData;
    const motion = !reduceMotion && !saveData;
    if (motion || !poster) setVideoSrc(src);
    setPlay(motion);
  }, [src, poster]);

  return (
    <figure className={`art ${className}`}>
      <video
        src={videoSrc}
        poster={poster}
        autoPlay={play}
        muted
        loop
        playsInline
        preload={poster ? "none" : "metadata"}
        aria-label={t(label)}
        width={width}
        height={height}
      />
      <figcaption>{t(["Illustrative visual", "تصور توضيحي"])}</figcaption>
    </figure>
  );
}
