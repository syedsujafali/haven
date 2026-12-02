"use client";

import { useState } from "react";
import { company } from "@/lib/content";
import { ArrowRight } from "./Icons";

type Fields = { name: string; email: string; phone: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", phone: "", message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email.";
  if (f.phone && !/^[\d\s()+.-]{7,}$/.test(f.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (!f.message.trim()) e.message = "Please enter a message.";
  return e;
}

/**
 * No backend is attached: on submit the visitor's email client opens with a
 * pre-filled message to Christopher Clark. Swap `handleSubmit` for an API call
 * (e.g. a Next.js route handler or form service) when one is available.
 */
export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const update = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) return;

    const subject = `Website inquiry from ${fields.name}`;
    const body = `Name: ${fields.name}\nEmail: ${fields.email}\nPhone: ${fields.phone}\n\n${fields.message}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setFields(empty);
  };

  const field = (k: keyof Fields, label: string, type = "text", auto?: string, required = true) => (
    <div className={`field${errors[k] ? " has-error" : ""}`}>
      <label htmlFor={`f-${k}`}>{label}</label>
      <input
        id={`f-${k}`}
        name={k}
        type={type}
        autoComplete={auto}
        value={fields[k]}
        onChange={update(k)}
        required={required}
        aria-invalid={Boolean(errors[k])}
        aria-describedby={errors[k] ? `e-${k}` : undefined}
        inputMode={type === "tel" ? "tel" : type === "email" ? "email" : undefined}
      />
      {errors[k] && (
        <span className="field__error" id={`e-${k}`}>
          {errors[k]}
        </span>
      )}
    </div>
  );

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {field("name", "Name", "text", "name")}
      {field("email", "Email", "email", "email")}
      {field("phone", "Phone", "tel", "tel", false)}
      <div className={`field field--full${errors.message ? " has-error" : ""}`}>
        <label htmlFor="f-message">Message</label>
        <textarea
          id="f-message"
          name="message"
          rows={3}
          value={fields.message}
          onChange={update("message")}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "e-message" : undefined}
        />
        {errors.message && (
          <span className="field__error" id="e-message">
            {errors.message}
          </span>
        )}
      </div>
      <div className="form__footer">
        <button type="submit" className="btn btn--olive">
          Submit <ArrowRight />
        </button>
        <p className="form__status" role="status" aria-live="polite">
          {sent ? "Thank you. Your email app should open to send your message." : ""}
        </p>
      </div>
    </form>
  );
}
