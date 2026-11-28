import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products, services, type Product, type Copy } from "@/lib/sonex-content";
import { media, serviceMedia } from "@/lib/sonex-media";
import { useLanguage } from "./language";
import { ProductVisual } from "./product-visual";
import { Reveal } from "./reveal";

export function SectionHeading({ eyebrow, title, description }: { eyebrow: Copy; title: Copy; description?: Copy }) {
  const { t } = useLanguage();
  return <div className="section-heading"><span className="eyebrow">{t(eyebrow)}</span><h2>{t(title)}</h2>{description && <p>{t(description)}</p>}</div>;
}
export function ProjectCTA() {
  const { t } = useLanguage();
  return <section className="project-cta"><img className="cta-image" src={media.architecture} alt="" loading="lazy" /><Reveal className="container cta-inner"><div><span className="eyebrow">{t(["YOUR NEXT BIG IDEA", "فكرتك الكبيرة القادمة"])}</span><h2>{t(["Have an Idea? Let’s Build It Together.", "لديك فكرة؟ لنحققها معاً."])}</h2><p>{t(["Whether you need custom software, an AI-powered application, a website, or a complete business platform, SONEX is ready to turn your vision into reality.", "سواء كنت تحتاج برمجيات مخصصة أو تطبيقاً ذكياً أو موقعاً أو منصة أعمال متكاملة، سونكس مستعدة لتحويل رؤيتك إلى واقع."])}</p></div><div className="cta-actions"><Button variant="brand" size="lg" asChild><Link to="/contact">{t(["Start a Project", "ابدأ مشروعك"])}<ArrowUpRight /></Link></Button><Link to="/contact" className="text-link">{t(["Contact Us", "تواصل معنا"])}<ArrowRight size={16} /></Link></div></Reveal></section>;
}
export function Dashboard({ product, compact = false, variant = "overview" }: { product: Product; compact?: boolean; variant?: "overview" | "records" }) {
  return <ProductVisual product={product} compact={compact} interactive={!compact} initialTab={variant === "records" ? 1 : 0} />;
}
export function ProductGrid({ limit }: { limit?: number }) {
  const { t } = useLanguage();
  return <div className="product-grid">{products.slice(0, limit).map((p, i) => <Reveal key={p.slug} className="catalog-item"><Link to="/solutions/$slug" params={{ slug: p.slug }} className={`product-card catalog-${p.slug}`}><div className="product-visual"><ProductVisual product={p} compact /></div><div className="product-card-content"><div className="catalog-label"><span className="product-category">{t(p.category)}</span><span>0{i + 1}</span></div><h3>{t(p.name)}</h3><p>{t(p.short)}</p><span className="text-link">{t(["Explore Product", "اكتشف المنتج"])}<ArrowUpRight size={17} /></span></div></Link></Reveal>)}</div>;
}
export function FeaturedProducts() {
  const { t } = useLanguage();
  return <div className="featured-products">{products.slice(0, 3).map((p, i) => <Reveal className={`featured-row feature-${p.slug} ${i % 2 ? "feature-reverse" : ""}`} key={p.slug}><div className="featured-copy"><span className={`featured-icon tone-${p.tone}`}><p.icon /></span><span className="eyebrow">{t(p.category)}</span><h3>{t(p.name)}</h3><p>{t(p.description)}</p><div className="featured-tags">{p.features.slice(0, 3).map(f => <span key={f[0]}><Check size={13} />{t(f)}</span>)}</div><Button variant="corporate" asChild><Link to="/solutions/$slug" params={{ slug: p.slug }}>{t(["Explore Product", "اكتشف المنتج"])}<ArrowUpRight /></Link></Button></div><ProductVisual product={p} interactive /></Reveal>)}</div>;
}
export function ServiceGrid() {
  const { t } = useLanguage();
  return <div className="service-grid">{services.map((s, i) => <Reveal key={s.slug}><Link className={`service-card service-${s.slug}`} to="/services/$service" params={{ service: s.slug }}><div className="service-photo"><img src={serviceMedia[s.slug]} alt={t([`${s.name[0]} — illustrative technology visual`, `${s.name[1]} — تصور تقني توضيحي`])} loading="lazy" /><span className="service-number">0{i + 1}</span></div><div className="service-copy"><span className="service-icon"><s.icon size={23} /></span><h3>{t(s.name)}</h3><p>{t(s.description)}</p><span className="text-link">{t(["Explore Service", "اكتشف الخدمة"])}<ArrowUpRight size={16} /></span></div></Link></Reveal>)}</div>;
}
export function FeatureList({ items }: { items: readonly Copy[] }) {
  const { t } = useLanguage();
  return <div className="feature-list">{items.map(item => <div key={item[0]}><Check size={18} /><h3>{t(item)}</h3></div>)}</div>;
}
export function CapabilityAccordion({ items }: { items: readonly Copy[] }) {
  const { t } = useLanguage();
  return <div className="capability-accordion">{items.map((item, i) => <details key={item[0]} open={i === 0}><summary><span className="capability-number">0{i + 1}</span><h3>{t(item)}</h3><Plus size={20} /></summary><p>{t([`Discuss your ${item[0].toLowerCase()} requirements with SONEX to explore the right approach for your organization.`, `ناقش متطلبات ${item[1]} مع سونكس لاستكشاف النهج المناسب لمؤسستك.`])}</p></details>)}</div>;
}
export function PageVisual({ src, alt }: { src: string; alt: Copy }) {
  const { t } = useLanguage();
  return <Reveal className="page-visual"><img src={src} alt={t(alt)} loading="lazy" /><span>{t(["Illustrative visual", "تصور توضيحي"])}</span></Reveal>;
}
