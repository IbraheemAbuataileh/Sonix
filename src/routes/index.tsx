import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Target,
  Cpu,
  Expand,
  PencilRuler,
  Workflow,
  Search,
  Code2,
  RefreshCw,
  Ship,
  Truck,
  GraduationCap,
  Building2,
  Landmark,
  UsersRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/sonex/language";
import { SectionHeading, ServiceGrid, ProjectCTA, StatsBar } from "@/components/sonex/shared";
import { metadata } from "@/lib/sonex-content";
import { media } from "@/lib/sonex-media";
import { Reveal } from "@/components/sonex/reveal";
import { HeroVideo } from "@/components/sonex/hero-video";

export const Route = createFileRoute("/")({
  head: () =>
    metadata(
      "Engineering Digital Solutions for Businesses",
      "Technology with purpose. Grid-Teck brings business knowledge, software engineering, and intelligent technologies together to help organizations build better ways of working.",
    ),
  component: Home,
});

const reasons = [
  {
    icon: Target,
    name: ["Business-Driven Development", "تطوير قائم على الأعمال"],
    description: ["Your goals guide every decision we make.", "أهدافك توجه كل قرار نتخذه."],
  },
  {
    icon: Cpu,
    name: ["Modern Technology", "تقنيات عصرية"],
    description: [
      "Forward-thinking tools. Thoughtfully applied.",
      "أدوات مستقبلية تُستخدم بعناية.",
    ],
  },
  {
    icon: Expand,
    name: ["Scalable Solutions", "حلول قابلة للتوسع"],
    description: ["Built around today. Ready for tomorrow.", "مصممة لليوم ومستعدة للغد."],
  },
  {
    icon: PencilRuler,
    name: ["User-Centered Design", "تصميم يتمحور حول المستخدم"],
    description: [
      "Intuitive experiences with people at the center.",
      "تجارب سهلة تضع الإنسان في المركز.",
    ],
  },
  {
    icon: Workflow,
    name: ["End-to-End Development", "تطوير متكامل"],
    description: [
      "One partner, from the first idea to what’s next.",
      "شريك واحد من الفكرة الأولى إلى الخطوة التالية.",
    ],
  },
] as const;

const process = [
  {
    icon: Search,
    name: ["Understand", "الفهم"],
    description: [
      "We begin by understanding your business, objectives, and operational challenges.",
      "نبدأ بفهم أعمالك وأهدافك وتحدياتك التشغيلية.",
    ],
  },
  {
    icon: PencilRuler,
    name: ["Design", "التصميم"],
    description: [
      "We define the right technical approach and design a solution around your requirements.",
      "نحدد النهج التقني المناسب ونصمم حلاً حول متطلباتك.",
    ],
  },
  {
    icon: Code2,
    name: ["Develop", "التطوير"],
    description: [
      "We build, test, and refine software solutions with a focus on functionality and reliability.",
      "نبني الحلول البرمجية ونختبرها ونحسّنها مع التركيز على الأداء الوظيفي والموثوقية.",
    ],
  },
  {
    icon: RefreshCw,
    name: ["Evolve", "التطور"],
    description: [
      "We support continuous improvement as your business needs and technology evolve.",
      "ندعم التحسين المستمر مع تطور احتياجات أعمالك والتقنية.",
    ],
  },
] as const;

const industries = [
  { icon: Ship, name: ["Marine & Offshore", "القطاع البحري وعرض البحر"] },
  { icon: Truck, name: ["Transportation & Logistics", "النقل والخدمات اللوجستية"] },
  { icon: GraduationCap, name: ["Education & Training", "التعليم والتدريب"] },
  { icon: Building2, name: ["Enterprise & Corporate", "المؤسسات والشركات"] },
  { icon: Landmark, name: ["Finance & Administration", "المالية والإدارة"] },
  { icon: UsersRound, name: ["Human Resources", "الموارد البشرية"] },
] as const;

