"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BRAND_ASSETS, COPY, type Lang } from "@/data/halaburger";
import { Reveal } from "./MotionPrimitives";

interface FormValues {
  name: string;
  phone: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const CONTACT_FORM_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT ?? "";

export function ContactSection({ lang }: { lang: Lang }) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<
    | { type: "success"; text: string }
    | { type: "error"; text: string }
    | { type: "no_backend"; text: string }
    | null
  >(null);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const name = form.name.trim();
    const phone = form.phone.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (name.length < 2) {
      nextErrors.name =
        lang === "ar"
          ? "يرجى إدخال الاسم الكامل (حرفين على الأقل)."
          : "Please enter your full name (at least 2 characters).";
    }

    const digitsOnly = phone.replace(/[^\d]/g, "");
    if (!digitsOnly) {
      nextErrors.phone =
        lang === "ar" ? "يرجى إدخال رقم الجوال." : "Please enter your phone number.";
    } else if (digitsOnly.length < 9 || digitsOnly.length > 15) {
      nextErrors.phone =
        lang === "ar"
          ? "يرجى إدخال رقم جوال صحيح (مثال: 05XXXXXXXX)."
          : "Please enter a valid phone number (9–15 digits).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      nextErrors.email =
        lang === "ar" ? "يرجى إدخال البريد الإلكتروني." : "Please enter your email address.";
    } else if (!emailRegex.test(email)) {
      nextErrors.email =
        lang === "ar"
          ? "صيغة البريد الإلكتروني غير صحيحة."
          : "Please enter a valid email address.";
    }

