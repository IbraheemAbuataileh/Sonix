import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { metadata, services } from "@/lib/sonex-content";
import { useLanguage } from "@/components/sonex/language";
import { FeatureList, ProjectCTA, PageHero, Art } from "@/components/sonex/shared";
import { serviceIcons, serviceIconsLight } from "@/lib/sonex-media";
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
      <PageHero
        eyebrow={["OUR SERVICES", "خدماتنا"]}
        title={[
          "Technology Solutions Designed Around Your Business.",
          "حلول تقنية مصممة حول أعمالك.",
        ]}
        description={[
          "Four areas of expertise. One connected approach to building your digital future.",
          "أربعة مجالات خبرة ومنهج متكامل لبناء مستقبلك الرقمي.",
        ]}
        visual={
          <ul className="hero-icon-grid">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$service" params={{ service: s.slug }}>
                  <img
                    src={serviceIconsLight[s.slug]}
                    alt=""
                    width={160}
                    height={150}
                    decoding="async"
                  />
                  <span>{t(s.name)}</span>
                </Link>
              </li>
            ))}
          </ul>
        }
      />
      <section className="section">
        <div className="container detail-rows">
          {services.map((s) => (
            <Reveal className="detail-row" key={s.slug}>
              <div className="detail-copy">
                <span className="icon-badge">
                  <s.icon size={22} />
                </span>
                <h2>{t(s.name)}</h2>
                <p>{t(s.detail)}</p>
                <FeatureList items={s.capabilities} />
                <Link className="text-link" to="/services/$service" params={{ service: s.slug }}>
                  {t(["Explore This Service", "اكتشف هذه الخدمة"])}
                  <ArrowRight size={16} />
                </Link>
              </div>
              <Art
                src={serviceIcons[s.slug] ?? ""}
                alt={[`${s.name[0]} icon`, `أيقونة ${s.name[1]}`]}
                className="service-icon-art"
                label={false}
              />
            </Reveal>
          ))}
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
