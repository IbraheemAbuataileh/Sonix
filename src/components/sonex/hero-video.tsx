import { useEffect, useRef, useState } from "react";

export type BackgroundVideoSource = {
  /** Lightweight rendition for narrow screens. */
  small: string;
  /** Default rendition for tablets and desktops. */
  large: string;
  /** Still frame shown before playback and as the fallback. */
  poster: string;
};

/**
 * Decorative, muted, looping background video.
 *
 * The poster is rendered on the server; the video source is only attached on the
 * client so phones get the small rendition, and nothing is downloaded at all for
 * visitors who prefer reduced motion or have Save-Data enabled. Playback pauses
 * while the video is scrolled out of view.
 */
export function BackgroundVideo({
  source,
  className = "",
}: {
  source: BackgroundVideoSource;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      ?.saveData;
    if (reduceMotion || saveData) return;
    setSrc(window.matchMedia("(max-width: 700px)").matches ? source.small : source.large);
  }, [source.small, source.large]);

  useEffect(() => {
    const video = ref.current;
    if (!video || !src) return;
    video.muted = true; // React does not reliably reflect `muted` as an attribute; autoplay requires it.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) video.play().catch(() => undefined);
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <div className={`background-video ${className}`} aria-hidden="true">
      <video
        ref={ref}
        src={src}
        poster={source.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        tabIndex={-1}
      />
    </div>
  );
}
