import {
  Code2,
  BrainCircuit,
  Smartphone,
  Globe2,
  Layers3,
  UsersRound,
  ShieldCheck,
  Truck,
  GraduationCap,
  ChartNoAxesCombined,
  ContactRound,
  ShoppingCart,
} from "lucide-react";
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
export const products = [
  {
    slug: "nexus-erp",
    name: ["Nexus ERP", "نكسس ERP"],
    short: ["Your business. One connected platform.", "أعمالك في منصة واحدة مترابطة."],
    category: ["Enterprise resource planning", "تخطيط موارد المؤسسات"],
    icon: Layers3,
    tone: "blue",
    description: [
      "An integrated enterprise resource planning platform that connects business operations, departments, and resources through one centralized system.",
      "منصة متكاملة لتخطيط موارد المؤسسات تربط العمليات والأقسام والموارد في نظام مركزي واحد.",
    ],
    features: [
      ["Business operations", "عمليات الأعمال"],
      ["Department coordination", "تنسيق الأقسام"],
      ["Resource management", "إدارة الموارد"],
      ["Centralized information", "معلومات مركزية"],
    ],
  },
  {
    slug: "crew-management",
    name: ["Crew Management System", "نظام إدارة الطواقم"],
    short: ["People, schedules, and operations in sync.", "الأفراد والجداول والعمليات بتناغم."],
    category: ["Workforce operations", "عمليات القوى العاملة"],
    icon: UsersRound,
    tone: "cyan",
    description: [
      "A workforce management solution for organizing crew information, schedules, assignments, and operational activities.",
      "حل لإدارة القوى العاملة وتنظيم معلومات الطواقم والجداول والتكليفات والأنشطة التشغيلية.",
    ],
    features: [
      ["Crew information", "معلومات الطواقم"],
      ["Scheduling", "الجدولة"],
      ["Assignments", "التكليفات"],
      ["Operational activities", "الأنشطة التشغيلية"],
    ],
  },
  {
    slug: "safety-management",
    name: ["Safety Management System", "نظام إدارة السلامة"],
    short: ["A safer workplace. A clearer picture.", "بيئة عمل أكثر أماناً ورؤية أوضح."],
    category: ["Safety & compliance", "السلامة والامتثال"],
    icon: ShieldCheck,
    tone: "green",
    description: [
      "A digital platform for managing safety procedures, incidents, risk assessments, inspections, and compliance activities.",
      "منصة رقمية لإدارة إجراءات السلامة والحوادث وتقييم المخاطر والتفتيش وأنشطة الامتثال.",
    ],
    features: [
      ["Safety procedures", "إجراءات السلامة"],
      ["Incident management", "إدارة الحوادث"],
      ["Risk assessments", "تقييم المخاطر"],
      ["Inspections & compliance", "التفتيش والامتثال"],
    ],
  },
  {
    slug: "transportation-management",
    name: ["Transportation Management System", "نظام إدارة النقل"],
    short: ["Moving operations forward, seamlessly.", "عمليات نقل تتقدم بسلاسة."],
    category: ["Transport & logistics", "النقل والخدمات اللوجستية"],
    icon: Truck,
    tone: "blue",
    description: [
      "A solution for managing fleets, coordinating logistics, tracking operations, and optimizing transportation workflows.",
      "حل لإدارة الأساطيل وتنسيق الخدمات اللوجستية وتتبع العمليات وتحسين سير أعمال النقل.",
    ],
    features: [
      ["Fleet management", "إدارة الأساطيل"],
      ["Logistics coordination", "تنسيق الخدمات اللوجستية"],
      ["Operations tracking", "تتبع العمليات"],
      ["Transportation workflows", "سير أعمال النقل"],
    ],
  },
  {
    slug: "education-training",
    name: ["Education & Training Management System", "نظام إدارة التعليم والتدريب"],
    short: ["A smarter foundation for learning.", "أساس أذكى للتعلم."],
    category: ["Education & training", "التعليم والتدريب"],
    icon: GraduationCap,
    tone: "cyan",
    description: [
      "A centralized platform for managing courses, training programs, users, assessments, and educational activities.",
      "منصة مركزية لإدارة الدورات والبرامج التدريبية والمستخدمين والتقييمات والأنشطة التعليمية.",
    ],
    features: [
      ["Course management", "إدارة الدورات"],
      ["Training programs", "البرامج التدريبية"],
      ["User management", "إدارة المستخدمين"],
      ["Assessments", "التقييمات"],
    ],
  },
  {
    slug: "financial-management",
    name: ["Financial Management System", "نظام الإدارة المالية"],
    short: ["Clarity and control for every financial decision.", "وضوح وتحكم لكل قرار مالي."],
    category: ["Finance & administration", "المالية والإدارة"],
    icon: ChartNoAxesCombined,
    tone: "green",
    description: [
      "A business financial platform for organizing financial operations, transactions, budgets, and reporting.",
      "منصة مالية للأعمال لتنظيم العمليات المالية والمعاملات والميزانيات والتقارير.",
    ],
    features: [
      ["Financial operations", "العمليات المالية"],
      ["Transactions", "المعاملات"],
      ["Budgets", "الميزانيات"],
      ["Financial reporting", "التقارير المالية"],
    ],
  },
  {
    slug: "hr-management",
    name: ["Human Resources Management System", "نظام إدارة الموارد البشرية"],
    short: ["Put your people at the heart of your business.", "ضع أفرادك في قلب أعمالك."],
    category: ["Human resources", "الموارد البشرية"],
    icon: ContactRound,
    tone: "blue",
    description: [
      "A comprehensive HR solution for managing employee information, attendance, leave, recruitment, and HR workflows.",
      "حل شامل للموارد البشرية لإدارة معلومات الموظفين والحضور والإجازات والتوظيف وسير العمل.",
    ],
    features: [
      ["Employee information", "معلومات الموظفين"],
      ["Attendance & leave", "الحضور والإجازات"],
      ["Recruitment", "التوظيف"],
      ["HR workflows", "سير عمل الموارد البشرية"],
    ],
  },
  {
    slug: "procurement-management",
    name: ["Procurement Management System", "نظام إدارة المشتريات"],
    short: ["From request to purchase. Without the friction.", "من الطلب إلى الشراء دون تعقيد."],
    category: ["Purchasing & suppliers", "المشتريات والموردون"],
    icon: ShoppingCart,
    tone: "cyan",
    description: [
      "A procurement platform for streamlining purchasing operations, supplier management, purchase requests, and approval workflows.",
      "منصة مشتريات لتبسيط عمليات الشراء وإدارة الموردين وطلبات الشراء ومسارات الموافقة.",
    ],
    features: [
      ["Purchasing operations", "عمليات الشراء"],
      ["Supplier management", "إدارة الموردين"],
      ["Purchase requests", "طلبات الشراء"],
      ["Approval workflows", "مسارات الموافقة"],
    ],
  },
] as const;
export type Product = (typeof products)[number];
export const nav = [
  { to: "/", label: ["Home", "الرئيسية"] },
  { to: "/about", label: ["About Us", "من نحن"] },
  { to: "/services", label: ["Services", "خدماتنا"] },
  { to: "/solutions", label: ["Our Solutions", "حلولنا"] },
  { to: "/contact", label: ["Contact Us", "تواصل معنا"] },
] as const;
export function metadata(title: string, description: string) {
  return {
    meta: [
      { title: `${title} | SONEX` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | SONEX` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
