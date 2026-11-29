"use client";

import { useState } from "react";
import css from "./Contacts.module.css";

import { useLanguage } from "@/context/LanguageContext";
import en from "@/locales/en.json";
import ua from "@/locales/ua.json";

type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type FormErrors = Partial<Record<keyof ContactFormData, string>>;
type FormTouched = Partial<Record<keyof ContactFormData, boolean>>;

const initialForm: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const LIMITS = {
  name: { min: 3, max: 50 },
  email: { min: 5, max: 100 },
  phone: { min: 10, max: 20 },
  message: { min: 0, max: 1000 },
};

export default function Contacts() {
  const [form, setForm] = useState<ContactFormData>(initialForm);
  const [touched, setTouched] = useState<FormTouched>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  const { language } = useLanguage();
  const t = language === "ua" ? ua.contacts : en.contacts;

  const validateField = (
    name: keyof ContactFormData,
    value: string
  ): string => {
    const trimmedValue = value.trim();

    if (name === "message" && !trimmedValue) {
      return "";
    }

    if (!trimmedValue) {
      return t.validation.required;
    }

    const limits = LIMITS[name];

    if (trimmedValue.length < limits.min) {
      return t.validation.min.replace("{count}", String(limits.min));
    }

    if (value.length > limits.max) {
      return t.validation.max.replace("{count}", String(limits.max));
    }

    if (name === "email") {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(trimmedValue)) {
        return t.validation.email;
      }
    }

    if (name === "phone") {
      const phonePattern = /^\+?[\d\s()-]+$/;
      const digitsOnly = trimmedValue.replace(/\D/g, "");

      if (!phonePattern.test(trimmedValue) || digitsOnly.length < 10) {
        return t.validation.phone;
      }
    }

    return "";
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    const field = name as keyof ContactFormData;

    setForm((prev) => ({ ...prev, [field]: value }));
    setStatus("");

    if (touched[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateField(field, value),
      }));
    }
  };

  const handleBlur = (
    event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const field = event.target.name as keyof ContactFormData;

    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, form[field]),
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: FormErrors = {
      name: validateField("name", form.name),
      email: validateField("email", form.email),
      phone: validateField("phone", form.phone),
      message: validateField("message", form.message),
    };

    setErrors(newErrors);
    setTouched({
      name: true,
      email: true,
      phone: true,
      message: true,
    });

    if (Object.values(newErrors).some(Boolean)) {
      return;
    }

    setIsSubmitting(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setStatus("success");
      setForm(initialForm);
      setTouched({});
      setErrors({});
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid =
    !validateField("name", form.name) &&
    !validateField("email", form.email) &&
    !validateField("phone", form.phone);

  return (
    <section className={`${css.contacts} section`} id="contacts">
      <div className={`${css.container} container`}>
        <div className={css.contactsContent}>
          <h2>
            {t.title}
            <span>{t.titleAccent}</span>
          </h2>

          <p>{t.description}</p>

          <div className={css.contactsLinks}>
            <a href="mailto:carasyulia@gmail.com?subject=Project%20inquiry">
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/yuliana-snahustenko-0339b0389?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Yulia2123"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a href="https://t.me/Akanekii" target="_blank" rel="noreferrer">
              Telegram
            </a>
          </div>
        </div>

        <form className={css.contactsForm} onSubmit={handleSubmit} noValidate>
          <label htmlFor="contact-name">{t.name} *</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder={t.namePlaceholder}
            value={form.name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.name ? css.inputError : ""}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <span id="name-error" className={css.errorText}>
              {errors.name}
            </span>
          )}

          <label htmlFor="contact-email">{t.email} *</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="your@email.com"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.email ? css.inputError : ""}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <span id="email-error" className={css.errorText}>
              {errors.email}
            </span>
          )}

          <label htmlFor="contact-phone">{t.phone} *</label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            placeholder="+380 ..."
            value={form.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.phone ? css.inputError : ""}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <span id="phone-error" className={css.errorText}>
              {errors.phone}
            </span>
          )}

          <label htmlFor="contact-message">{t.message}</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder={t.messagePlaceholder}
            rows={4}
            value={form.message}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.message ? css.inputError : ""}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <span id="message-error" className={css.errorText}>
              {errors.message}
            </span>
          )}

          <button type="submit" disabled={isSubmitting || !isFormValid}>
            {isSubmitting ? t.sending : t.send}
          </button>

          {status === "error" && (
            <p className={css.errorMessage} role="alert">
              {t.errorMessage}
            </p>
          )}
        </form>

        {status === "success" && (
          <div className={css.toast} role="status">
            <span className={css.toastIcon}>✓</span>
            <div>
              <strong>{t.successTitle}</strong>
              <p>{t.successDescription}</p>
            </div>
            <button
              type="button"
              className={css.toastClose}
              onClick={() => setStatus("")}
              aria-label={t.close}
            >
              ×
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
