import { createFileRoute } from "@tanstack/react-router";
import { metadata } from "@/lib/sonex-content";
import { ProductGrid, ProjectCTA, PageHero, SectionHeading } from "@/components/sonex/shared";
import { media } from "@/lib/sonex-media";

export const Route = createFileRoute("/solutions/")({
  head: () =>
    metadata(
      "Our Products",
      "Explore Grid-Teck business solutions for ERP, workforce, safety, transportation, education, finance, HR and procurement.",
    ),
  component: Solutions,
});

function Solutions() {
  return (
    <>
      <PageHero
        eyebrow={["OUR PRODUCTS", "منتجاتنا"]}
        title={["Grid-Teck Products. Built for your business.", "منتجات جريد-تك. مصممة لأعمالك."]}
        description={[
          "From connected enterprise operations to focused business workflows, discover the right foundation for your organization.",
          "من عمليات المؤسسات المترابطة إلى مسارات الأعمال المتخصصة، اكتشف الأساس المناسب لمؤسستك.",
        ]}
        art={{
          src: media.ecosystem,
          alt: [
            "Illustrative Grid-Teck platform connecting analytics, APIs, data and security",
            "تصور توضيحي لمنصة جريد-تك تربط التحليلات وواجهات البرمجة والبيانات والأمان",
          ],
        }}
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            center
            eyebrow={["THE COMPLETE COLLECTION", "المجموعة الكاملة"]}
            title={["A Solution for Every Moving Part", "حل لكل جانب من أعمالك"]}
            description={[
              "Focused products for every part of your business. Images marked illustrative are concept art, not screenshots.",
              "منتجات متخصصة لكل جانب من أعمالك. الصور المعلّمة بأنها توضيحية ليست لقطات فعلية.",
            ]}
          />
          <ProductGrid />
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
