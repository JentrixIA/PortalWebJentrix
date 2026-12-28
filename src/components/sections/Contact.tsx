import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { interestOptions } from "../../data/content";
import { site, whatsappLink, mailtoLink } from "../../data/site";
import { cn } from "../../lib/cn";

interface FormValues {
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  interest: string;
  message: string;
}

type Errors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  company: "",
  email: "",
  whatsapp: "",
  interest: "",
  message: "",
};

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Ingresa tu nombre.";
  if (!values.email.trim()) {
    errors.email = "Ingresa tu correo electrónico.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Ingresa un correo válido.";
  }
  if (values.whatsapp.trim() && !/^[+()\d\s-]{6,20}$/.test(values.whatsapp.trim())) {
    errors.whatsapp = "Ingresa un número válido.";
  }
  if (!values.interest) errors.interest = "Selecciona un servicio de interés.";
  if (!values.message.trim()) {
    errors.message = "Cuéntanos brevemente qué necesitas.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Describe tu proyecto con un poco más de detalle.";
  }
  return errors;
}

const fieldBase =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-turquoise/60";

export function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormValues>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSubmitted(false);
      return;
    }

    // Sin backend configurado todavía: preparamos el envío por WhatsApp
    // con los datos del formulario. No se simula un envío que no ocurre.
    const summary = [
      `Nombre: ${values.name}`,
      values.company && `Empresa: ${values.company}`,
      `Correo: ${values.email}`,
      values.whatsapp && `WhatsApp: ${values.whatsapp}`,
      `Interés: ${values.interest}`,
      `Proyecto: ${values.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    setSubmitted(true);
    window.open(
      whatsappLink(`Hola NebulaTech, quiero una asesoría.\n\n${summary}`),
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <section id="contacto" className="section bg-surface-alt">
      <div className="container-page grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Contacto"
            title="Comencemos a transformar tu negocio"
            description="Cuéntanos qué necesita tu empresa y encontraremos una solución tecnológica adecuada para ti."
          />

          <Reveal delay={100} className="mt-8 space-y-4">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-soft-lg"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-turquoise/15 text-turquoise">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-navy">
                  WhatsApp
                </span>
                <span className="block text-sm text-ink-soft">
                  {site.contact.phoneDisplay}
                </span>
              </span>
            </a>

            <a
              href={mailtoLink("Consulta de asesoría")}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-soft-lg"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-steel-50 text-steel-600">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-navy">
                  Correo electrónico
                </span>
                <span className="block text-sm text-ink-soft">
                  {site.contact.email}
                </span>
              </span>
            </a>

            <p className="rounded-xl bg-white/60 p-4 text-xs leading-relaxed text-ink-soft">
              El formulario prepara tu mensaje y lo abre en WhatsApp para enviarlo.
              La recepción automática por correo o CRM se habilitará cuando se
              configure la integración del backend.
            </p>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft-lg sm:p-8"
            aria-label="Formulario de contacto"
          >
            {submitted && (
              <div
                role="status"
                className="mb-5 flex items-start gap-2 rounded-xl border border-turquoise/40 bg-turquoise/10 p-3 text-sm text-navy"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
                Tu mensaje está listo. Se abrió WhatsApp para completar el envío.
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id="name"
                label="Nombre"
                required
                error={errors.name}
                value={values.name}
                onChange={(v) => update("name", v)}
                placeholder="Tu nombre"
                autoComplete="name"
              />
              <Field
                id="company"
                label="Empresa o negocio"
                error={errors.company}
                value={values.company}
                onChange={(v) => update("company", v)}
                placeholder="Nombre de tu negocio"
                autoComplete="organization"
              />
              <Field
                id="email"
                label="Correo electrónico"
                type="email"
                required
                error={errors.email}
                value={values.email}
                onChange={(v) => update("email", v)}
                placeholder="tucorreo@ejemplo.com"
                autoComplete="email"
              />
              <Field
                id="whatsapp"
                label="Número de WhatsApp"
                type="tel"
                error={errors.whatsapp}
                value={values.whatsapp}
                onChange={(v) => update("whatsapp", v)}
                placeholder="+51 999 999 999"
                autoComplete="tel"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="interest"
                className="mb-1.5 block text-sm font-semibold text-navy"
              >
                Servicio de interés <span className="text-turquoise">*</span>
              </label>
              <select
                id="interest"
                value={values.interest}
                onChange={(e) => update("interest", e.target.value)}
                aria-invalid={!!errors.interest}
                aria-describedby={errors.interest ? "interest-error" : undefined}
                className={cn(
                  fieldBase,
                  errors.interest ? "border-rose-400" : "border-slate-300"
                )}
              >
                <option value="">Selecciona una opción</option>
                {interestOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.interest && (
                <FieldError id="interest-error">{errors.interest}</FieldError>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-semibold text-navy"
              >
                Descripción del proyecto <span className="text-turquoise">*</span>
              </label>
              <textarea
                id="message"
                rows={4}
                value={values.message}
                onChange={(e) => update("message", e.target.value)}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                placeholder="Cuéntanos qué necesitas resolver o mejorar."
                className={cn(
                  fieldBase,
                  "resize-y",
                  errors.message ? "border-rose-400" : "border-slate-300"
                )}
              />
              {errors.message && (
                <FieldError id="message-error">{errors.message}</FieldError>
              )}
            </div>

            <button type="submit" className="btn-primary mt-6 w-full">
              <Send className="h-4 w-4" aria-hidden="true" />
              Enviar y continuar por WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Subcomponentes de formulario ---------- */

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
  autoComplete?: string;
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  required,
  error,
  placeholder,
  autoComplete,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
        {label} {required && <span className="text-turquoise">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(fieldBase, error ? "border-rose-400" : "border-slate-300")}
      />
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1 text-xs text-rose-500">
      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
      {children}
    </p>
  );
}
