import { createFileRoute } from "@tanstack/react-router";
import { metadata } from "@/lib/sonex-content";
import { useLanguage } from "@/components/sonex/language";
import { ProductGrid, ProjectCTA, FeaturedProducts } from "@/components/sonex/shared";
export const Route = createFileRoute("/solutions/")({
  head: () =>
    metadata(
      "Our Digital Solutions",
      "Explore eight SONEX business solutions for ERP, workforce, safety, transportation, education, finance, HR and procurement.",
    ),
  component: Solutions,
});
function Solutions() {
  const { t } = useLanguage();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t(["OUR SOLUTIONS", "حلولنا"])}</span>
          <h1>
            {t([
              "SONEX Products. Built for your business.",
              "منتجات سونكس. مصممة لأعمالك.",
            ])}
          </h1>
          <p>
            {t([
              "From connected enterprise operations to focused business workflows, discover the right foundation for your organization.",
              "من عمليات المؤسسات المترابطة إلى مسارات الأعمال المتخصصة، اكتشف الأساس المناسب لمؤسستك.",
            ])}
          </p>
        </div>
      </section>
      <section className="section"><div className="container"><FeaturedProducts /></div></section>
      <section className="section solutions-section">
        <div className="container">
          <ProductGrid />
          <p className="preview-caption">
            {t([
              "Dashboard visuals are illustrative concepts, not actual product screenshots.",
              "لوحات التحكم تصورات توضيحية وليست صوراً فعلية للمنتجات.",
            ])}
          </p>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
