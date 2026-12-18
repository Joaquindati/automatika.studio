"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import Button from "@/components/ui/Button";
import { WHATSAPP_DISPLAY, waLink } from "@/lib/whatsapp";

const field =
  "mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-base text-neutral-900 placeholder:text-neutral-400 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

/**
 * Formulario de contacto: arma el mensaje y abre WhatsApp con el texto listo para enviar.
 * No pasa por un servidor ni guarda datos: lo que la persona escribe va directo a su propio WhatsApp.
 */
export default function ContactForm({ idPrefix = "contacto" }: { idPrefix?: string }) {
  const t = useTranslations("contacto");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const text = t("template", {
      name,
      company: company ? t("companyJoin", { company }) : "",
      message,
    });
    const url = waLink(text);
    // Si el navegador bloquea la pestaña nueva, se abre en la misma.
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = url;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-neutral-700" htmlFor={`${idPrefix}-name`}>
          {t("name")}
          <input id={`${idPrefix}-name`} name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-medium text-neutral-700" htmlFor={`${idPrefix}-company`}>
          {t("company")}
          <input id={`${idPrefix}-company`} name="company" autoComplete="organization" className={field} />
        </label>
      </div>
      <label className="block text-sm font-medium text-neutral-700" htmlFor={`${idPrefix}-message`}>
        {t("message")}
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          required
          rows={4}
          placeholder={t("messagePlaceholder")}
          className={`${field} resize-y`}
        />
      </label>
      <Button type="submit" size="lg" className="w-full">
        <MessageCircle className="mr-2 h-5 w-5" aria-hidden="true" />
        {t("submit")}
      </Button>
      <p className="text-center text-xs text-neutral-500" aria-live="polite">
        {t("hint")}
        <br />
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="font-medium text-primary-700 underline-offset-2 hover:underline">
          {sent ? WHATSAPP_DISPLAY : t("direct")}
        </a>
      </p>
    </form>
  );
}
