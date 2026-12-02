"use client";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactFormData, contactSchema } from "@/lib/contact-schema";
import { phoneMask } from "@/lib/phone-mask";
import { trackEvent } from "@/lib/analytics";
import Button from "./button";
import { Checkbox } from "./checkbox";

const inputBase =
  "block w-full rounded-(--radius-control) border bg-white px-4 py-3 text-base text-ink placeholder:text-ink-soft focus-visible:outline-2 focus-visible:outline-offset-0 transition-colors";
const inputOk = `${inputBase} border-line-strong focus-visible:border-brand focus-visible:outline-brand`;
const inputError = `${inputBase} border-red-700 focus-visible:outline-red-700`;

const labelClass = "text-sm font-semibold text-ink";

/**
 * Erros de campo ficam ligados ao input por aria-describedby e só existem
 * quando há erro; o foco vai para o primeiro campo inválido no envio, então o
 * leitor de tela anuncia o erro uma única vez. Sem aria-live nos campos.
 */
function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <div className="min-h-5">
      {message && (
        <p id={id} className="text-sm text-red-700">
          {message}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const router = useRouter();
  const formId = useId();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [privacyError, setPrivacyError] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const id = (name: string) => `${formId}-${name}`;
  const describe = (name: keyof ContactFormData) =>
    errors[name] ? `${id(name)}-error` : undefined;

  async function onSubmit(data: ContactFormData) {
    if (!privacyAccepted) {
      setPrivacyError(true);
      document.getElementById(id("privacy"))?.focus();
      return;
    }

    setStatus("loading");
    setServerError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as {
          message?: string;
        } | null;
        throw new Error(
          res.status === 429
            ? "Muitas tentativas. Aguarde alguns minutos e tente de novo."
            : (body?.message ?? ""),
        );
      }

      trackEvent("form_submit", { form: "contato" });
      router.push("/obrigado");
    } catch (error) {
      setServerError(
        error instanceof Error && error.message
          ? error.message
          : "Não foi possível enviar. Tente de novo ou chame no WhatsApp.",
      );
      setStatus("error");
    }
  }

  return (
    <div className="rounded-(--radius-frame) border border-line bg-white p-6 lg:p-10">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-2"
        aria-label="Formulário de contato"
        noValidate
      >
        {/* Honeypot: campo escondido para bots */}
        <input
          type="text"
          className="hidden"
          {...register("honeypot")}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="grid gap-x-4 gap-y-2 sm:grid-cols-2">
          <div className="space-y-1">
            <label htmlFor={id("name")} className={labelClass}>
              Nome completo{" "}
              <span aria-hidden="true" className="text-red-700">
                *
              </span>
            </label>
            <input
              id={id("name")}
              {...register("name")}
              placeholder="Seu nome"
              className={errors.name ? inputError : inputOk}
              aria-required="true"
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={describe("name")}
              autoComplete="name"
            />
            <FieldError id={id("name-error")} message={errors.name?.message} />
          </div>

          <div className="space-y-1">
            <label htmlFor={id("email")} className={labelClass}>
              Email profissional{" "}
              <span aria-hidden="true" className="text-red-700">
                *
              </span>
            </label>
            <input
              id={id("email")}
              {...register("email")}
              type="email"
              placeholder="email@empresa.com"
              className={errors.email ? inputError : inputOk}
              aria-required="true"
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={describe("email")}
              autoComplete="email"
            />
            <FieldError
              id={id("email-error")}
              message={errors.email?.message}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label htmlFor={id("company")} className={labelClass}>
            Empresa / Organização{" "}
            <span aria-hidden="true" className="text-red-700">
              *
            </span>
          </label>
          <input
            id={id("company")}
            {...register("company")}
            placeholder="Nome da sua empresa"
            className={errors.company ? inputError : inputOk}
            aria-required="true"
            aria-invalid={errors.company ? "true" : undefined}
            aria-describedby={describe("company")}
            autoComplete="organization"
          />
          <FieldError
            id={id("company-error")}
            message={errors.company?.message}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor={id("phone")} className={labelClass}>
            Telefone / WhatsApp{" "}
            <span aria-hidden="true" className="text-red-700">
              *
            </span>
          </label>
          <input
            id={id("phone")}
            {...register("phone", {
              onChange: (e) => {
                e.target.value = phoneMask(e.target.value);
              },
            })}
            placeholder="(31) 99999-9999"
            className={errors.phone ? inputError : inputOk}
            aria-required="true"
            aria-invalid={errors.phone ? "true" : undefined}
            aria-describedby={describe("phone")}
            autoComplete="tel"
            inputMode="tel"
          />
          <FieldError
            id={id("phone-error")}
            message={errors.phone?.message}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor={id("message")} className={labelClass}>
            Como podemos ajudar?
          </label>
          <textarea
            id={id("message")}
            {...register("message")}
            rows={4}
            placeholder="Conte-nos sobre seus objetivos e desafios..."
            className={`${errors.message ? inputError : inputOk} resize-none`}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={describe("message")}
          />
          <FieldError
            id={id("message-error")}
            message={errors.message?.message}
          />
        </div>

        <div className="space-y-1 pt-2">
          <Checkbox
            id={id("privacy")}
            checked={privacyAccepted}
            onChange={(v) => {
              setPrivacyAccepted(v);
              if (v) setPrivacyError(false);
            }}
            invalid={privacyError}
            errorId={id("privacy-error")}
            label={
              <>
                Ao enviar, você concorda com nossa{" "}
                <a
                  draggable={false}
                  href="/politica-de-privacidade"
                  className="rounded-sm font-semibold text-brand underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Política de Privacidade
                </a>
                .
              </>
            }
          />
          <div className="min-h-5">
            {privacyError && (
              <p id={id("privacy-error")} className="text-sm text-red-700">
                Marque a caixa para concordar com a Política de Privacidade.
              </p>
            )}
          </div>
        </div>

        <Button
          type="submit"
          className="w-full"
          loading={status === "loading"}
        >
          {status === "loading" ? "Enviando..." : "Enviar mensagem"}
        </Button>

        {/* Erro de envio: único aviso do formulário que usa role="alert" */}
        <div className="min-h-5 pt-2">
          {status === "error" && (
            <p role="alert" className="text-sm font-semibold text-red-700">
              {serverError}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
