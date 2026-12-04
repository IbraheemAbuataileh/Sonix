import { Code2, BrainCircuit, Smartphone, Globe2 } from "lucide-react";
export type Language = "en" | "ar";
export type Copy = readonly [string, string];
export const services = [
  {
    slug: "programming",
    name: ["Programming Solutions", "حلول البرمجة"],
    icon: Code2,
    description: [
      "Purpose-built software. Made for the way you work.",
      "برمجيات مصممة خصيصاً لطريقة عملك.",
    ],
    detail: [
      "Custom software development, enterprise applications, business systems, and tailored digital platforms.",
      "تطوير برمجيات مخصصة وتطبيقات مؤسسية وأنظمة أعمال ومنصات رقمية مصممة لاحتياجاتك.",
    ],
    capabilities: [
      ["Custom software", "برمجيات مخصصة"],
      ["Enterprise systems", "أنظمة مؤسسية"],
      ["System integration", "تكامل الأنظمة"],
      ["Workflow automation", "أتمتة سير العمل"],
    ],
  },
  {
    slug: "ai",
    name: ["AI Solutions", "حلول الذكاء الاصطناعي"],
    icon: BrainCircuit,
    description: [
      "Intelligence that turns possibilities into progress.",
      "ذكاء يحوّل الإمكانات إلى تقدم.",
    ],
    detail: [
      "AI-powered applications, intelligent assistants, business automation, and data-driven solutions.",
      "تطبيقات مدعومة بالذكاء الاصطناعي ومساعدون أذكياء وأتمتة الأعمال وحلول قائمة على البيانات.",
    ],
    capabilities: [
      ["AI assistants & chatbots", "مساعدون أذكياء وروبوتات محادثة"],
      ["Document-based AI applications", "تطبيقات ذكاء اصطناعي للمستندات"],
      ["AI automation", "أتمتة بالذكاء الاصطناعي"],
      ["Intelligent data solutions", "حلول بيانات ذكية"],
    ],
  },
  {
    slug: "mobile",
    name: ["Mobile Solutions", "حلول تطبيقات الجوال"],
    icon: Smartphone,
    description: [
      "Exceptional experiences. In the palm of your hand.",
      "تجارب استثنائية بين يديك.",
    ],
    detail: [
      "Modern Android and iOS applications with seamless user experiences.",
      "تطبيقات أندرويد وiOS عصرية بتجارب استخدام سلسة.",
    ],
    capabilities: [
      ["iOS applications", "تطبيقات iOS"],
      ["Android applications", "تطبيقات أندرويد"],
      ["Cross-platform development", "تطوير متعدد المنصات"],
      ["Mobile business applications", "تطبيقات أعمال للجوال"],
    ],
  },
  {
    slug: "web",
    name: ["Web Solutions", "حلول الويب"],
    icon: Globe2,
    description: ["Digital platforms that connect you to opportunity.", "منصات رقمية تصلك بالفرص."],
    detail: [
      "Professional websites, web applications, dashboards, and enterprise web platforms.",
      "مواقع احترافية وتطبيقات ويب ولوحات تحكم ومنصات ويب مؤسسية.",
    ],
    capabilities: [
      ["Corporate websites", "مواقع الشركات"],
      ["Web applications", "تطبيقات الويب"],
      ["Customer portals", "بوابات العملاء"],
      ["Administrative dashboards", "لوحات التحكم الإدارية"],
    ],
  },
] as const;
export const nav = [
  { to: "/", label: ["Home", "الرئيسية"] },
  { to: "/about", label: ["About Us", "من نحن"] },
  { to: "/services", label: ["Services", "خدماتنا"], menu: "services" },
  { to: "/solutions", label: ["Products", "منتجاتنا"], menu: "products" },
  { to: "/contact", label: ["Contact", "تواصل معنا"] },
] as const;
export function metadata(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | Grid-Teck` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Grid-Teck` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
