import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Send, Mail, Phone, MapPin, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { metadata, services, type Copy } from "@/lib/sonex-content";
import { ContactError, canFetch, sendContactMessage, useSiteSettings } from "@/lib/cms";
import { useLanguage } from "@/components/sonex/language";
import { PageHero } from "@/components/sonex/shared";

export const Route = createFileRoute("/contact")({
  head: () =>
    metadata(
      "Contact Us",
      "Talk to Grid-Teck about your next software, AI, mobile or web project. Send your project inquiry and discuss your requirements.",
    ),
  component: Contact,
});

type Status =
  | { state: "idle" | "sending" | "sent" }
  | { state: "error"; kind: ContactError["kind"]; fields: string[] };

const errorText: Record<ContactError["kind"], Copy> = {
  invalid: [
    "Please check the highlighted fields and try again.",
    "يرجى مراجعة الحقول المحددة والمحاولة مجدداً.",
  ],
  "rate-limited": [
    "You have sent several messages in a short time. Please try again later.",
    "لقد أرسلت عدة رسائل خلال وقت قصير. يرجى المحاولة لاحقاً.",
  ],
  failed: [
    "Your message could not be sent. Please check your connection and try again.",
    "تعذر إرسال رسالتك. يرجى التحقق من الاتصال والمحاولة مجدداً.",
  ],
};

function Contact() {
  const { t, language } = useLanguage();
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const invalid = (field: string) =>
    status.state === "error" && status.fields.includes(field) ? true : undefined;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    setStatus({ state: "sending" });
    try {
      await sendContactMessage({
        name: field("name"),
        email: field("email"),
        company: field("company"),
        service: field("service"),
        message: field("description"),
        language,
        website: field("website"),
      });
      form.reset();
      setStatus({ state: "sent" });
    } catch (err) {
      const error = err instanceof ContactError ? err : new ContactError("failed");
      setStatus({ state: "error", kind: error.kind, fields: error.fields });
    }
  }

  return (
    <>
      <PageHero
        eyebrow={["LET’S CONNECT", "لنتواصل"]}
        title={["Let’s Talk About Your Next Project.", "لنتحدث عن مشروعك القادم."]}
        description={[
          "Have a project in mind? Looking for a technology partner? We’d love to hear from you.",
          "لديك مشروع في ذهنك؟ تبحث عن شريك تقني؟ يسعدنا أن نسمع منك.",
        ]}
      />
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
                maxLength={120}
                aria-invalid={invalid("name")}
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
                maxLength={200}
                aria-invalid={invalid("email")}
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
                maxLength={160}
                aria-invalid={invalid("company")}
                placeholder={t(["Your company", "شركتك"])}
              />
            </div>
            <div className="form-field">
              <label htmlFor="service">{t(["Service Required", "الخدمة المطلوبة"])} *</label>
              <select
                id="service"
                name="service"
                required
                defaultValue=""
                aria-invalid={invalid("service")}
              >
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
                maxLength={5000}
                aria-invalid={invalid("message")}
                placeholder={t([
                  "Tell us about your idea, goals, and what you’d like to build…",
                  "أخبرنا عن فكرتك وأهدافك وما ترغب في بنائه…",
                ])}
              />
            </div>
            {/* Honeypot: hidden from people and assistive tech; bots that fill it are ignored. */}
            <div className="form-trap" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="full-width">
              <Button variant="brand" size="lg" type="submit" disabled={status.state === "sending"}>
                <Send />
                {status.state === "sending"
                  ? t(["Sending…", "جارٍ الإرسال…"])
                  : t(["Send Message", "إرسال الرسالة"])}
              </Button>
            </div>
            <div className="full-width" role="status" aria-live="polite">
              {status.state === "sent" && (
                <div className="form-success">
                  {t([
                    "Thank you. Your message has been sent and our team will get back to you soon.",
                    "شكراً لك. تم إرسال رسالتك وسيتواصل معك فريقنا قريباً.",
                  ])}
                </div>
              )}
              {status.state === "error" && (
                <div className="form-error">{t(errorText[status.kind])}</div>
              )}
            </div>
          </form>
          <ContactDetails />
        </div>
      </section>
    </>
  );
}

/** Heading, intro and contact lines, managed in the CMS (Site content → Contact page). */
function ContactDetails() {
  const { t } = useLanguage();
  const { data, isError } = useSiteSettings();
  const contact = data?.contact;
  const lines: { icon: LucideIcon; name: Copy; value: Copy; href?: string }[] = [];
  if (contact?.email)
    lines.push({
      icon: Mail,
      name: ["Email", "البريد الإلكتروني"],
      value: [contact.email, contact.email],
      href: `mailto:${contact.email}`,
    });
  if (contact?.phone)
    lines.push({
      icon: Phone,
      name: ["Phone", "الهاتف"],
      value: [contact.phone, contact.phone],
      href: `tel:${contact.phone.replace(/[^\d+]/g, "")}`,
    });
  if (contact?.location)
    lines.push({ icon: MapPin, name: ["Location", "الموقع"], value: contact.location });

  if (!contact) {
    return (
      <aside className="contact-aside" aria-busy={!isError && canFetch()}>
        {!isError && (
          <>
            <span className="skeleton-line tall" />
            <span className="skeleton-line" />
            <span className="skeleton-line short" />
          </>
        )}
      </aside>
    );
  }
  return (
    <aside className="contact-aside">
      {contact.heading && <h2>{t(contact.heading)}</h2>}
      {contact.intro && <p>{t(contact.intro)}</p>}
      {lines.map((c) => (
        <div className="contact-info" key={c.name[0]}>
          <c.icon size={19} />
          <div>
            <h3>{t(c.name)}</h3>
            <p>
              {c.href ? (
                <a href={c.href} dir="ltr">
                  {t(c.value)}
                </a>
              ) : (
                t(c.value)
              )}
            </p>
          </div>
        </div>
      ))}
    </aside>
  );
}
