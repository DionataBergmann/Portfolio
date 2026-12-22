"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useLanguage } from "./language-provider";

type Status = { kind: "success" | "error"; title?: string; text: string } | null;

function errorText(error: unknown) {
  if (error && typeof error === "object") {
    const record = error as Record<string, unknown>;
    if (typeof record.text === "string" && record.text) return record.text;
    if (typeof record.message === "string" && record.message) return record.message;
  }
  return "";
}

const field =
  "w-full rounded-md border border-white/20 bg-transparent px-4 py-2 outline-none transition placeholder:text-white/50 hover:border-white/40 focus:border-primary-300 focus:ring-1 focus:ring-primary-300 disabled:opacity-60";

export function Contact() {
  const { t } = useLanguage();
  const form = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || !form.current) return;

    const data = new FormData(form.current);
    const filled = ["user_name", "user_email", "message"].every((name) => String(data.get(name) ?? "").trim());
    if (!filled) {
      setStatus({ kind: "error", text: t("contact.toastError") });
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_USER_ID;
    if (!serviceId || !templateId || !publicKey) {
      setStatus({ kind: "error", title: t("contact.toastSendError"), text: t("contact.toastConfigError") });
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      await emailjs.sendForm(serviceId, templateId, form.current, { publicKey });
      setStatus({ kind: "success", text: t("contact.toastSuccess") });
      form.current.reset();
    } catch (error) {
      setStatus({
        kind: "error",
        title: t("contact.toastSendError"),
        text: errorText(error) || t("contact.toastSendErrorFallback"),
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="p-10">
      <h2 className="my-10 text-center text-2xl font-bold">{t("contact.title")}</h2>
      <form ref={form} onSubmit={send} className="mx-auto w-[90%] lg:w-[40vw]" noValidate>
        <fieldset disabled={sending} className="space-y-4">
          <label className="block">
            <span className="mb-2 block font-medium">{t("contact.nameLabel")}</span>
            <input name="user_name" placeholder={t("contact.namePlaceholder")} className={field} />
          </label>
          <label className="block">
            <span className="mb-2 block font-medium">{t("contact.emailLabel")}</span>
            <input name="user_email" type="email" placeholder={t("contact.emailPlaceholder")} className={field} />
          </label>
          <label className="block">
            <span className="mb-2 block font-medium">{t("contact.messageLabel")}</span>
            <textarea name="message" rows={3} placeholder={t("contact.messagePlaceholder")} className={field} />
          </label>
          <button
            type="submit"
            className="w-[30%] min-w-28 rounded-md bg-white px-3 py-1.5 text-sm font-bold text-primary-800 transition hover:bg-tertiary-100 disabled:opacity-60"
          >
            {sending ? t("contact.submitting") : t("contact.submitButton")}
          </button>
        </fieldset>
        <div aria-live="polite">
          {status && (
            <p
              className={`mt-4 rounded-md px-4 py-3 text-sm ${
                status.kind === "success" ? "bg-emerald-600/90" : "bg-red-600/90"
              }`}
            >
              {status.title && <strong className="block">{status.title}</strong>}
              {status.text}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
