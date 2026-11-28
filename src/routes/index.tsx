import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Target,
  Cpu,
  Expand,
  PencilRuler,
  Workflow,
  Ship,
  Truck,
  GraduationCap,
  Building2,
  Landmark,
  UsersRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/sonex/language";
import { SectionHeading, ServiceGrid, ProductGrid, ProjectCTA, FeaturedProducts } from "@/components/sonex/shared";
import { metadata, services, products } from "@/lib/sonex-content";
import { media, industryMedia, heroVideo, lottieMedia } from "@/lib/sonex-media";
import { ProductVisual } from "@/components/sonex/product-visual";
import { Reveal } from "@/components/sonex/reveal";
import { BackgroundVideo } from "@/components/sonex/hero-video";
import { LottieScene } from "@/components/sonex/lottie-scene";
export const Route = createFileRoute("/")({
  head: () =>
    metadata(
      "Engineering Digital Solutions. Empowering Businesses.",
      "SONEX designs powerful software, AI applications, mobile experiences and web platforms that help businesses innovate and grow.",
    ),
  component: Home,
});
const reasons = [
  {
    icon: Target,
    name: ["Business-Driven Development", "تطوير قائم على الأعمال"],
    description: ["Your goals guide every decision we make.", "أهدافك توجه كل قرار نتخذه."],
  },
  {
    icon: Cpu,
    name: ["Modern Technology", "تقنيات عصرية"],
    description: [
      "Forward-thinking tools. Thoughtfully applied.",
      "أدوات مستقبلية تُستخدم بعناية.",
    ],
  },
  {
    icon: Expand,
    name: ["Scalable Solutions", "حلول قابلة للتوسع"],
    description: ["Built around today. Ready for tomorrow.", "مصممة لليوم ومستعدة للغد."],
  },
  {
    icon: PencilRuler,
    name: ["User-Centered Design", "تصميم يتمحور حول المستخدم"],
    description: [
      "Intuitive experiences with people at the center.",
      "تجارب سهلة تضع الإنسان في المركز.",
    ],
  },
  {
    icon: Workflow,
    name: ["End-to-End Development", "تطوير متكامل"],
    description: [
      "One partner, from the first idea to what’s next.",
      "شريك واحد من الفكرة الأولى إلى الخطوة التالية.",
    ],
  },
] as const;
const process = [
  {
    name: ["Discover", "الاكتشاف"],
    description: ["Understand your business and your ambition.", "نفهم أعمالك وطموحاتك."],
  },
  {
    name: ["Plan", "التخطيط"],
    description: ["Define the path and align on priorities.", "نحدد المسار ونتفق على الأولويات."],
  },
  {
    name: ["Design", "التصميم"],
    description: ["Shape an experience around your users.", "نصمم تجربة حول مستخدميك."],
  },
  {
    name: ["Develop", "التطوير"],
    description: ["Bring your solution to life, thoughtfully.", "نحول حلك إلى واقع بعناية."],
  },
  {
    name: ["Launch", "الإطلاق"],
    description: ["Make the transition from vision to reality.", "ننقل الرؤية إلى الواقع."],
  },
  {
    name: ["Support", "الدعم"],
    description: ["Keep improving as your business evolves.", "نواصل التحسين مع تطور أعمالك."],
  },
] as const;
const industries = [
  { icon: Ship, name: ["Maritime & Shipping", "القطاع البحري والشحن"] },
  { icon: Truck, name: ["Transportation & Logistics", "النقل والخدمات اللوجستية"] },
  { icon: GraduationCap, name: ["Education & Training", "التعليم والتدريب"] },
  { icon: Building2, name: ["Enterprise & Corporate", "المؤسسات والشركات"] },
  { icon: Landmark, name: ["Finance & Administration", "المالية والإدارة"] },
  { icon: UsersRound, name: ["Human Resources", "الموارد البشرية"] },
] as const;
function Home() {
  const { t } = useLanguage();
  return (
    <>
      <section className="hero redesign-hero hero--video">
        <BackgroundVideo source={heroVideo} className="hero-visual" />
        <div className="container hero-stage">
          <div className="hero-content">
            <span className="eyebrow eyebrow-dot">{t(["SONEX · TECHNOLOGY SOLUTIONS", "سونكس · حلول تقنية"])}</span>
            <h1>{t(["Engineering Digital Solutions.", "نهندس حلولاً رقمية."])}<span>{t(["Empowering Businesses.", "نمكّن الأعمال."])}</span></h1>
            <p className="hero-description">{t(["We design and build intelligent software products that simplify operations, connect businesses, and accelerate digital transformation.", "نصمم ونطوّر منتجات برمجية ذكية تُبسّط العمليات وتربط الأعمال وتسرّع التحول الرقمي."])}</p>
            <div className="hero-buttons"><Button asChild variant="brand"><Link to="/solutions">{t(["Explore Our Products", "اكتشف منتجاتنا"])}<ArrowUpRight /></Link></Button><Button asChild variant="corporate"><Link to="/contact">{t(["Start a Project", "ابدأ مشروعك"])}<ArrowUpRight /></Link></Button></div>
            <div className="hero-note"><span className="hero-note-line" />{t(["Smart technology. Real business purpose.", "تكنولوجيا ذكية. هدف حقيقي للأعمال."])}</div>
          </div>
          <div className="hero-product-composition"><ProductVisual product={products[0]} /><div className="hero-product-label"><span>01 / 08</span><strong>Nexus ERP</strong><Link to="/solutions/nexus-erp" aria-label={t(["Explore Nexus ERP", "اكتشف نكسس ERP"])}><ArrowUpRight size={20} /></Link></div></div>
        </div>
        <div className="hero-bottom container"><span>{t(["YOUR BUSINESS. CONNECTED.", "أعمالك. مترابطة."])}</span><span>{t(["DISCOVER WHAT WE BUILD", "اكتشف ما نصنعه"])}<ArrowDown size={14} /></span></div>
      </section>
      <div className="expertise-strip"><div className="container expertise-inner"><p className="expertise-intro">{t(["IDEAS INTO IMPACT", "من الأفكار إلى الأثر"])}</p>{services.map(s => <Link to="/services/$service" params={{ service: s.slug }} className="expertise-item" key={s.slug}><s.icon />{t(s.name)}</Link>)}</div></div>
      <section className="section portfolio-section"><div className="container"><Reveal><div className="heading-row"><SectionHeading eyebrow={["OUR PRODUCT PORTFOLIO", "محفظة منتجاتنا"]} title={["Purpose-built products. Powerful possibilities.", "منتجات هادفة. إمكانات قوية."]} description={["Connected systems. Clearer operations. Software built around the way your business works.", "أنظمة مترابطة. عمليات أوضح. برمجيات تناسب طريقة عمل مؤسستك."]} /><Link to="/solutions" className="text-link">{t(["All Products", "جميع المنتجات"])}<ArrowUpRight size={18} /></Link></div></Reveal><FeaturedProducts /></div></section>
      <section className="section solutions-section"><div className="container"><Reveal><div className="heading-row"><SectionHeading eyebrow={["THE COMPLETE COLLECTION", "المجموعة الكاملة"]} title={["A solution for every moving part.", "حل لكل جانب من أعمالك."]} description={["Explore our eight products. Find the right foundation for your next chapter.", "اكتشف منتجاتنا الثمانية. واعثر على الأساس المناسب لفصلك القادم."]} /><Link to="/solutions" className="text-link">{t(["View All Products", "عرض جميع المنتجات"])}<ArrowUpRight size={18} /></Link></div></Reveal><ProductGrid /><p className="preview-caption">{t(["All interface previews are illustrative concepts, not actual product screenshots.", "جميع معاينات الواجهات تصورات توضيحية وليست صوراً فعلية للمنتجات."])}</p></div></section>
      <section className="section"><div className="container"><Reveal><div className="heading-row"><SectionHeading eyebrow={["OUR CAPABILITIES", "قدراتنا"]} title={["What We Do", "ماذا نقدم"]} description={["From the first idea to a connected digital experience. Four areas of expertise, one technology partner.", "من الفكرة الأولى إلى تجربة رقمية مترابطة. أربعة مجالات خبرة، وشريك تقني واحد."]} /><Link to="/services" className="text-link">{t(["Explore Our Services", "اكتشف خدماتنا"])}<ArrowUpRight size={18} /></Link></div></Reveal><ServiceGrid /></div></section>
      <section className="section why-section"><LottieScene src={lottieMedia.hologram} label="" className="why-hologram" speed={0.8} /><div className="container"><Reveal className="why-layout"><div className="why-intro"><SectionHeading eyebrow={["WHY SONEX", "لماذا سونكس"]} title={["Technology Is Our Tool. Business Impact Is Our Goal.", "التكنولوجيا أداتنا. وأثر الأعمال هدفنا."]} /><p>{t(["We believe the best technology starts with understanding your business. Strategy, design, and development — with your goals at the center.", "نؤمن بأن أفضل تكنولوجيا تبدأ بفهم أعمالك. استراتيجية وتصميم وتطوير، وأهدافك في المركز."])}</p><Link className="text-link" to="/about">{t(["Get to Know SONEX", "تعرّف على سونكس"])}<ArrowRight size={17} /></Link><div className="why-photo"><img src={media.collaboration} alt={t(["Illustrative business collaboration scene", "تصور توضيحي للتعاون في الأعمال"])} loading="lazy" /><span>{t(["Ideas. People. Technology.", "أفكار. أشخاص. تكنولوجيا."])}</span></div></div><div className="why-grid">{reasons.map((r, i) => <div className="why-item" key={r.name[0]}><span><r.icon size={22} /></span><div><small>0{i + 1}</small><h3>{t(r.name)}</h3><p>{t(r.description)}</p></div></div>)}</div></Reveal></div></section>
      <section className="section process-section"><div className="container"><Reveal><div className="process-intro"><SectionHeading eyebrow={["HOW WE WORK", "كيف نعمل"]} title={["A Clear Path from Idea to Impact.", "مسار واضح من الفكرة إلى الأثر."]} description={["A thoughtful process. A shared vision. Every step, with purpose.", "عملية مدروسة. رؤية مشتركة. وكل خطوة، بهدف."]} /><LottieScene src={lottieMedia.dataAnalysis} label={t(["Illustrative animation of a specialist analysing business data on connected dashboards", "رسم متحرك توضيحي لمختص يحلل بيانات الأعمال عبر لوحات معلومات مترابطة"])} className="process-lottie" /></div><div className="process-grid">{process.map((p, i) => <div className="process-step" key={p.name[0]}><span>0{i + 1}</span><h3>{t(p.name)}</h3><p>{t(p.description)}</p></div>)}</div></Reveal></div></section>
      <section className="section"><div className="container"><Reveal><div className="heading-row"><SectionHeading eyebrow={["INDUSTRIES WE SERVE", "القطاعات التي نخدمها"]} title={["Different Industries. Shared Ambition.", "قطاعات مختلفة. طموح مشترك."]} /><p className="industry-intro">{t(["Technology shaped by the world you work in.", "تكنولوجيا تتشكل حول عالم أعمالك."])}</p></div></Reveal><div className="industry-grid">{industries.map((item, i) => <Reveal className="industry-item" key={item.name[0]}><img src={industryMedia[i]} alt={t(item.name)} loading="lazy" /><div><item.icon /><h3>{t(item.name)}</h3></div></Reveal>)}</div></div></section>
      <ProjectCTA />
    </>
  );
}
