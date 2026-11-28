import { useState } from "react";
import { ArrowUpRight, Check, CalendarDays, Layers3, ShieldCheck, Package, UsersRound, Search, LayoutGrid, ChevronRight, ChartNoAxesCombined } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Product } from "@/lib/sonex-content";
import { media } from "@/lib/sonex-media";
import { useLanguage } from "./language";

export function ProductVisual({ product, interactive = false, compact = false, initialTab = 0 }: { product: Product; interactive?: boolean; compact?: boolean; initialTab?: number }) {
  const { t } = useLanguage();
  const [tab, setTab] = useState(initialTab);
  const isCrew = product.slug === "crew-management" || product.slug === "hr-management";
  const isSafety = product.slug === "safety-management";
  const isFinance = product.slug === "financial-management";
  const isEducation = product.slug === "education-training";
  const isTransport = product.slug === "transportation-management";
  const isProcurement = product.slug === "procurement-management";
  return (
    <div className={`product-scene scene-${product.slug} ${compact ? "scene-compact" : ""}`}>
      <div className="scene-grid" aria-hidden="true" />
      {product.slug === "nexus-erp" && <img className="scene-object" src={media.enterprise} alt="" loading="lazy" />}
      {isCrew && <img className="scene-object" src={media.workforce} alt="" loading="lazy" />}
      <div className="product-interface" dir="ltr">
        <div className="interface-chrome"><span className="chrome-dots">● ● ●</span><span>SONEX / {product.name[0]}</span><ArrowUpRight size={12} /></div>
        <div className="interface-body">
          <aside className="interface-sidebar" aria-hidden="true"><product.icon /><LayoutGrid /><UsersRound /><CalendarDays /><ChartNoAxesCombined /></aside>
          <div className="interface-main">
            <div className="interface-heading"><div><span>SONEX WORKSPACE</span><h4>{t(product.name)}</h4></div><Search size={15} /></div>
            {interactive && <div className="interface-tabs" role="tablist" aria-label={t(["Concept workspace", "مساحة عمل توضيحية"])}>
              {[t(["Overview", "نظرة عامة"]), t(["Operations", "العمليات"])].map((label, i) => <Button key={label} variant="ghost" size="sm" role="tab" aria-selected={tab === i} onClick={() => setTab(i)}>{label}</Button>)}
            </div>}
            {tab === 1 ? <div className="interface-operations">{product.features.map((f) => <div key={f[0]}><product.icon size={15} /><span>{t(f)}</span><span className="demo-status">{t(["Sample", "مثال"])}</span><ChevronRight size={12} /></div>)}</div> : <>
              <div className="interface-metrics">{product.features.slice(0, 3).map((f, i) => <div key={f[0]}><span>{t(f)}</span><strong>{(isFinance ? ["48.2k", "12.8k", "36.4k"] : isSafety ? ["12", "04", "28"] : isCrew ? ["48", "12", "06"] : isEducation ? ["24", "08", "96"] : isTransport ? ["32", "18", "14"] : isProcurement ? ["18", "42", "06"] : ["128", "08", "24"])[i]}</strong><small>{t(["Sample data", "بيانات توضيحية"])}</small></div>)}</div>
              <div className="interface-workspace">
                {isCrew ? <div className="crew-roster">{product.features.map((f, i) => <div key={f[0]}><span className="roster-avatar">{["AM", "SA", "MK", "RN"][i]}</span><span>{t(f)}<small>{t(["Sample schedule", "جدول توضيحي"])}</small></span><div className="schedule-blocks"><i /><i /><i /></div></div>)}</div>
                : isSafety ? <div className="risk-workspace"><ShieldCheck /><div><h5>{t(["Safety overview", "نظرة عامة على السلامة"])}</h5>{product.features.map((f, i) => <div key={f[0]}><span>{t(f)}</span><span className={`risk-level level-${i}`} /></div>)}</div></div>
                : isTransport ? <div className="transport-map"><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" /><product.icon className="map-marker marker-one" /><product.icon className="map-marker marker-two" /><span className="map-label">{t(["Fleet operations · concept", "عمليات الأسطول · تصور"])}</span></div>
                : isEducation ? <div className="course-workspace">{product.features.slice(0, 3).map((f, i) => <div key={f[0]}><product.icon /><h5>{t(f)}</h5><div className={`course-progress progress-${i}`} /><small>{t(["Sample program", "برنامج توضيحي"])}</small></div>)}</div>
                : isProcurement ? <div className="procurement-workspace">{product.features.map((f, i) => <div key={f[0]}><Package size={18} /><h5>{t(f)}</h5><span>0{i + 1}</span><ChevronRight size={12} /></div>)}</div>
                : <div className="analytics-workspace"><div className="analytics-chart"><h5>{t(isFinance ? ["Financial reporting", "التقارير المالية"] : ["Business operations", "عمليات الأعمال"])}</h5><div className="analytic-bars">{[4, 7, 5, 9, 6, 10, 8, 12, 9, 11].map((n, i) => <span key={i} className={`analytic-bar height-${n}`} />)}</div><small>JAN · FEB · MAR · APR · MAY · JUN</small></div><div className="analytics-summary"><Layers3 /><h5>{t(product.features[2])}</h5><div className="summary-ring"><span>76%</span></div></div></div>}
              </div>
              <div className="interface-bottom"><Check size={12} /><span>{t(product.short)}</span><span className="demo-status">CONCEPT</span></div>
            </>}
          </div>
        </div>
      </div>
      {!compact && <div className="scene-floating"><product.icon size={21} /><div><strong>{t(product.features[tab === 0 ? 0 : 1])}</strong><span>{t(["One connected workspace", "مساحة عمل مترابطة"])}</span></div><Check size={16} /></div>}
      <span className="scene-caption">{t(["ILLUSTRATIVE PRODUCT CONCEPT", "تصور توضيحي للمنتج"])}</span>
    </div>
  );
}