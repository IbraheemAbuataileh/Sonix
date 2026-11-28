import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { metadata, services } from "@/lib/sonex-content";
import { useLanguage } from "@/components/sonex/language";
import { FeatureList, ProjectCTA, PageVisual } from "@/components/sonex/shared";
import { serviceMedia } from "@/lib/sonex-media";
import { Reveal } from "@/components/sonex/reveal";
export const Route = createFileRoute("/services/")({
  head: () =>
    metadata(
      "Technology Services",
      "Custom software, artificial intelligence, mobile applications and web platforms designed around your business.",
    ),
  component: Services,
});
function Services() {
  const { t } = useLanguage();
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t(["OUR EXPERTISE", "خبراتنا"])}</span>
          <h1>
            {t([
              "Technology Solutions Designed Around Your Business.",
              "حلول تقنية مصممة حول أعمالك.",
            ])}
          </h1>
          <p>
            {t([
              "Four areas of expertise. One connected approach to building your digital future.",
              "أربعة مجالات خبرة ومنهج متكامل لبناء مستقبلك الرقمي.",
            ])}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {services.map((s) => (
            <Reveal className="service-detail-row" key={s.slug}>
              <div className="service-detail-copy">
                <span className="service-icon">
                  <s.icon size={24} />
                </span>
                <h2>{t(s.name)}</h2>
                <p>{t(s.detail)}</p>
                <FeatureList items={s.capabilities} />
                <Link className="text-link" to="/services/$service" params={{ service: s.slug }}>
                  {t(["Explore This Service", "اكتشف هذه الخدمة"])}
                  <ArrowUpRight size={16} />
                </Link>
              </div>
              <div className="service-detail-visual"><PageVisual src={serviceMedia[s.slug] ?? ""} alt={[`${s.name[0]} — illustrative technology visual`, `${s.name[1]} — تصور تقني توضيحي`]} /></div>
            </Reveal>
          ))}
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
