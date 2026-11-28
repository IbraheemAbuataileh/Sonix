import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { services, metadata } from "@/lib/sonex-content";
import { useLanguage } from "@/components/sonex/language";
import { CapabilityAccordion, SectionHeading, ProjectCTA, PageVisual } from "@/components/sonex/shared";
import { Button } from "@/components/ui/button";
import { serviceMedia } from "@/lib/sonex-media";
export const Route = createFileRoute("/services/$service")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.service);
    if (!service) throw notFound();
    return { slug: service.slug };
  },
  head: ({ loaderData }) => {
    const service = services.find((item) => item.slug === loaderData?.slug);
    return metadata(
      service?.name[0] ?? "Service unavailable",
      service?.detail[0] ?? "Explore SONEX technology services.",
    );
  },
  component: ServicePage,
});
function ServicePage() {
  const { slug } = Route.useLoaderData();
  const s = services.find((service) => service.slug === slug);
  if (!s) throw notFound();
  const { t } = useLanguage();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/services">{t(["Services", "خدماتنا"])}</Link>
            <span>/</span>
            <span>{t(s.name)}</span>
          </div>
          <div className="service-hero-layout"><div>
          <span className="service-icon mb-6">
            <s.icon size={25} />
          </span>
          <h1>{t(s.name)}</h1>
          <p>{t(s.description)}</p>
          <div className="hero-buttons">
            <Button asChild variant="brand">
              <Link to="/contact">
                {t(["Discuss Your Project", "ناقش مشروعك"])}
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
          </div><PageVisual src={serviceMedia[s.slug] ?? ""} alt={[`${s.name[0]} — illustrative technology visual`, `${s.name[1]} — تصور تقني توضيحي`]} /></div>
        </div>
      </section>
      <section className="section">
        <div className="container editorial-grid">
          <div>
            <SectionHeading
              eyebrow={["BUILT FOR YOUR BUSINESS", "مصممة لأعمالك"]}
              title={["From Your Vision to a Digital Solution.", "من رؤيتك إلى حل رقمي."]}
            />
            <p>{t(s.detail)}</p>
          </div>
          <CapabilityAccordion items={s.capabilities} />
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
