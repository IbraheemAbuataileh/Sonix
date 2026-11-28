import collaboration from "@/assets/collaboration.webp.asset.json";
import architecture from "@/assets/digital-architecture.webp.asset.json";
import strategy from "@/assets/strategy.webp.asset.json";
import ai from "@/assets/ai-network.webp.asset.json";
import software from "@/assets/software-team.webp.asset.json";
import web from "@/assets/web-experience.webp.asset.json";
import mobile from "@/assets/mobile-experience.webp.asset.json";
import enterprise from "@/assets/enterprise-visual.webp.asset.json";
import workforce from "@/assets/workforce-visual.webp.asset.json";
import maritime from "@/assets/industry-maritime.webp.asset.json";
import logistics from "@/assets/industry-logistics.webp.asset.json";
import education from "@/assets/industry-education.webp.asset.json";
import corporate from "@/assets/industry-enterprise.webp.asset.json";
import finance from "@/assets/industry-finance.webp.asset.json";
import hr from "@/assets/industry-hr.webp.asset.json";

export const media = {
  collaboration: collaboration.url,
  architecture: architecture.url,
  strategy: strategy.url,
  ai: ai.url,
  software: software.url,
  web: web.url,
  mobile: mobile.url,
  enterprise: enterprise.url,
  workforce: workforce.url,
};
export const serviceMedia: Record<string, string> = {
  programming: media.software,
  ai: media.ai,
  mobile: media.mobile,
  web: media.web,
};
/**
 * Locally hosted motion assets (served from /public/media).
 * - Hero video: "Animation of futuristic devices", Mixkit (mixkit.co, item 99786), Mixkit Stock Video Free License.
 * - Lottie: "Isometric data analysis" by Abdul Latif, and "3D Hologram" by Lorelvis Estevez,
 *   both from LottieFiles under the Lottie Simple License (lottiefiles.com/page/license).
 */
export const heroVideo = {
  small: "/media/hero/futuristic-devices-360.mp4",
  large: "/media/hero/futuristic-devices-720.mp4",
  poster: "/media/hero/futuristic-devices-poster.jpg",
};
export const lottieMedia = {
  dataAnalysis: "/media/lottie/isometric-data-analysis.lottie",
  hologram: "/media/lottie/3d-hologram.lottie",
};
export const industryMedia =[maritime.url, logistics.url, education.url, corporate.url, finance.url, hr.url];