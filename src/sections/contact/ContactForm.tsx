"use client";

import { useState } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import {
  budgetRanges,
  contactSchema,
  projectTypes,
  type ContactInput,
} from "@/schemas/contact";

const field =
  "mt-1.5 w-full min-h-12 rounded-xl border border-navy/60 bg-white px-4 text-ink placeholder:text-muted/70 focus:border-brand-blue";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-sm text-red-700">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [state, setState] = useState<
    | { kind: "idle" }
    | { kind: "ok"; name: string }
    | { kind: "error"; message: string }
  >({ kind: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      projectType: "" as ContactInput["projectType"],
      budgetRange: "",
      message: "",
      website: "",
      privacyConsent: false as unknown as true,
    },
  });

  const onSubmit = async (values: ContactInput) => {
    setState({ kind: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const json = (await res.json().catch(() => ({}))) as {
        reference?: string;
        error?: string;
      };

      if (!res.ok) {
        setState({
          kind: "error",
          message:
            json.error ?? "Something went wrong. Please try again in a moment.",
        });
        return;
      }

      const firstName =
        values.fullName.trim().split(/\s+/)[0] || values.fullName;
      reset();
      setState({ kind: "ok", name: firstName });
    } catch {
      setState({
        kind: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  };

  const onInvalid = (formErrors: FieldErrors<ContactInput>) => {
    const invalidFields = Object.keys(formErrors);
    setState({
      kind: "error",
      message: `Please check the highlighted fields before submitting (${invalidFields.join(", ")}).`,
    });
  };

  if (state.kind === "ok") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-navy/10 bg-white p-8 text-center shadow-card"
      >
        <CheckCircle2 aria-hidden className="mx-auto size-12 text-emerald-600" />
        <h2 className="mt-4 text-2xl font-bold text-navy">
          Thank you{state.name ? `, ${state.name}` : ""}! Your message was received.
        </h2>
        <p className="mx-auto mt-2 max-w-md text-muted">
          We appreciate you reaching out. Our team is reviewing your details and
          will get back to you within{" "}
          <span className="font-semibold text-navy">24 hours</span>.
        </p>
        <button
          type="button"
          onClick={() => setState({ kind: "idle" })}
          className="mt-6 cursor-pointer font-semibold text-orange-600 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  const err = (k: keyof ContactInput) => errors[k]?.message as string | undefined;
  const aria = (k: keyof ContactInput) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-err` : undefined,
  });

  return (
    <form
      id="form"
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      noValidate
      className="space-y-5 rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8 scroll-mt-24"
    >
      {/* Honeypot: hidden from real users; bots fill it */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="hp_field">
          Leave this empty
          <input
            id="hp_field"
            type="text"
            tabIndex={-1}
            autoComplete="one-time-code"
            readOnly
            onFocus={(e) => e.currentTarget.removeAttribute("readOnly")}
            {...register("website")}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="font-medium text-navy">
            Full name *
          </label>
          <input
            id="fullName"
            autoComplete="name"
            className={field}
            {...aria("fullName")}
            {...register("fullName")}
          />
          <FieldError id="fullName-err" message={err("fullName")} />
        </div>

        <div>
          <label htmlFor="email" className="font-medium text-navy">
            Email address *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={field}
            {...aria("email")}
            {...register("email")}
          />
          <FieldError id="email-err" message={err("email")} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="font-medium text-navy">
            Company <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="company"
            autoComplete="organization"
            className={field}
            {...register("company")}
          />
          <FieldError id="company-err" message={err("company")} />
        </div>

        <div>
          <label htmlFor="projectType" className="font-medium text-navy">
            Project type *
          </label>
          <select
            id="projectType"
            className={field}
            {...aria("projectType")}
            {...register("projectType")}
          >
            <option value="">Select a project type</option>
            {projectTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <FieldError id="projectType-err" message={err("projectType")} />
        </div>
      </div>

      <div>
        <label htmlFor="budgetRange" className="font-medium text-navy">
          Budget range <span className="font-normal text-muted">(optional)</span>
        </label>
        <select
          id="budgetRange"
          className={field}
          {...register("budgetRange")}
        >
          <option value="">Prefer not to say</option>
          {budgetRanges.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
        <FieldError id="budgetRange-err" message={err("budgetRange")} />
      </div>

      <div>
        <label htmlFor="message" className="font-medium text-navy">
          Message *
        </label>
        <textarea
          id="message"
          rows={6}
          className={`${field} py-3`}
          {...aria("message")}
          {...register("message")}
        />
        <FieldError id="message-err" message={err("message")} />
      </div>

      <div>
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            className="mt-1 size-5 accent-orange"
            {...aria("privacyConsent")}
            {...register("privacyConsent")}
          />
          <span className="text-sm text-muted">
            I agree to my details being used to respond to my enquiry, as
            described in the{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-brand-blue underline"
            >
              Privacy Policy
            </Link>
            . *
          </span>
        </label>
        <FieldError id="privacyConsent-err" message={err("privacyConsent")} />
      </div>

      {state.kind === "error" && (
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-800">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-orange px-7 font-semibold text-navy-900 transition-colors hover:bg-gold disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <Loader2 aria-hidden className="size-4 animate-spin" />
        ) : (
          <Send aria-hidden className="size-4" />
        )}
        {isSubmitting ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
