"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { site } from "@/lib/content";
import { cn } from "@/lib/utils";

const enquiryCategories = [
  "General enquiry",
  "Paper submission",
  "Registration",
  "Programme & speakers",
  "Venue & travel",
  "Accommodation",
  "Partnerships & press",
];

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const inputClass =
  "w-full border border-line bg-white px-3.5 py-3 text-[0.875rem] text-navy outline-none transition-colors placeholder:text-muted focus:border-navy/40";

export function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    category: enquiryCategories[0],
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const update = (field: keyof typeof values, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const validate = () => {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
      next.email = "Please enter a valid email address.";
    if (values.subject.trim().length < 4)
      next.subject = "Please add a short subject line.";
    if (values.message.trim().length < 20)
      next.message = "Please write at least 20 characters so we can help.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) {
      const first = document.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }

    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Enquiry category: ${values.category}`,
      "",
      values.message,
    ].join("\n");

    const mailto = `mailto:${site.contact.email}?subject=${encodeURIComponent(
      `[${values.category}] ${values.subject}`,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="border border-line bg-white p-7 sm:p-9">
        <CheckCircle2 className="size-7 text-royal" strokeWidth={1.5} />
        <h3 className="mt-4 font-display text-[1.25rem] font-semibold">
          Your email is ready to send
        </h3>
        <p className="mt-2.5 text-[0.88rem] leading-relaxed text-body">
          The enquiry has been prepared in your email client and addressed to{" "}
          <span className="font-medium text-navy">{site.contact.email}</span>.
          Send it from there to reach the secretariat. This website does not store
          form submissions.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 inline-flex min-h-11 items-center rounded-[3px] border border-line px-5 py-2.5 text-[0.82rem] font-semibold text-navy transition-colors hover:bg-mist"
        >
          Write another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-line bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-muted"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={cn(inputClass, "mt-2", errors.name && "border-red-500/70")}
            placeholder="Full name"
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-1.5 text-[0.72rem] text-red-600">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-muted"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={cn(inputClass, "mt-2", errors.email && "border-red-500/70")}
            placeholder="you@university.edu"
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-1.5 text-[0.72rem] text-red-600">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-muted"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={(event) => update("subject", event.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            className={cn(inputClass, "mt-2", errors.subject && "border-red-500/70")}
            placeholder="Short subject"
          />
          {errors.subject ? (
            <p id="contact-subject-error" className="mt-1.5 text-[0.72rem] text-red-600">
              {errors.subject}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-category"
            className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-muted"
          >
            Enquiry category
          </label>
          <select
            id="contact-category"
            name="category"
            value={values.category}
            onChange={(event) => update("category", event.target.value)}
            className={cn(inputClass, "mt-2")}
          >
            {enquiryCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-muted"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={cn(inputClass, "mt-2 resize-y", errors.message && "border-red-500/70")}
            placeholder="Include your paper ID or registration reference where relevant."
          />
          {errors.message ? (
            <p id="contact-message-error" className="mt-1.5 text-[0.72rem] text-red-600">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[0.7rem] leading-relaxed text-muted">
          Submitting opens your email client with the message prepared. No data is
          stored on this website.
        </p>
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[3px] bg-navy px-6 py-3.5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-navy-soft"
        >
          Send enquiry
          <Send className="size-4" strokeWidth={1.75} />
        </button>
      </div>
    </form>
  );
}
