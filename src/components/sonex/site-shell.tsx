import { Link, useLocation } from "@tanstack/react-router";
import { useState, useEffect, type ReactNode } from "react";
import { ArrowRight, ChevronDown, Menu, X, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nav, services } from "@/lib/sonex-content";
import { productIcon, useProducts } from "@/lib/cms";
import { LanguageProvider, useLanguage } from "./language";

export function Logo() {
  return (
    <Link to="/" className="brand" aria-label="Grid-Teck home">
      <img
        className="brand-logo"
        src="/logos/grid-teck-dark.png"
        alt="Grid-Teck"
        width={1359}
        height={372}
      />
    </Link>
  );
}

function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="language-switch" role="group" aria-label="Language">
      <Globe2 size={16} aria-hidden="true" />
      <button type="button" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>
        EN
      </button>
      <span aria-hidden="true">/</span>
      <button type="button" aria-pressed={language === "ar"} onClick={() => setLanguage("ar")}>
        AR
      </button>
    </div>
  );
}

function NavMenu({ kind }: { kind: "services" | "products" }) {
  const { t } = useLanguage();
  const { data: products } = useProducts();
  return (
    <div className="nav-menu">
      {kind === "services"
        ? services.map((s) => (
            <Link key={s.slug} to="/services/$service" params={{ service: s.slug }}>
              <s.icon size={18} />
              {t(s.name)}
            </Link>
          ))
        : (products ?? []).map((p) => {
            const Icon = productIcon(p.icon);
            return (
              <Link key={p.slug} to="/solutions/$slug" params={{ slug: p.slug }}>
                <Icon size={18} />
                {t(p.name)}
              </Link>
            );
          })}
    </div>
  );
}

function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <div className="container header-inner">
        <Logo />
        <nav
          className={open ? "main-nav is-open" : "main-nav"}
          aria-label={t(["Main navigation", "التنقل الرئيسي"])}
        >
          {nav.map((item) => (
            <div key={item.to} className={"menu" in item ? "nav-item has-menu" : "nav-item"}>
              <Link
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "active" }}
              >
                {t(item.label)}
                {"menu" in item && <ChevronDown size={14} aria-hidden="true" />}
              </Link>
              {"menu" in item && <NavMenu kind={item.menu} />}
            </div>
          ))}
        </nav>
        <div className="header-actions">
          <LanguageToggle />
          <Button asChild variant="brand" className="header-cta">
            <Link to="/contact">{t(["Get in Touch", "تواصل معنا"])}</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? t(["Close menu", "إغلاق القائمة"]) : t(["Open menu", "فتح القائمة"])}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const { t } = useLanguage();
  const { data: products } = useProducts();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>
            {t(["Engineering digital solutions for businesses.", "نهندس حلولاً رقمية للأعمال."])}
          </p>
        </div>
        <div className="footer-column">
          <h4>{t(["Services", "خدماتنا"])}</h4>
          {services.map((s) => (
            <Link key={s.slug} to="/services/$service" params={{ service: s.slug }}>
              {t(s.name)}
            </Link>
          ))}
        </div>
        <div className="footer-column">
          <h4>{t(["Products", "منتجاتنا"])}</h4>
          {(products ?? []).slice(0, 4).map((p) => (
            <Link key={p.slug} to="/solutions/$slug" params={{ slug: p.slug }}>
              {t(p.name)}
            </Link>
          ))}
          <Link to="/solutions" className="footer-more">
            {t(["All products", "جميع المنتجات"])}
          </Link>
        </div>
        <div className="footer-column">
          <h4>{t(["Company", "الشركة"])}</h4>
          <Link to="/about">{t(["About Us", "من نحن"])}</Link>
          <Link to="/contact">{t(["Contact Us", "تواصل معنا"])}</Link>
        </div>
        <div className="footer-cta">
          <h4>{t(["Let’s build something great", "لنصنع شيئاً استثنائياً"])}</h4>
          <p>{t(["Your next chapter starts with a conversation.", "فصلك القادم يبدأ بمحادثة."])}</p>
          <Link to="/contact" className="footer-cta-link">
            {t(["Start a project", "ابدأ مشروعك"])}
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Grid-Teck.{" "}
          {t(["All rights reserved.", "جميع الحقوق محفوظة."])}
        </span>
        <LanguageToggle />
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </LanguageProvider>
  );
}