    if (message.length < 10) {
      nextErrors.message =
        lang === "ar"
          ? "يرجى كتابة رسالة واضحة (١٠ أحرف على الأقل)."
          : "Please write a message (at least 10 characters).";
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status) setStatus(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        type: "error",
        text:
          lang === "ar"
            ? "يرجى تصحيح الحقول الموضحة باللون الأحمر قبل الإرسال."
            : "Please fix the highlighted fields before submitting.",
      });
      return;
    }

    if (!CONTACT_FORM_ENDPOINT) {
      setStatus({
        type: "no_backend",
        text:
          lang === "ar"
            ? "لم يتم ربط خدمة استقبال الرسائل (Backend / Formspree) بعد، لذا لم يتم إرسال النموذج فعلياً. يمكنك إرسال رسالتك مباشرة عبر واتساب أو تطبيق البريد أدناه."
            : "No form backend endpoint is configured yet, so this form was not transmitted. Use WhatsApp or Email below to send your message directly.",
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setValues({ name: "", phone: "", email: "", message: "" });
      setStatus({
        type: "success",
        text:
          lang === "ar"
            ? "تم استلام رسالتك بنجاح! سيتواصل معك فريق هلا برجر في أقرب وقت."
            : "Your message was received successfully! Our team will reach out shortly.",
      });
    } catch {
      setStatus({
        type: "error",
        text:
          lang === "ar"
            ? "تعذر إرسال الرسالة عبر الخادم حالياً. يمكنك التواصل معنا مباشرة عبر واتساب أو البريد الإلكتروني."
            : "Failed to send message right now. Please contact us via WhatsApp or Email.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const compiledText = encodeURIComponent(
    `الاسم: ${values.name}\nالجوال: ${values.phone}\nالبريد: ${values.email}\nالرسالة:\n${values.message}`
  );
  const mailtoHref = `mailto:${BRAND_ASSETS.email}?subject=${encodeURIComponent(
    `رسالة تواصل جديدة من ${values.name || "عميل"}`
  )}&body=${compiledText}`;
  const whatsappDraftHref = `${BRAND_ASSETS.whatsappUrl}?text=${compiledText}`;

  return (
    <section className="bg-[#FFFCF2] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
        <Reveal className="mb-10 max-w-2xl">
          <div className="mb-2.5 text-xs font-extrabold uppercase tracking-[2.5px] text-[#9A6F00]">
            {COPY.contact.eyebrow[lang]}
          </div>
          <h1 className="text-4xl font-black leading-tight text-[#111111] sm:text-[52px]">
            {COPY.contact.heading[lang]}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#666666] sm:text-base">
            {COPY.contact.subheading[lang]}
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info & Social Links */}
          <div className="space-y-4 lg:col-span-5">
            <div className="border border-[#EEEEEE] bg-white p-6">
              <h2 className="mb-5 text-lg font-black text-[#111111]">
                {COPY.contact.infoTitle[lang]}
              </h2>

              <div className="space-y-4">
                <a
                  href={BRAND_ASSETS.phoneHref}
                  className="flex items-center justify-between border border-[#EEEEEE] bg-[#FAFAFA] p-4 transition hover:border-[#FDBE13] hover:bg-[#FFFDF4]"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center bg-[#FDBE13] text-[#111111]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block text-xs font-bold text-[#777777]">
                        {COPY.contact.phoneTitle[lang]}
                      </span>
                      <span className="text-sm font-black text-[#111111]" dir="ltr">
                        {BRAND_ASSETS.whatsappDisplay}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#9A6F00]" />
                </a>

                <a
                  href={BRAND_ASSETS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[#EEEEEE] bg-[#FAFAFA] p-4 transition hover:border-[#FDBE13] hover:bg-[#FFFDF4]"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center bg-emerald-600 text-white">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block text-xs font-bold text-[#777777]">
                        {COPY.contact.whatsappTitle[lang]}
                      </span>
                      <span className="text-sm font-black text-[#111111]" dir="ltr">
                        +966 {BRAND_ASSETS.whatsappDisplay.replace(/^0/, "")}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#9A6F00]" />
                </a>

                <a
                  href={`mailto:${BRAND_ASSETS.email}`}
                  className="flex items-center justify-between border border-[#EEEEEE] bg-[#FAFAFA] p-4 transition hover:border-[#FDBE13] hover:bg-[#FFFDF4]"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center bg-[#111111] text-[#FDBE13]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block text-xs font-bold text-[#777777]">
                        {COPY.contact.emailTitle[lang]}
                      </span>
                      <span className="text-sm font-black text-[#111111]" dir="ltr">
                        {BRAND_ASSETS.email}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#9A6F00]" />
                </a>
              </div>
            </div>

            <div className="border border-[#EEEEEE] bg-white p-6">
              <h2 className="mb-4 text-sm font-black text-[#111111]">
                {COPY.contact.socialTitle[lang]}
              </h2>
              <div className="grid grid-cols-3 gap-2.5 text-center text-xs font-black">
                <a
                  href={BRAND_ASSETS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#EEEEEE] bg-[#FAFAFA] py-3 text-[#111111] transition hover:border-[#FDBE13] hover:bg-[#FDBE13]"
                >
                  Instagram
                </a>
                <a
                  href={BRAND_ASSETS.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#EEEEEE] bg-[#FAFAFA] py-3 text-[#111111] transition hover:border-[#FDBE13] hover:bg-[#FDBE13]"
                >
                  X (@halaburger)
                </a>
                <a
                  href={BRAND_ASSETS.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#EEEEEE] bg-[#FAFAFA] py-3 text-[#111111] transition hover:border-[#FDBE13] hover:bg-[#FDBE13]"
                >
                  TikTok
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="border border-[#EEEEEE] bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="mb-6 text-2xl font-black text-[#111111]">
              {COPY.contact.formTitle[lang]}
            </h2>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-black text-[#333333]">
                  {COPY.contact.fields.name[lang]} *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder={COPY.contact.fields.namePlaceholder[lang]}
                  aria-invalid={Boolean(errors.name)}
                  className={`w-full border bg-[#FAFAFA] px-4 py-3 text-sm text-[#111111] outline-none transition focus:bg-white ${
                    errors.name ? "border-rose-600" : "border-[#DDDDDD] focus:border-[#FDBE13]"
                  }`}
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs font-bold text-rose-600">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-black text-[#333333]">
                    {COPY.contact.fields.phone[lang]} *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    dir="ltr"
                    value={values.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder={COPY.contact.fields.phonePlaceholder[lang]}
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full border bg-[#FAFAFA] px-4 py-3 text-sm text-[#111111] outline-none transition focus:bg-white ${
                      errors.phone ? "border-rose-600" : "border-[#DDDDDD] focus:border-[#FDBE13]"
                    }`}
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1.5 text-xs font-bold text-rose-600">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-black text-[#333333]">
                    {COPY.contact.fields.email[lang]} *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    dir="ltr"
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder={COPY.contact.fields.emailPlaceholder[lang]}
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full border bg-[#FAFAFA] px-4 py-3 text-sm text-[#111111] outline-none transition focus:bg-white ${
                      errors.email ? "border-rose-600" : "border-[#DDDDDD] focus:border-[#FDBE13]"
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs font-bold text-rose-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-black text-[#333333]">
                  {COPY.contact.fields.message[lang]} *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder={COPY.contact.fields.messagePlaceholder[lang]}
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full border bg-[#FAFAFA] px-4 py-3 text-sm text-[#111111] outline-none transition focus:bg-white ${
                    errors.message ? "border-rose-600" : "border-[#DDDDDD] focus:border-[#FDBE13]"
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs font-bold text-rose-600">
                    {errors.message}
                  </p>
                )}
              </div>

              {status && (
                <div
                  role="status"
                  className={`border p-4 text-xs leading-relaxed ${
                    status.type === "success"
                      ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                      : status.type === "no_backend"
                        ? "border-amber-300 bg-amber-50 text-amber-950"
                        : "border-rose-300 bg-rose-50 text-rose-900"
                  }`}
                >
                  <div className="flex items-start gap-2.5 font-bold">
                    {status.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    ) : (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{status.text}</span>
                  </div>

                  {status.type === "no_backend" && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={whatsappDraftHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-emerald-700 px-4 py-2 text-[11px] font-black text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{lang === "ar" ? "إرسال عبر واتساب" : "Send via WhatsApp"}</span>
                      </a>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 bg-[#111111] px-4 py-2 text-[11px] font-black text-[#FDBE13]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{lang === "ar" ? "إرسال عبر البريد الإلكتروني" : "Open Email App"}</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#FDBE13] px-6 py-4 text-xs font-black text-[#111111] transition hover:bg-[#e5aa09] disabled:opacity-60 sm:w-auto sm:min-w-[220px]"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? COPY.contact.sending[lang] : COPY.contact.submit[lang]}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
