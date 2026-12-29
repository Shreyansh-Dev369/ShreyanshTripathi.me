"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Info,
  Loader2,
  Send,
} from "lucide-react";
import {
  contactSchema,
  type ContactApiResponse,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { siteConfig } from "@/data/site";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ContactFormProps = {
  isConfigured: boolean;
  compact?: boolean;
};

type SubmitState =
  | { kind: "idle" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

const inputBaseClasses =
  "mt-1.5 w-full rounded-[2px] border border-rule-strong/30 bg-paper-elevated px-3.5 py-2.5 font-sans text-[15px] text-ink placeholder:text-ink-subtle/70 transition-colors focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-paper-subtle/70 disabled:text-ink-subtle";

export function ContactForm({ isConfigured, compact = false }: ContactFormProps) {
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: "idle" });
  const [formCycle, setFormCycle] = useState(0);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
      startedAt: undefined,
    },
  });

  useEffect(() => {
    setValue("startedAt", Date.now(), { shouldDirty: false, shouldTouch: false });
  }, [setValue, formCycle]);

  async function onSubmit(values: ContactFormValues) {
    if (!isConfigured) return;
    setSubmitState({ kind: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as ContactApiResponse;

      if (!response.ok || !data.ok) {
        if (!data.ok && data.fieldErrors) {
          for (const [field, message] of Object.entries(data.fieldErrors)) {
            if (
              message &&
              (field === "name" ||
                field === "email" ||
                field === "subject" ||
                field === "message")
            ) {
              setError(field, { type: "server", message });
            }
          }
        }
        setSubmitState({
          kind: "error",
          message: !data.ok
            ? data.error
            : `Unable to send your message right now. Please email ${siteConfig.email}.`,
        });
        return;
      }

      setSubmitState({ kind: "success", message: data.message });
      reset();
      setFormCycle((cycle) => cycle + 1);
    } catch {
      setSubmitState({
        kind: "error",
        message: `Network error while sending your message. Please email ${siteConfig.email} directly.`,
      });
    }
  }

  return (
    <div className="border border-rule-strong/25 bg-paper-elevated p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-4">
        <p className="type-meta text-ink">Message Form</p>
        <span
          className={cn(
            "inline-flex items-center border px-2 py-0.5 font-mono text-[10px] tracking-[0.05em] uppercase",
            isConfigured
              ? "border-status-ok/40 bg-status-ok/10 text-status-ok"
              : "border-status-warn/45 bg-status-warn/10 text-status-warn",
          )}
        >
          {isConfigured ? "Active" : "Email fallback active"}
        </span>
      </div>

      {!isConfigured ? (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 border border-rule-strong/25 bg-paper-subtle/60 p-4 text-sm leading-relaxed text-ink-muted"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-status-warn"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="font-medium text-ink">
              Online form submissions are not configured yet.
            </p>
            <p className="mt-1">
              To avoid dropping messages silently, the form below stays inactive until
              server-side Supabase credentials (
              <code className="font-mono text-xs [overflow-wrap:anywhere]">
                NEXT_PUBLIC_SUPABASE_URL
              </code>{" "}
              and{" "}
              <code className="font-mono text-xs [overflow-wrap:anywhere]">
                SUPABASE_SECRET_KEY
              </code>
              ) are set. Please reach out directly via email below.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className={cn(
                buttonVariants({ variant: "primary", size: "sm" }),
                "mt-3 max-w-full whitespace-normal",
              )}
            >
              <span className="truncate">Email {siteConfig.email}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : null}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-label="Contact message form"
        aria-busy={isSubmitting}
        className="mt-6 space-y-5"
      >
        {/* Hidden honeypot field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <div className={cn("grid grid-cols-1 gap-5", !compact && "sm:grid-cols-2")}>
          <div>
            <label htmlFor="contact-name" className="type-meta block text-ink-subtle">
              Name *
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              disabled={!isConfigured || isSubmitting}
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={inputBaseClasses}
              {...register("name")}
            />
            {errors.name ? (
              <p
                id="contact-name-error"
                role="alert"
                className="mt-1.5 text-xs text-status-error"
              >
                {errors.name.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="contact-email" className="type-meta block text-ink-subtle">
              Email *
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              disabled={!isConfigured || isSubmitting}
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={inputBaseClasses}
              {...register("email")}
            />
            {errors.email ? (
              <p
                id="contact-email-error"
                role="alert"
                className="mt-1.5 text-xs text-status-error"
              >
                {errors.email.message}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="type-meta block text-ink-subtle">
            Subject *
          </label>
          <input
            id="contact-subject"
            type="text"
            placeholder="AI/ML role, full-stack collaboration, open source..."
            disabled={!isConfigured || isSubmitting}
            aria-invalid={errors.subject ? "true" : undefined}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            className={inputBaseClasses}
            {...register("subject")}
          />
          {errors.subject ? (
            <p
              id="contact-subject-error"
              role="alert"
              className="mt-1.5 text-xs text-status-error"
            >
              {errors.subject.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-message" className="type-meta block text-ink-subtle">
            Message *
          </label>
          <textarea
            id="contact-message"
            rows={compact ? 4 : 5}
            placeholder="Share a short overview of the role, project, or collaboration you have in mind."
            disabled={!isConfigured || isSubmitting}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={cn(inputBaseClasses, "resize-y")}
            {...register("message")}
          />
          {errors.message ? (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 text-xs text-status-error"
            >
              {errors.message.message}
            </p>
          ) : null}
        </div>

        {submitState.kind === "success" ? (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-2.5 border border-status-ok/40 bg-status-ok/10 p-3.5 text-sm text-status-ok"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{submitState.message}</span>
          </div>
        ) : null}

        {submitState.kind === "error" ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 border border-status-error/40 bg-status-error/10 p-3.5 text-sm text-status-error"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{submitState.message}</span>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <Button
            type="submit"
            variant={isConfigured ? "primary" : "secondary"}
            size="md"
            disabled={!isConfigured || isSubmitting}
            className="w-full sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending…</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>{isConfigured ? "Send message" : "Form unavailable"}</span>
              </>
            )}
          </Button>

          <p className="font-mono text-[10px] tracking-[0.04em] text-ink-subtle uppercase">
            {isConfigured ? "Server-validated · RLS protected" : "Use direct email above"}
          </p>
        </div>
      </form>
    </div>
  );
}
