import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { services, metadata } from "@/lib/sonex-content";
import { useLanguage } from "@/components/sonex/language";
import {
  CapabilityAccordion,
  SectionHeading,
  ProjectCTA,
  PageHero,
} from "@/components/sonex/shared";
import { Button } from "@/components/ui/button";
import { serviceIconsLight } from "@/lib/sonex-media";
import { Reveal } from "@/components/sonex/reveal";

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
      service?.detail[0] ?? "Explore Grid-Teck technology services.",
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
      <PageHero
        title={s.name}
        description={s.description}
        breadcrumb={
          <>
            <Link to="/services">{t(["Services", "خدماتنا"])}</Link>
            <span>/</span>
            <span>{t(s.name)}</span>
          </>
        }
        art={{
          src: serviceIconsLight[s.slug] ?? "",
          alt: [`${s.name[0]} icon`, `أيقونة ${s.name[1]}`],
          icon: true,
        }}
      >
        <div className="hero-buttons">
          <Button asChild variant="brand" size="lg">
            <Link to="/contact">
              {t(["Discuss Your Project", "ناقش مشروعك"])}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </PageHero>
      <section className="section">
        <div className="container split">
          <Reveal>
            <SectionHeading
              eyebrow={["BUILT FOR YOUR BUSINESS", "مصممة لأعمالك"]}
              title={["From Your Vision to a Digital Solution.", "من رؤيتك إلى حل رقمي."]}
            />
            <p className="prose">{t(s.detail)}</p>
          </Reveal>
          <Reveal>
            <CapabilityAccordion items={s.capabilities} />
          </Reveal>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
