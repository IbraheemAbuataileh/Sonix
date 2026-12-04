import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Network, ListChecks, Target } from "lucide-react";
import { metadata } from "@/lib/sonex-content";
import { canFetch, productQuery, ProductNotFoundError } from "@/lib/cms";
import { useLanguage } from "@/components/sonex/language";
import {
  SectionHeading,
  CapabilityAccordion,
  ProjectCTA,
  PageHero,
} from "@/components/sonex/shared";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Reveal } from "@/components/sonex/reveal";

export const Route = createFileRoute("/solutions/$slug")({
  loader: async ({ params, context }) => {
    if (!canFetch()) return { slug: params.slug, title: null, description: null };
    try {
      const product = await context.queryClient.ensureQueryData(productQuery(params.slug));
      return { slug: product.slug, title: product.name[0], description: product.description[0] };
    } catch (error) {
      if (error instanceof ProductNotFoundError) throw notFound();
      throw error;
    }
  },
  head: ({ loaderData }) =>
    metadata(
      loaderData?.title ?? "Our Products",
      loaderData?.description || "Explore Grid-Teck digital business solutions.",
    ),
  component: ProductPage,
});

const benefits = [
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
] as const;

function ProductPage() {
  const { slug } = Route.useLoaderData();
  const { t } = useLanguage();
  const { data: p } = useQuery({ ...productQuery(slug), enabled: canFetch() });
  const [openImage, setOpenImage] = useState<string | null>(null);

  if (!p) {
    return (
      <section className="page-hero" aria-busy="true">
        <div className="container page-hero-inner">
          <div className="page-hero-copy">
            <span className="skeleton-line short" />
            <span className="skeleton-line tall" />
            <span className="skeleton-line" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={p.category[0] ? p.category : undefined}
        title={p.name}
        description={p.description[0] ? p.description : undefined}
        breadcrumb={
          <>
            <Link to="/solutions">{t(["Products", "منتجاتنا"])}</Link>
            <span>/</span>
            <span>{t(p.name)}</span>
          </>
        }
        art={
          p.image
            ? {
                src: p.image,
                alt: p.imageIllustrative
                  ? [
                      `${p.name[0]} — illustrative product concept`,
                      `${p.name[1]} — تصور توضيحي للمنتج`,
                    ]
                  : p.name,
                illustrative: p.imageIllustrative,
              }
            : undefined
        }
      >
        <div className="hero-buttons">
          <Button asChild variant="brand" size="lg">
            <Link to="/contact">
              {t(["Request a Demo", "اطلب عرضاً توضيحياً"])}
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="corporate" size="lg">
            <Link to="/contact">{t(["Contact Us", "تواصل معنا"])}</Link>
          </Button>
        </div>
      </PageHero>
      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">{t(["PRODUCT OVERVIEW", "نظرة عامة على المنتج"])}</span>
            <h2 className="split-title">{t(p.short[0] ? p.short : p.name)}</h2>
          </Reveal>
          <Reveal>
            {t(p.descriptionHtml) ? (
              // HTML from the CMS editor, reduced to a tag whitelist by sanitize_html() in cms/lib.php.
              <div
                className="prose rich-text"
                dangerouslySetInnerHTML={{ __html: t(p.descriptionHtml) }}
              />
            ) : (
              p.description[0] && <p className="prose">{t(p.description)}</p>
            )}
            <p className="prose">
              {t([
                "Bring related information and activities into a focused digital workspace. Discuss your operational needs with our team to explore how this solution can fit your organization.",
                "اجمع المعلومات والأنشطة المرتبطة في مساحة عمل رقمية مركزة. ناقش احتياجاتك التشغيلية مع فريقنا لاستكشاف ملاءمة هذا الحل لمؤسستك.",
              ])}
            </p>
          </Reveal>
        </div>
      </section>
      {p.gallery.length > 0 && (
        <section className="section section-tint">
          <div className="container">
            <SectionHeading center eyebrow={["GALLERY", "معرض الصور"]} title={p.name} />
            <Reveal className="product-gallery">
              {p.gallery.map((src, i) => (
                <button
                  type="button"
                  key={src}
                  onClick={() => setOpenImage(src)}
                  aria-label={t([`Open photo ${i + 1}`, `عرض الصورة ${i + 1}`])}
                >
                  <img src={src} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </Reveal>
          </div>
          <Dialog open={openImage !== null} onOpenChange={(open) => !open && setOpenImage(null)}>
            <DialogContent className="product-lightbox">
              <DialogTitle className="sr-only">{t(p.name)}</DialogTitle>
              {openImage && <img src={openImage} alt={t(p.name)} />}
            </DialogContent>
          </Dialog>
        </section>
      )}
      {p.features.length > 0 && (
        <section className={p.gallery.length > 0 ? "section" : "section section-tint"}>
          <div className="container split">
            <Reveal>
              <SectionHeading
                eyebrow={["KEY CAPABILITIES", "القدرات الرئيسية"]}
                title={["A Clearer Way to Manage What Matters.", "طريقة أوضح لإدارة ما يهم."]}
              />
            </Reveal>
            <Reveal>
              <CapabilityAccordion items={p.features} />
            </Reveal>
          </div>
        </section>
      )}
      <section className="section">
        <div className="container">
          <SectionHeading
            center
            eyebrow={["BUSINESS BENEFITS", "فوائد الأعمال"]}
            title={["Built to Help You Move Forward", "مصممة لمساعدتك على التقدم"]}
          />
          <Reveal className="card-grid three">
            {benefits.map((b) => (
              <div className="info-card" key={b.title[0]}>
                <span className="icon-badge">
                  <b.icon size={22} />
                </span>
                <h3>{t(b.title)}</h3>
                <p>{t(b.copy)}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
