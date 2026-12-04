import { createFileRoute } from "@tanstack/react-router";
import {
  Code2,
  Workflow,
  BrainCircuit,
  Globe2,
  Ship,
  Search,
  PencilRuler,
  RefreshCw,
  Target,
  Eye,
} from "lucide-react";
import { metadata, type Copy } from "@/lib/sonex-content";
import { useLanguage } from "@/components/sonex/language";
import { SectionHeading, ProjectCTA, PageHero } from "@/components/sonex/shared";
import { HeroVideo } from "@/components/sonex/hero-video";
import { media } from "@/lib/sonex-media";
import { Reveal } from "@/components/sonex/reveal";

export const Route = createFileRoute("/about")({
  head: () =>
    metadata(
      "About Us",
      "Grid-Teck is a software development and business solutions company based in Amman, Jordan, building technology with a clear business purpose.",
    ),
  component: About,
});

const services = [
  {
    icon: Code2,
    name: ["Custom Software Development", "تطوير البرمجيات المخصصة"],
    copy: [
      "Designing and developing software applications tailored to specific business requirements and operational needs.",
      "تصميم وتطوير تطبيقات برمجية مصممة وفق متطلبات الأعمال والاحتياجات التشغيلية المحددة.",
    ],
  },
  {
    icon: Workflow,
    name: ["Business Solutions & Automation", "حلول الأعمال والأتمتة"],
    copy: [
      "Building digital systems that help organizations manage workflows, information, resources, and daily operations.",
      "بناء أنظمة رقمية تساعد المؤسسات على إدارة سير العمل والمعلومات والموارد والعمليات اليومية.",
    ],
  },
  {
    icon: BrainCircuit,
    name: [
      "Artificial Intelligence & Intelligent Applications",
      "الذكاء الاصطناعي والتطبيقات الذكية",
    ],
    copy: [
      "Exploring and developing AI-enabled applications and intelligent capabilities that support business processes, information analysis, and decision-making.",
      "استكشاف وتطوير تطبيقات مدعومة بالذكاء الاصطناعي وقدرات ذكية تدعم عمليات الأعمال وتحليل المعلومات واتخاذ القرار.",
    ],
  },
  {
    icon: Globe2,
    name: ["Web Development & Digital Platforms", "تطوير الويب والمنصات الرقمية"],
    copy: [
      "Creating professional websites, web applications, and digital platforms that support business communication and operations.",
      "إنشاء مواقع احترافية وتطبيقات ويب ومنصات رقمية تدعم التواصل والعمليات في الأعمال.",
    ],
  },
  {
    icon: Ship,
    name: ["Industry-Specific Software Solutions", "حلول برمجية متخصصة للقطاعات"],
    copy: [
      "Developing specialized software products designed around the operational requirements of particular industries, including marine and offshore operations.",
      "تطوير منتجات برمجية متخصصة مصممة حول المتطلبات التشغيلية لقطاعات بعينها، ومنها العمليات البحرية والعمليات في عرض البحر.",
    ],
  },
] as const;

const approach = [
  {
    icon: Search,
    name: ["Understand", "الفهم"],
    copy: [
      "We begin by understanding your business, objectives, and operational challenges.",
      "نبدأ بفهم أعمالك وأهدافك وتحدياتك التشغيلية.",
    ],
  },
  {
    icon: PencilRuler,
    name: ["Design", "التصميم"],
    copy: [
      "We define the right technical approach and design a solution around your requirements.",
      "نحدد النهج التقني المناسب ونصمم حلاً حول متطلباتك.",
    ],
  },
  {
    icon: Code2,
    name: ["Develop", "التطوير"],
    copy: [
      "We build, test, and refine software solutions with a focus on functionality and reliability.",
      "نبني الحلول البرمجية ونختبرها ونحسّنها مع التركيز على الأداء الوظيفي والموثوقية.",
    ],
  },
  {
    icon: RefreshCw,
    name: ["Evolve", "التطور"],
    copy: [
      "We support continuous improvement as your business needs and technology evolve.",
      "ندعم التحسين المستمر مع تطور احتياجات أعمالك والتقنية.",
    ],
  },
] as const;

function Paragraphs({ items }: { items: readonly Copy[] }) {
  const { t } = useLanguage();
  return (
    <>
      {items.map((item) => (
        <p className="prose" key={item[0]}>
          {t(item)}
        </p>
      ))}
    </>
  );
}

