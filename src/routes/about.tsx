import { createFileRoute } from "@tanstack/react-router";
import { metadata } from "@/lib/sonex-content";
import { useLanguage } from "@/components/sonex/language";
import { SectionHeading, ProjectCTA, PageVisual } from "@/components/sonex/shared";
import { media } from "@/lib/sonex-media";
import { Reveal } from "@/components/sonex/reveal";
export const Route = createFileRoute("/about")({
  head: () =>
    metadata(
      "About Us",
      "Meet SONEX, a technology solutions company dedicated to innovative software products and digital experiences.",
    ),
  component: About,
});
function About() {
  const { t } = useLanguage();
  const values = [
    ["Innovation", "الابتكار"],
    ["Quality", "الجودة"],
    ["Integrity", "النزاهة"],
    ["Collaboration", "التعاون"],
    ["Continuous Improvement", "التحسين المستمر"],
  ] as const;
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t(["ABOUT SONEX", "عن سونكس"])}</span>
          <h1>
            {t([
              "SONEX. Technology with purpose.",
              "سونكس. تكنولوجيا هادفة.",
            ])}
          </h1>
          <p>
            {t([
              "We connect ideas, people, and technology to shape the next chapter of your business.",
              "نربط الأفكار والأفراد والتكنولوجيا لنرسم الفصل القادم من أعمالك.",
            ])}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container editorial-grid">
          <div>
            <span className="eyebrow">{t(["WHO WE ARE", "من نحن"])}</span>
            <h2>
              {t([
                "Your vision. Our expertise. One shared ambition.",
                "رؤيتك. خبراتنا. طموح واحد مشترك.",
              ])}
            </h2>
            <p>
              {t([
                "SONEX is a technology solutions company focused on designing, developing, and delivering innovative software products and digital experiences.",
                "سونكس شركة حلول تقنية تركز على تصميم وتطوير وتقديم منتجات برمجية مبتكرة وتجارب رقمية متميزة.",
              ])}
            </p>
            <p>
              {t([
                "From custom software and intelligent applications to mobile experiences and web platforms, we approach every project through the lens of your business.",
                "من البرمجيات المخصصة والتطبيقات الذكية إلى تجارب الجوال ومنصات الويب، ننظر إلى كل مشروع من منظور أعمالك.",
              ])}
            </p>
          </div>
          <PageVisual src={media.software} alt={["Illustrative technology team collaborating in a modern office", "تصور توضيحي لفريق تقني يتعاون في مكتب عصري"]} />
        </div>
      </section>
      <section className="section process-section">
        <Reveal className="container mission-grid">
          <div>
            <span className="eyebrow">{t(["OUR MISSION", "رسالتنا"])}</span>
            <h3>{t(["Empowering what comes next.", "تمكين ما هو قادم."])}</h3>
            <p>
              {t([
                "To empower businesses through innovative, reliable, and intelligent technology solutions.",
                "تمكين الأعمال من خلال حلول تقنية مبتكرة وموثوقة وذكية.",
              ])}
            </p>
          </div>
          <div>
            <span className="eyebrow">{t(["OUR VISION", "رؤيتنا"])}</span>
            <h3>{t(["A trusted partner in innovation.", "شريك موثوق في الابتكار."])}</h3>
            <p>
              {t([
                "To become a trusted technology partner recognized for delivering impactful digital solutions and driving innovation.",
                "أن نصبح شريكاً تقنياً موثوقاً يُعرف بتقديم حلول رقمية مؤثرة ودفع عجلة الابتكار.",
              ])}
            </p>
          </div>
        </Reveal>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow={["OUR VALUES", "قيمنا"]}
            title={["The Principles Behind Every Solution.", "المبادئ وراء كل حل."]}
          />
          <div className="values-grid">
            {values.map((v, i) => (
              <div className="value-item" key={v[0]}>
                <span>0{i + 1}</span>
                <h3>{t(v)}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
