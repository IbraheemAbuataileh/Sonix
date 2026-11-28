import { Link, useLocation } from "@tanstack/react-router";
import { useState, useEffect, type ReactNode } from "react";
import { ArrowUpRight, Menu, X, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nav, services, products } from "@/lib/sonex-content";
import { LanguageProvider, useLanguage } from "./language";
export function Logo() {
  return (
    <Link to="/" className="brand" aria-label="SONEX home">
      <span className="brand-symbol">
        <span />
        <span />
        <span />
      </span>
      <span className="brand-word">
        SONEX<span className="brand-subtitle">TECHNOLOGY SOLUTIONS</span>
      </span>
    </Link>
  );
}
function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update(); window.addEventListener("scroll", update, { passive: true });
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
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "active" }}
            >
              {t(item.label)}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label="Language">
            <Globe2 size={14} />
            <Button
              variant="ghost"
              size="sm"
              aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}
            >
              EN
            </Button>
            <span>/</span>
            <Button
              variant="ghost"
              size="sm"
              aria-pressed={language === "ar"}
              onClick={() => setLanguage("ar")}
            >
              AR
            </Button>
          </div>
          <Button asChild variant="brand" className="header-project">
            <Link to="/contact">
              {t(["Start a Project", "ابدأ مشروعك"])}
              <ArrowUpRight />
            </Link>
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
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>
            {t(["Engineering the Future of Digital Innovation.", "نهندس مستقبل الابتكار الرقمي."])}
          </p>
          <div className="footer-social">
            <span>{t(["Social channels coming soon", "قنوات التواصل قريباً"])}</span>
          </div>
        </div>
        <div>
          <h4>{t(["Company", "الشركة"])}</h4>
          {nav.map((n) => (
            <Link key={n.to} to={n.to}>
              {t(n.label)}
            </Link>
          ))}
        </div>
        <div>
          <h4>{t(["Our Products", "منتجاتنا"])}</h4>
          {products.map((s) => (
            <Link key={s.slug} to="/solutions/$slug" params={{ slug: s.slug }}>
              {t(s.name)}
            </Link>
          ))}
        </div>
        <div className="footer-contact">
          <h4>{t(["Let’s build something great.", "لنصنع شيئاً استثنائياً."])}</h4>
          <p>{t(["Your next chapter starts with a conversation.", "فصلك القادم يبدأ بمحادثة."])}</p>
          <Link to="/contact" className="text-link">
            {t(["Get in touch", "تواصل معنا"])}
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
      <div className="container footer-services"><strong>{t(["OUR EXPERTISE", "خبراتنا"])}</strong>{services.map(s => <Link key={s.slug} to="/services/$service" params={{ service: s.slug }}>{t(s.name)}</Link>)}</div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} SONEX. {t(["All rights reserved.", "جميع الحقوق محفوظة."])}
        </span>
        <span>{t(["Technology. With purpose.", "تكنولوجيا هادفة."])}</span>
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
