import { Link } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services, type Copy } from "@/lib/sonex-content";
import { serviceIcons } from "@/lib/sonex-media";
import { canFetch, productIcon, statIcon, useProducts, useSiteSettings } from "@/lib/cms";
import { useLanguage } from "./language";
import { Reveal } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: {
  eyebrow: Copy;
  title: Copy;
  description?: Copy;
  center?: boolean;
}) {
  const { t } = useLanguage();
  return (
    <div className={center ? "section-heading is-center" : "section-heading"}>
      <span className="eyebrow">{t(eyebrow)}</span>
      <h2>{t(title)}</h2>
      {description && <p>{t(description)}</p>}
    </div>
  );
}

/** Concept artwork with a visible "illustrative" label, as required for all non-product imagery. */
export function Art({
  src,
  alt,
  className = "",
  eager = false,
  label = true,
}: {
  src: string;
  alt: Copy;
  className?: string;
  eager?: boolean;
  label?: boolean;
}) {
  const { t } = useLanguage();
  return (
    <figure className={`art ${className}`}>
      <img
        src={src}
        alt={t(alt)}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
      {label && <figcaption>{t(["Illustrative visual", "تصور توضيحي"])}</figcaption>}
    </figure>
  );
}

/** Dark page header shared by the inner pages. */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  art,
  visual,
  children,
}: {
  eyebrow?: Copy | undefined;
  title: Copy;
  description?: Copy | undefined;
  breadcrumb?: ReactNode;
  art?: { src: string; alt: Copy; illustrative?: boolean; icon?: boolean } | undefined;
  /** Custom hero visual, used instead of `art`. */
  visual?: ReactNode;
  children?: ReactNode;
}) {
  const { t } = useLanguage();
  return (
    <section className={art || visual ? "page-hero has-art" : "page-hero"}>
      <div className="container page-hero-inner">
        <div className="page-hero-copy">
          {breadcrumb && <div className="breadcrumb">{breadcrumb}</div>}
          {eyebrow && <span className="eyebrow">{t(eyebrow)}</span>}
          <h1>{t(title)}</h1>
          {description && <p>{t(description)}</p>}
          {children}
        </div>
        {visual}
        {!visual && art && (
          <Art
            src={art.src}
            alt={art.alt}
            className={
              art.icon
                ? "page-hero-art is-icon"
                : art.illustrative === false
                  ? "page-hero-art is-photo"
                  : "page-hero-art"
            }
            label={!art.icon && art.illustrative !== false}
            eager
          />
        )}
      </div>
    </section>
  );
}

/**
 * Company figures, managed in the CMS (Site content → Home page stats).
 * Shows a same-sized placeholder while loading so the page does not jump; hides when empty.
 */
export function StatsBar() {
  const { t } = useLanguage();
  const { data, isError } = useSiteSettings();
  if (isError || (data && !data.stats.length)) return null;
  const items = data?.stats;
  const cols = Math.min(items?.length ?? 4, 4);
  return (
    <div className="container stats-wrap">
      <dl
        className="stats-bar"
        style={{ "--stat-cols": cols } as CSSProperties}
        aria-busy={!items && canFetch()}
      >
        {items
          ? items.map((s, i) => {
              const Icon = statIcon(s.icon);
              return (
                <div className="stat" key={i}>
                  <Icon size={30} aria-hidden="true" />
                  <div>
                    <dd>{s.value}</dd>
                    <dt>{t(s.label)}</dt>
                  </div>
                </div>
              );
            })
          : Array.from({ length: 4 }, (_, i) => (
              <div className="stat is-loading" key={i} aria-hidden="true">
                <span className="skeleton-line tall" />
              </div>
            ))}
      </dl>
    </div>
  );
}

export function ProjectCTA() {
  const { t } = useLanguage();
  return (
    <section className="cta-section">
      <Reveal className="container">
        <div className="cta-banner">
          <div>
            <h2>{t(["Have a Project in Mind?", "لديك مشروع في ذهنك؟"])}</h2>
            <p>
              {t([
                "Let’s turn your idea into a reliable digital solution.",
                "لنحوّل فكرتك إلى حل رقمي موثوق.",
              ])}
            </p>
          </div>
          <Button asChild variant="brand" size="lg" className="cta-button">
            <Link to="/contact">
              {t(["Get in Touch", "تواصل معنا"])}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}

export function ServiceGrid() {
  const { t } = useLanguage();
  return (
    <div className="card-grid four">
      {services.map((s) => (
        <Reveal key={s.slug}>
          <Link className="solution-card" to="/services/$service" params={{ service: s.slug }}>
            <div className="solution-card-art">
              <img
                src={serviceIcons[s.slug]}
                alt=""
                width={160}
                height={150}
                loading="lazy"
                decoding="async"
              />
            </div>
            <h3>{t(s.name)}</h3>
            <p>{t(s.description)}</p>
            <span className="text-link">
              {t(["Learn More", "اعرف المزيد"])}
              <ArrowRight size={16} />
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function ProductGrid() {
  const { t } = useLanguage();
  const { data: products, isError, refetch } = useProducts();

  if (isError) {
    return (
      <div className="product-grid-status" role="status">
        <p>{t(["Products could not be loaded.", "تعذر تحميل المنتجات."])}</p>
        <Button variant="corporate" onClick={() => refetch()}>
          {t(["Try again", "حاول مرة أخرى"])}
        </Button>
      </div>
    );
  }

  if (!products) {
    return (
      <div className="card-grid four" aria-busy="true">
        {Array.from({ length: 4 }, (_, i) => (
          <div className="product-card is-loading" key={i} aria-hidden="true">
            <div className="product-card-art" />
            <span className="skeleton-line short" />
            <span className="skeleton-line" />
            <span className="skeleton-line" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="card-grid four">
      {products.map((p) => {
        const Icon = productIcon(p.icon);
        return (
          <Reveal key={p.slug}>
            <Link className="product-card" to="/solutions/$slug" params={{ slug: p.slug }}>
              <div
                className={p.imageIllustrative ? "product-card-art" : "product-card-art is-photo"}
              >
                {p.image && <img src={p.image} alt="" loading="lazy" decoding="async" />}
                <span className="product-card-icon">
                  <Icon size={20} />
                </span>
              </div>
              {p.category[0] && <span className="product-category">{t(p.category)}</span>}
              <h3>{t(p.name)}</h3>
              {p.short[0] && <p>{t(p.short)}</p>}
              <span className="text-link">
                {t(["Explore Product", "اكتشف المنتج"])}
                <ArrowRight size={16} />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}

export function FeatureList({ items }: { items: readonly Copy[] }) {
  const { t } = useLanguage();
  return (
    <ul className="feature-list">
      {items.map((item) => (
        <li key={item[0]}>
          <Check size={16} />
          {t(item)}
        </li>
      ))}
    </ul>
  );
}

export function CapabilityAccordion({ items }: { items: readonly Copy[] }) {
  const { t } = useLanguage();
  return (
    <div className="capability-accordion">
      {items.map((item, i) => (
        <details key={item[0]} open={i === 0}>
          <summary>
            <span className="capability-number">0{i + 1}</span>
            <h3>{t(item)}</h3>
            <Plus size={20} />
          </summary>
          <p>
            {t([
              `Discuss your ${item[0].toLowerCase()} requirements with Grid-Teck to explore the right approach for your organization.`,
              `ناقش متطلبات ${item[1]} مع جريد-تك لاستكشاف النهج المناسب لمؤسستك.`,
            ])}
          </p>
        </details>
      ))}
    </div>
  );
}
