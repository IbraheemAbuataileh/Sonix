/**
 * SONEX brand artwork, served from /public/media/sonex.
 * WebP renditions of the source PNGs in /design/source-images (kept out of public so they are not deployed). All of it is illustrative
 * concept art, not product screenshots, so pages label it as such.
 */
const base = "/media/sonex";

export const media = {
  hero: `${base}/hero-ai-platform.webp`,
  /** Animated hero loop (rendered on black; blended into the hero with mix-blend-mode). */
  heroVideo: "/media/hero/sonex-ai-chip.mp4",
  heroVideoPoster: "/media/hero/sonex-ai-chip-poster.webp",
  /** Looping platform animation for the home "Why Grid-Teck" section. */
  whyVideo: "/media/why/sonex-technology-loop.mp4",
  /** Animated laptop dashboard for the About page hero. */
  aboutHero: "/media/about/neon-laptop-dashboard.gif",
  network: `${base}/sonex-network.webp`,
  ecosystem: `${base}/sonex-ecosystem.webp`,
  cubeAi: `${base}/cube-ai.webp`,
  cubeCloud: `${base}/cube-cloud.webp`,
  cubeAnalytics: `${base}/cube-analytics.webp`,
  cubeCircuit: `${base}/cube-circuit.webp`,
};

export const serviceMedia: Record<string, string> = {
  programming: media.cubeCircuit,
  ai: media.cubeAi,
  mobile: media.cubeAnalytics,
  web: media.cubeCloud,
};

/** Animated service icons (CSS-animated SVGs in /public/SONEX-animated-icons) for the service cards. */
const icons = "/SONEX-animated-icons";
export const serviceIcons: Record<string, string> = {
  programming: `${icons}/custom-development.svg`,
  ai: `${icons}/ai-automation.svg`,
  mobile: `${icons}/system-integration.svg`,
  web: `${icons}/cloud-solutions.svg`,
};

/** Light versions of the service icons for dark backgrounds (the service page heroes). */
export const serviceIconsLight: Record<string, string> = {
  programming: `${icons}/light/custom-development.svg`,
  ai: `${icons}/light/ai-automation.svg`,
  mobile: `${icons}/light/system-integration.svg`,
  web: `${icons}/light/cloud-solutions.svg`,
};
