import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Download, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { metadata, services } from "@/lib/sonex-content";
import { useLanguage } from "@/components/sonex/language";
import { PageVisual } from "@/components/sonex/shared";
import { media } from "@/lib/sonex-media";
export const Route = createFileRoute("/contact")({
  head: () =>
    metadata(
      "Contact Us",
      "Talk to SONEX about your next software, AI, mobile or web project. Prepare your project inquiry and discuss your requirements.",
    ),
  component: Contact,
});
function Contact() {
  const { t } = useLanguage();
  const [prepared, setPrepared] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = `SONEX — Project Inquiry\n\nFull Name: ${String(data.get("name"))}\nEmail: ${String(data.get("email"))}\nCompany: ${String(data.get("company") || "—")}\nService: ${String(data.get("service"))}\n\nProject Description:\n${String(data.get("description"))}\n`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "SONEX-project-inquiry.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setPrepared(true);
  }
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{t(["LET’S CONNECT", "لنتواصل"])}</span>
          <h1>{t(["Let’s Talk About Your Next Project.", "لنتحدث عن مشروعك القادم."])}</h1>
          <p>
            {t([
              "Have a project in mind? Looking for a technology partner? We’d love to hear from you.",
              "لديك مشروع في ذهنك؟ تبحث عن شريك تقني؟ يسعدنا أن نسمع منك.",
            ])}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-layout">
          <form className="contact-form" onSubmit={submit}>
            <div className="form-field">
              <label htmlFor="name">{t(["Full Name", "الاسم الكامل"])} *</label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                placeholder={t(["Your full name", "اسمك الكامل"])}
              />
            </div>
            <div className="form-field">
              <label htmlFor="email">{t(["Email Address", "البريد الإلكتروني"])} *</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
              />
            </div>
            <div className="form-field">
              <label htmlFor="company">
                {t(["Company Name (Optional)", "اسم الشركة (اختياري)"])}
              </label>
              <input
                id="company"
                name="company"
                autoComplete="organization"
                placeholder={t(["Your company", "شركتك"])}
              />
            </div>
            <div className="form-field">
              <label htmlFor="service">{t(["Service Required", "الخدمة المطلوبة"])} *</label>
              <select id="service" name="service" required defaultValue="">
                <option value="" disabled>
                  {t(["Select a service", "اختر خدمة"])}
                </option>
                {services.map((s) => (
                  <option key={s.slug} value={s.name[0]}>
                    {t(s.name)}
                  </option>
                ))}
                <option value="Product demo">{t(["Product Demo", "عرض توضيحي لمنتج"])}</option>
                <option value="Other">{t(["Other / Not sure yet", "أخرى / لم أحدد بعد"])}</option>
              </select>
            </div>
            <div className="form-field full-width">
              <label htmlFor="description">{t(["Project Description", "وصف المشروع"])} *</label>
              <textarea
                name="description"
                id="description"
                required
                placeholder={t([
                  "Tell us about your idea, goals, and what you’d like to build…",
                  "أخبرنا عن فكرتك وأهدافك وما ترغب في بنائه…",
                ])}
              />
            </div>
            <p className="form-note full-width">
              {t([
                "Inquiry delivery is not configured yet. You can download your project brief; no information is sent or stored.",
                "لم يتم إعداد إرسال الاستفسارات بعد. يمكنك تنزيل وصف مشروعك؛ لا تُرسل أو تُحفظ أي معلومات.",
              ])}
            </p>
            <div className="full-width">
              <Button variant="brand" type="submit">
                <Download />
                {t(["Download Project Inquiry", "تنزيل استفسار المشروع"])}
              </Button>
            </div>
            {prepared && (
              <div className="form-success full-width" role="status">
                {t([
                  "Your project inquiry is ready and has been downloaded. It has not been sent to SONEX.",
                  "استفسار مشروعك جاهز وتم تنزيله. لم يتم إرساله إلى سونكس.",
                ])}
              </div>
            )}
          </form>
          <aside className="contact-aside">
            <h2>
              {t(["Good things start with a conversation.", "الأشياء الرائعة تبدأ بمحادثة."])}
            </h2>
            <p>
              {t([
                "Share your ambition. We’ll explore the right technology approach for your business.",
                "شاركنا طموحك لنستكشف النهج التقني المناسب لأعمالك.",
              ])}
            </p>
            <PageVisual src={media.strategy} alt={["Illustrative project planning and collaboration scene", "تصور توضيحي للتخطيط والتعاون في المشاريع"]} />
            {(
              [
                {
                  icon: Mail,
                  name: ["Email", "البريد الإلكتروني"],
                  value: ["Email address to be confirmed", "عنوان البريد قيد التأكيد"],
                },
                {
                  icon: Phone,
                  name: ["Phone", "الهاتف"],
                  value: ["Phone number to be confirmed", "رقم الهاتف قيد التأكيد"],
                },
                {
                  icon: MapPin,
                  name: ["Location", "الموقع"],
                  value: ["Office location to be confirmed", "موقع المكتب قيد التأكيد"],
                },
              ] as const
            ).map((c) => (
              <div className="contact-info" key={c.name[0]}>
                <c.icon size={19} />
                <div>
                  <h3>{t(c.name)}</h3>
                  <p>{t(c.value)}</p>
                </div>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