function About() {
  const { t } = useLanguage();
  return (
    <>
      <PageHero
        eyebrow={["ABOUT US", "من نحن"]}
        title={[
          "Technology with Purpose. Solutions Built Around Your Business.",
          "تكنولوجيا هادفة. حلول مصممة حول أعمالك.",
        ]}
        description={[
          "We bring business knowledge, software engineering, and intelligent technologies together to help organizations build better ways of working.",
          "نجمع بين فهم الأعمال وهندسة البرمجيات والتقنيات الذكية لمساعدة المؤسسات على بناء طرق عمل أفضل.",
        ]}
        art={{
          src: media.aboutHero,
          alt: [
            "Illustrative animated laptop showing a neon technology dashboard",
            "تصور متحرك توضيحي لحاسوب محمول يعرض لوحة تحكم تقنية مضيئة",
          ],
        }}
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">{t(["ABOUT GRID-TECK", "عن جريد-تك"])}</span>
            <h2 className="split-title">
              {t([
                "Turning Business Challenges into Digital Solutions.",
                "نحوّل تحديات الأعمال إلى حلول رقمية.",
              ])}
            </h2>
            <Paragraphs
              items={[
                [
                  "Grid-Teck is a software development and business solutions company based in Amman, Jordan. We specialize in designing, developing, and delivering technology solutions that help businesses improve their operations, manage resources, and adapt to an increasingly digital world.",
                  "جريد-تك شركة لتطوير البرمجيات وحلول الأعمال مقرها عمّان، الأردن. نتخصص في تصميم وتطوير وتقديم حلول تقنية تساعد الشركات على تحسين عملياتها وإدارة مواردها والتكيف مع عالم يزداد رقمنة.",
                ],
                [
                  "Our work combines software engineering, business process understanding, and emerging technologies, including Artificial Intelligence (AI), to create practical solutions aligned with real business needs.",
                  "يجمع عملنا بين هندسة البرمجيات وفهم عمليات الأعمال والتقنيات الناشئة، ومنها الذكاء الاصطناعي، لابتكار حلول عملية تتوافق مع احتياجات الأعمال الفعلية.",
                ],
                [
                  "From customized business systems and web applications to intelligent digital platforms and specialized industry software, we focus on building technology that serves a clear purpose and delivers long-term value.",
                  "من أنظمة الأعمال المخصصة وتطبيقات الويب إلى المنصات الرقمية الذكية والبرمجيات المتخصصة للقطاعات، نركز على بناء تقنية تخدم هدفاً واضحاً وتحقق قيمة طويلة الأمد.",
                ],
              ]}
            />
          </Reveal>
          <Reveal>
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
        </div>
      </section>

      <section className="section section-tint">
        <div className="container split align-start">
          <Reveal>
            <span className="eyebrow">{t(["WHO WE ARE", "من نحن"])}</span>
            <h2 className="split-title">
              {t([
                "Your Business Vision. Our Technology. A Shared Direction.",
                "رؤية أعمالك. تقنيتنا. اتجاه مشترك.",
              ])}
            </h2>
            <p className="prose">
              {t([
                "At Grid-Teck, we believe that effective technology starts with understanding how businesses operate.",
                "في جريد-تك، نؤمن بأن التقنية الفعالة تبدأ بفهم طريقة عمل الأعمال.",
              ])}
            </p>
          </Reveal>
          <Reveal>
            <Paragraphs
              items={[
                [
                  "We are a team focused on software development, digital business solutions, and technology-driven innovation. We work to understand operational challenges and translate them into software applications and systems that support better management, clearer processes, and informed decision-making.",
                  "نحن فريق يركز على تطوير البرمجيات وحلول الأعمال الرقمية والابتكار القائم على التقنية. نعمل على فهم التحديات التشغيلية وتحويلها إلى تطبيقات وأنظمة برمجية تدعم إدارة أفضل وعمليات أوضح وقرارات مبنية على المعرفة.",
                ],
                [
                  "Our expertise spans custom software development, web-based platforms, business applications, and intelligent technology solutions.",
                  "تمتد خبراتنا لتشمل تطوير البرمجيات المخصصة والمنصات القائمة على الويب وتطبيقات الأعمال وحلول التقنية الذكية.",
                ],
                [
                  "We also bring an understanding of specialized operational environments, particularly in the marine and offshore sector, where we develop dedicated digital solutions for complex resource management requirements.",
                  "كما نمتلك فهماً للبيئات التشغيلية المتخصصة، لا سيما في القطاع البحري وقطاع العمليات في عرض البحر، حيث نطوّر حلولاً رقمية مخصصة لمتطلبات إدارة الموارد المعقدة.",
                ],
                [
                  "We approach every project with a commitment to practical engineering, continuous improvement, and technology that creates measurable business value.",
                  "نتعامل مع كل مشروع بالتزام بالهندسة العملية والتحسين المستمر وتقنية تحقق قيمة أعمال قابلة للقياس.",
                ],
              ]}
            />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <Reveal className="container card-grid two">
          <div className="info-card">
            <span className="icon-badge">
              <Target size={22} />
            </span>
            <span className="eyebrow">{t(["OUR MISSION", "رسالتنا"])}</span>
            <h3>
              {t(["Empowering Businesses Through Technology.", "تمكين الأعمال من خلال التقنية."])}
            </h3>
            <p>
              {t([
                "Our mission is to empower businesses through reliable software, intelligent digital solutions, and practical technology innovation.",
                "رسالتنا هي تمكين الأعمال من خلال برمجيات موثوقة وحلول رقمية ذكية وابتكار تقني عملي.",
              ])}
            </p>
            <p>
              {t([
                "We aim to simplify complex business operations, improve access to information, and help organizations manage their resources and processes more effectively.",
                "نسعى إلى تبسيط عمليات الأعمال المعقدة وتحسين الوصول إلى المعلومات ومساعدة المؤسسات على إدارة مواردها وعملياتها بفعالية أكبر.",
              ])}
            </p>
            <p>
              {t([
                "Through continuous development and a deep understanding of business requirements, we turn ideas into solutions that support sustainable growth.",
                "ومن خلال التطوير المستمر والفهم العميق لمتطلبات الأعمال، نحوّل الأفكار إلى حلول تدعم النمو المستدام.",
              ])}
            </p>
          </div>
          <div className="info-card">
            <span className="icon-badge">
              <Eye size={22} />
            </span>
            <span className="eyebrow">{t(["OUR VISION", "رؤيتنا"])}</span>
            <h3>
              {t([
                "A Future Where Technology Moves Business Forward.",
                "مستقبل تدفع فيه التقنية الأعمال إلى الأمام.",
              ])}
            </h3>
            <p>
              {t([
                "Our vision is to become a trusted technology and business solutions partner, recognized for developing intelligent software products and delivering digital solutions that make a meaningful difference.",
                "رؤيتنا أن نصبح شريكاً موثوقاً في التقنية وحلول الأعمال، معروفاً بتطوير منتجات برمجية ذكية وتقديم حلول رقمية تُحدث فرقاً حقيقياً.",
              ])}
            </p>
            <p>
              {t([
                "We aspire to contribute to a future where businesses can operate with greater efficiency, make better decisions, and embrace technological advancements with confidence.",
                "نطمح إلى المساهمة في مستقبل تعمل فيه الأعمال بكفاءة أعلى وتتخذ قرارات أفضل وتتبنى التطورات التقنية بثقة.",
              ])}
            </p>
            <p>
              {t([
                "Through innovation, technical excellence, and long-term partnerships, we aim to expand our impact across industries and markets.",
                "ومن خلال الابتكار والتميز التقني والشراكات طويلة الأمد، نسعى إلى توسيع أثرنا عبر القطاعات والأسواق.",
              ])}
            </p>
          </div>
        </Reveal>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHeading
            center
            eyebrow={["WHAT WE DO", "ماذا نقدم"]}
            title={["Our Expertise", "خبراتنا"]}
          />
          <Reveal className="card-grid three centered-rows">
            {services.map((s) => (
              <div className="info-card" key={s.name[0]}>
                <span className="icon-badge">
                  <s.icon size={22} />
                </span>
                <h3>{t(s.name)}</h3>
                <p>{t(s.copy)}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            center
            eyebrow={["OUR APPROACH", "نهجنا"]}
            title={["From Understanding to Evolution", "من الفهم إلى التطور"]}
          />
          <Reveal>
            <ol className="process-steps four">
              {approach.map((step) => (
                <li key={step.name[0]}>
                  <span className="process-icon">
                    <step.icon size={24} />
                  </span>
                  <h3>{t(step.name)}</h3>
                  <p>{t(step.copy)}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="section section-tint">
        <Reveal className="container commitment">
          <SectionHeading
            center
            eyebrow={["OUR COMMITMENT", "التزامنا"]}
            title={[
              "We are committed to building technology with a clear business purpose.",
              "نلتزم ببناء تقنية ذات هدف واضح للأعمال.",
            ]}
            description={[
              "Every solution we develop reflects our focus on understanding the customer, applying the right technology, and creating software that supports real operational needs.",
              "يعكس كل حل نطوّره تركيزنا على فهم العميل وتطبيق التقنية المناسبة وبناء برمجيات تدعم الاحتياجات التشغيلية الفعلية.",
            ]}
          />
          <p className="commitment-tagline">
            {t(["Grid-Teck. Technology with Purpose.", "جريد-تك. تكنولوجيا هادفة."])}
          </p>
        </Reveal>
      </section>

      <ProjectCTA />
    </>
  );
}
