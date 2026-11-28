import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Network, ListChecks, Target } from "lucide-react";
import { products, metadata } from "@/lib/sonex-content";
import { useLanguage } from "@/components/sonex/language";
import { Dashboard, SectionHeading, CapabilityAccordion, ProjectCTA } from "@/components/sonex/shared";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/solutions/$slug")({
  loader: ({ params }) => {
    const product = products.find((p) => p.slug === params.slug);
    if (!product) throw notFound();
    return { slug: product.slug };
  },
  head: ({ loaderData }) => {
    const product = products.find((item) => item.slug === loaderData?.slug);
    return metadata(
      product?.name[0] ?? "Solution unavailable",
      product?.description[0] ?? "Explore SONEX digital business solutions.",
    );
  },
  component: ProductPage,
});
function ProductPage() {
  const { slug } = Route.useLoaderData();
  const p = products.find((product) => product.slug === slug);
  if (!p) throw notFound();
  const { t } = useLanguage();
  return (
    <>
      <section className={`product-hero tone-${p.tone}`}>
        <div className="container">
          <div className="breadcrumb">
            <Link to="/solutions">{t(["Our Solutions", "حلولنا"])}</Link>
            <span>/</span>
            <span>{t(p.name)}</span>
          </div>
          <div className="product-hero-grid">
            <div>
              <span className="eyebrow">{t(p.category)}</span>
              <h1>{t(p.name)}</h1>
              <p>{t(p.description)}</p>
              <div className="hero-buttons">
                <Button asChild variant="brand">
                  <Link to="/contact">
                    {t(["Request a Demo", "اطلب عرضاً توضيحياً"])}
                    <ArrowUpRight />
                  </Link>
                </Button>
                <Button asChild variant="corporate">
                  <Link to="/contact">{t(["Contact Us", "تواصل معنا"])}</Link>
                </Button>
              </div>
            </div>
            <div>
              <Dashboard product={p} />
              <p className="preview-caption">
                {t(["Illustrative product concept", "تصور توضيحي للمنتج"])}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container product-overview">
          <div>
            <span className="eyebrow">{t(["PRODUCT OVERVIEW", "نظرة عامة على المنتج"])}</span>
            <h2>{t(p.short)}</h2>
          </div>
          <div>
            <p>{t(p.description)}</p>
            <p className="mt-4">
              {t([
                "Bring related information and activities into a focused digital workspace. Discuss your operational needs with our team to explore how this solution can fit your organization.",
                "اجمع المعلومات والأنشطة المرتبطة في مساحة عمل رقمية مركزة. ناقش احتياجاتك التشغيلية مع فريقنا لاستكشاف ملاءمة هذا الحل لمؤسستك.",
              ])}
            </p>
          </div>
        </div>
      </section>
      <section className="section process-section">
        <div className="container capabilities-layout">
          <SectionHeading
            eyebrow={["KEY CAPABILITIES", "القدرات الرئيسية"]}
            title={["A Clearer Way to Manage What Matters.", "طريقة أوضح لإدارة ما يهم."]}
          />
          <CapabilityAccordion items={p.features} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow={["BUSINESS BENEFITS", "فوائد الأعمال"]}
            title={["Built to Help You Move Forward.", "مصممة لمساعدتك على التقدم."]}
          />
          <div className="benefits-grid">
            {(
              [
                {
                  icon: Network,
                  title: ["Connected information", "معلومات مترابطة"],
                  copy: [
                    "Bring related business information together for a clearer view of your operations.",
                    "اجمع معلومات الأعمال المرتبطة للحصول على رؤية أوضح لعملياتك.",
                  ],
                },
                {
                  icon: ListChecks,
                  title: ["Organized workflows", "مسارات عمل منظمة"],
                  copy: [
                    "Give your teams a structured approach to the activities that matter to your business.",
                    "امنح فرقك نهجاً منظماً للأنشطة المهمة لأعمالك.",
                  ],
                },
                {
                  icon: Target,
                  title: ["Business-focused decisions", "قرارات تركز على الأعمال"],
                  copy: [
                    "Explore how a dedicated platform can support your organization’s priorities.",
                    "اكتشف كيف يمكن لمنصة متخصصة دعم أولويات مؤسستك.",
                  ],
                },
              ] as const
            ).map((b) => (
              <div key={b.title[0]}>
                <b.icon size={27} />
                <h3>{t(b.title)}</h3>
                <p>{t(b.copy)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section solutions-section">
        <div className="container">
          <SectionHeading
            eyebrow={["PRODUCT PREVIEW", "معاينة المنتج"]}
            title={["A Look at the Possibilities.", "نظرة على الإمكانات."]}
          />
          <p className="preview-note">
            {t([
              "These illustrative concepts show a possible dashboard direction, not actual product screenshots. Actual screenshots, detailed specifications, and confirmed technologies will be added when available.",
              "هذه تصورات توضيحية لاتجاه محتمل للوحة التحكم وليست صوراً فعلية للمنتج. ستضاف الصور الفعلية والمواصفات التفصيلية والتقنيات المؤكدة عند توفرها.",
            ])}
          </p>
          <div className="preview-grid">
            <div className={`preview-item tone-${p.tone}`}>
              <Dashboard product={p} />
              <p className="preview-caption">
                {t([
                  "Overview workspace — illustrative concept",
                  "مساحة النظرة العامة — تصور توضيحي",
                ])}
              </p>
            </div>
            <div className={`preview-item tone-${p.tone}`}>
              <Dashboard product={p} variant="records" />
              <p className="preview-caption">
                {t(["Operations workspace — illustrative concept", "مساحة العمليات — تصور توضيحي"])}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container product-inquiry">
          <SectionHeading
            eyebrow={["LET’S FIND THE RIGHT FIT", "لنجد الحل المناسب"]}
            title={["Interested in This Solution?", "مهتم بهذا الحل؟"]}
            description={[
              "Contact our team to discuss your requirements, product availability, and a tailored demonstration.",
              "تواصل مع فريقنا لمناقشة متطلباتك وتوفر المنتج وعرض توضيحي يناسب احتياجاتك.",
            ]}
          />
          <Button asChild variant="brand">
            <Link to="/contact">
              {t(["Talk to Our Team", "تحدث إلى فريقنا"])}
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