function Home() {
  const { t } = useLanguage();
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">
              {t(["GRID-TECK — TECHNOLOGY SOLUTIONS", "جريد-تك — حلول تقنية"])}
            </span>
            <h1>
              {t(["Engineering Digital Solutions", "نهندس حلولاً رقمية"])}{" "}
              <span>{t(["for Businesses", "للأعمال"])}</span>
            </h1>
            <p>
              {t([
                "We bring business knowledge, software engineering, and intelligent technologies together to help organizations build better ways of working.",
                "نجمع بين فهم الأعمال وهندسة البرمجيات والتقنيات الذكية لمساعدة المؤسسات على بناء طرق عمل أفضل.",
              ])}
            </p>
            <div className="hero-buttons">
              <Button asChild variant="brand" size="lg">
                <Link to="/solutions">
                  {t(["Explore Solutions", "اكتشف الحلول"])}
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="corporate" size="lg">
                <Link to="/contact">{t(["Contact Us", "تواصل معنا"])}</Link>
              </Button>
            </div>
          </div>
          <HeroVideo
            src={media.heroVideo}
            poster={media.heroVideoPoster}
            label={[
              "Illustrative animation of an AI chip surrounded by code, analytics, cloud and data panels",
              "رسم متحرك توضيحي لشريحة ذكاء اصطناعي تحيط بها لوحات البرمجة والتحليلات والسحابة والبيانات",
            ]}
            className="hero-art"
          />
        </div>
      </section>
      <StatsBar />

      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading
              center
              eyebrow={["OUR SOLUTIONS", "حلولنا"]}
              title={["End-to-End Digital Solutions", "حلول رقمية متكاملة"]}
              description={[
                "From custom software to smart integration, we turn ideas into reliable, scalable solutions.",
                "من البرمجيات المخصصة إلى التكامل الذكي، نحوّل الأفكار إلى حلول موثوقة وقابلة للتوسع.",
              ]}
            />
          </Reveal>
          <ServiceGrid />
          <div className="section-action">
            <Link to="/services" className="text-link">
              {t(["Explore all services", "اكتشف جميع الخدمات"])}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container why-layout">
          <Reveal className="why-intro">
            <SectionHeading
              eyebrow={["WHY GRID-TECK", "لماذا جريد-تك"]}
              title={[
                "Technology Is Our Tool. Business Impact Is Our Goal.",
                "التكنولوجيا أداتنا. وأثر الأعمال هدفنا.",
              ]}
              description={[
                "We believe the best technology starts with understanding your business. Strategy, design, and development — with your goals at the center.",
                "نؤمن بأن أفضل تكنولوجيا تبدأ بفهم أعمالك. استراتيجية وتصميم وتطوير، وأهدافك في المركز.",
              ]}
            />
            <HeroVideo
              src={media.whyVideo}
              label={[
                "Illustrative animation of a Grid-Teck platform connecting analytics, apps, cloud and security",
                "رسم متحرك توضيحي لمنصة جريد-تك تربط التحليلات والتطبيقات والسحابة والأمان",
              ]}
              width={1920}
              height={1080}
              className="why-art"
            />
          </Reveal>
          <Reveal className="why-list">
            {reasons.map((r, i) => (
              <div className="why-item" key={r.name[0]}>
                <span className="icon-badge">
                  <r.icon size={22} />
                </span>
                <div>
                  <small>0{i + 1}</small>
                  <h3>{t(r.name)}</h3>
                  <p>{t(r.description)}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="industries-section">
        <Reveal className="container">
          <div className="industries-band">
            <div className="industries-copy">
              <span className="eyebrow">{t(["INDUSTRIES", "القطاعات"])}</span>
              <h2>{t(["Solutions for Real-World Needs", "حلول لاحتياجات واقعية"])}</h2>
              <p>
                {t([
                  "Practical, high-impact solutions tailored to your industry.",
                  "حلول عملية عالية الأثر مصممة لقطاعك.",
                ])}
              </p>
              <Button asChild variant="corporate">
                <Link to="/contact">
                  {t(["Discuss Your Industry", "ناقش احتياجات قطاعك"])}
                  <ArrowRight />
                </Link>
              </Button>
            </div>
            <ul className="industry-tiles">
              {industries.map((item) => (
                <li key={item.name[0]}>
                  <item.icon size={30} strokeWidth={1.5} />
                  <span>{t(item.name)}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeading
              center
              eyebrow={["HOW WE WORK", "كيف نعمل"]}
              title={["A Clear Path from Idea to Impact", "مسار واضح من الفكرة إلى الأثر"]}
            />
          </Reveal>
          <Reveal>
            <ol className="process-steps four">
              {process.map((p) => (
                <li key={p.name[0]}>
                  <span className="process-icon">
                    <p.icon size={24} />
                  </span>
                  <h3>{t(p.name)}</h3>
                  <p>{t(p.description)}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <ProjectCTA />
    </>
  );
}
