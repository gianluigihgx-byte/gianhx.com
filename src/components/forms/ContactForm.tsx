// The contact form on /contacto, rendered from the live Wix Forms schema (the owner edits the
// fields in the dashboard; nothing here names a field). Reading, rules, validation and the
// submit are the shipped store (useWixForm); this file is only the presentation, styled by
// /ghx/contact/contact.css. Wix's validation copy arrives in English and is shown in Spanish.
import { useEffect, useState } from "react";
import { useWixForm, FORM_ERROR, otherText, otherValue } from "../../hooks/forms/useWixForm";
import type { FormDto, FormFieldDto } from "../../wix/forms/types";

const ES: Record<string, string> = {
  "This field is required.": "Este campo es obligatorio.",
  "Enter an answer.": "Escribe una respuesta.",
  "Enter a first name.": "Escribe tu nombre.",
  "Enter a last name.": "Escribe tu apellido.",
  "Enter a company name.": "Escribe el nombre de tu empresa o proyecto.",
  "Enter a phone number.": "Escribe un número de teléfono.",
  "Enter a valid phone number.": "Escribe un teléfono válido, con código de país (por ejemplo, +503 7000 0000).",
  "Enter an email address like example@mysite.com.": "Escribe un correo como nombre@correo.com.",
  "Enter a web URL like https://www.example.com.": "Escribe un enlace como https://www.ejemplo.com.",
  "Enter a position or job title.": "Escribe tu cargo.",
  "Enter a number.": "Escribe un número.",
  "Enter a valid answer.": "Revisa este dato.",
  "Choose an option.": "Elige una opción.",
  "Choose a date.": "Elige una fecha.",
  "Enter a time.": "Elige una hora.",
  "Check the box to continue.": "Marca la casilla para continuar.",
  "The chosen value is not allowed.": "Esa opción ya no está disponible.",
  "Could not send the form. Please try again.": "No se pudo enviar. Inténtalo de nuevo.",
  "The spam check did not pass. Please try again.": "No pasó la verificación antispam. Inténtalo de nuevo.",
  "The form could not be loaded. Please try again.": "No se pudo cargar el formulario. Inténtalo de nuevo.",
  "Could not load the form.": "No se pudo cargar el formulario.",
  "This form is no longer accepting submissions.": "Este formulario ya no recibe solicitudes.",
};
// English pages show Wix's own (English) wording; Spanish pages get the translation above.
let LANG: "es" | "en" = "es";
const es = (msg?: string) => (msg ? (LANG === "en" ? msg : ES[msg] ?? msg) : "");
// The owner's field labels are Spanish in the dashboard. On the English page a known field shows its
// English label; any field added or renamed later falls back to the owner's own label.
const LABEL_EN: Record<string, string> = {
  nombre_ghx: "Your name", correo_ghx: "Email", telefono_ghx: "Your phone (optional)", empresa_ghx: "Company or project",
  servicio_ghx: "What do you need?", mensaje_ghx: "Tell me your idea or problem",
};
const SUBMIT_EN: Record<string, string> = { "Enviar mi proyecto": "Send my project" };
const UI = {
  es: { thanks: (n: string) => (n ? `¡Gracias, ${n}!` : "¡Recibido!"), done: "Tu mensaje ya está conmigo. Lo leo con calma y te contacto por el medio que dejaste.", again: "Enviar otro mensaje", loadingAria: "Cargando formulario", of: "de", back: "Atrás", sending: "Enviando…", send: "Enviar", next: "Continuar", required: " (obligatorio)", choose: "Elige una opción", other: "Este dato se completa por otro medio. Escríbeme por WhatsApp si lo necesitas." },
  en: { thanks: (n: string) => (n ? `Thank you, ${n}!` : "Received!"), done: "Your message is with me now. I'll read it carefully and get back to you through the channel you left.", again: "Send another message", loadingAria: "Loading form", of: "of", back: "Back", sending: "Sending…", send: "Send", next: "Continue", required: " (required)", choose: "Choose an option", other: "This detail is completed another way. Message me on WhatsApp if you need it." },
};

// Contact details (name, email, phone, company…) and short typed values sit two per row on wide
// screens; open questions and long answers take the full row. Decided by the field's kind, never its name.
const SHORT = new Set(["email", "phone", "url", "number", "date", "time"]);
const isShort = (f: FormFieldDto) => SHORT.has(f.control) || (f.control === "text" && f.identifier.startsWith("CONTACTS_"));

export default function ContactForm({ formId, initialForm, lang = "es" }: { formId: string; initialForm?: FormDto; lang?: "es" | "en" }) {
  LANG = lang;
  const u = UI[lang];
  const f = useWixForm(formId, { initialForm });
  const [sentName, setSentName] = useState("");
  useEffect(() => {
    if (f.outcome?.url) {
      if (f.outcome.newTab) window.open(f.outcome.url, "_blank", "noopener");
      else window.location.assign(f.outcome.url);
    }
  }, [f.outcome]);

  if (f.outcome) {
    const lines = (f.outcome.message ?? "").split("\n").filter(Boolean);
    return (
      <div className="cf-done" role="status" aria-live="polite">
        <img className="cf-done-gian" src="/ghx/about/gian-hoodie-360.webp" alt="" width="360" height="408" />
        <h3>{u.thanks(sentName)}</h3>
        {lines.length ? lines.map((l, i) => <p key={i}>{l}</p>) : <p>{u.done}</p>}
        <button type="button" className="cf-ghost" onClick={() => { setSentName(""); f.reset(); }}>{u.again}</button>
      </div>
    );
  }
  if (f.errors[FORM_ERROR] && !f.form) return <p className="cf-error-block" role="alert">{es(f.errors[FORM_ERROR])}</p>;
  if (!f.form) {
    return (
      <div className="cf-skeleton" aria-busy="true" aria-label={u.loadingAria}>
        <span /><span /><span /><span className="tall" /><span className="btn" />
      </div>
    );
  }
  if (f.closed) return <p className="cf-error-block">{f.form.disabledMessage || es("This form is no longer accepting submissions.")}</p>;

  const form = f.form;
  const step = form.steps[f.step] ?? form.steps[0];
  const last = f.step >= form.steps.length - 1;
  const fields = form.fields.filter((x) => !step || x.stepId === step.id);
  const mark = (req: boolean) =>
    !req || form.requiredIndicator === "NONE" ? null : <span className="cf-req" aria-hidden="true">{form.requiredIndicator === "TEXT" ? u.required : " *"}</span>;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    // When the owner's form has a first-name field (a contact-mapped kind), greet them by it.
    const first = form.fields.find((x) => x.identifier === "CONTACTS_FIRST_NAME");
    const name = first ? String(f.values[first.target] ?? "").trim().split(/\s+/)[0] : "";
    const ok = await f.submit(e);
    if (ok) setSentName(name);
  };

  return (
    <form className="cf" noValidate onSubmit={onSubmit}>
      {form.steps.length > 1 && step && (
        <p className="cf-step">{step.name} <span>{f.step + 1} {u.of} {form.steps.length}</span></p>
      )}
      <div className="cf-grid">
        {fields.map((field, i) => (
          <Field key={field.target} field={lang === "en" && LABEL_EN[field.target] ? { ...field, label: LABEL_EN[field.target] } : field} f={f} mark={mark} style={{ ["--i" as string]: i }} />
        ))}
      </div>
      {f.errors[FORM_ERROR] && <p className="cf-error-block" role="alert">{es(f.errors[FORM_ERROR])}</p>}
      <div className="cf-actions">
        {f.step > 0 && <button type="button" className="cf-ghost" onClick={f.previous}>{form.previousText || u.back}</button>}
        {last ? (
          <button type="submit" className="cf-submit" disabled={f.loading}>
            <span className="cf-submit-label">{f.loading ? u.sending : (lang === "en" ? SUBMIT_EN[form.submitText] ?? form.submitText : form.submitText) || u.send}</span>
            <span className="cf-submit-arrow" aria-hidden="true">↗</span>
          </button>
        ) : (
          <button type="button" className="cf-submit" onClick={() => f.next()}>{form.nextText || u.next}</button>
        )}
      </div>
    </form>
  );
}

type F = ReturnType<typeof useWixForm>;

function Field({ field, f, mark, style }: { field: FormFieldDto; f: F; mark: (r: boolean) => React.ReactNode; style: React.CSSProperties }) {
  const id = `cf-${field.target}`;
  const err = es(f.errors[field.target]);
  const wide = !isShort(field);
  const label = field.showLabel ? (
    <label className="cf-label" htmlFor={id}>{field.label}{mark(field.required)}</label>
  ) : null;
  const help = field.description ? <p className="cf-help">{field.description}</p> : null;
  const error = <p className="cf-err" id={`err-${field.target}`} aria-live="polite">{err}</p>;
  const common = { id, disabled: field.readOnly, "aria-label": field.showLabel ? undefined : field.label, placeholder: field.placeholder || undefined };
  const cls = `cf-field${wide ? " wide" : ""}${err ? " has-err" : ""}`;

  let control: React.ReactNode;
  switch (field.control) {
    case "textarea":
      control = <textarea className="cf-input" rows={5} {...common} {...f.bind(field.target)} />;
      break;
    case "text": case "email": case "url": case "phone": case "password": case "number": case "date": case "time": case "datetime": {
      const type = { text: "text", email: "email", url: "url", phone: "tel", password: "password", number: "number", date: "date", time: "time", datetime: "datetime-local" }[field.control];
      const auto = field.identifier === "CONTACTS_FIRST_NAME" ? "given-name" : field.identifier === "CONTACTS_EMAIL" ? "email" : field.identifier === "CONTACTS_PHONE" ? "tel" : field.identifier === "CONTACTS_COMPANY" ? "organization" : undefined;
      control = <input className="cf-input" type={type} autoComplete={auto} inputMode={field.control === "phone" ? "tel" : undefined} {...common} {...f.bind(field.target)} />;
      break;
    }
    case "select":
      control = (
        <select className="cf-input" {...common} {...f.bind(field.target)}>
          <option value="">{UI[LANG].choose}</option>
          {field.choices.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      );
      break;
    case "radio": {
      const v = String(f.values[field.target] ?? "");
      const other = field.otherOption ? otherText(field, v) : null;
      control = (
        <div className="cf-choices" role="radiogroup" aria-labelledby={`${id}-l`} aria-describedby={`err-${field.target}`}>
          {field.choices.map((c) => (
            <label key={c.value} className={`cf-chip${v === c.value ? " on" : ""}`}>
              <input type="radio" name={field.target} value={c.value} checked={v === c.value} disabled={field.readOnly}
                onChange={() => f.setValues((p) => ({ ...p, [field.target]: c.value }))} onBlur={() => f.validate(field.target)} />
              {c.label}
            </label>
          ))}
          {field.otherOption && (
            <label className={`cf-chip${other !== null ? " on" : ""}`}>
              <input type="radio" name={field.target} checked={other !== null} onChange={() => f.setValues((p) => ({ ...p, [field.target]: otherValue(field, "") }))} />
              {field.otherOption.label}
              {other !== null && <input className="cf-input cf-other" value={other} placeholder={field.otherOption.placeholder} onChange={(e) => f.setValues((p) => ({ ...p, [field.target]: otherValue(field, e.target.value) }))} />}
            </label>
          )}
        </div>
      );
      return (
        <div className={`${cls} wide`} style={style}>
          {field.showLabel && <span className="cf-label" id={`${id}-l`}>{field.label}{mark(field.required)}</span>}
          {control}{help}{error}
        </div>
      );
    }
    case "checkboxGroup": case "tags": {
      const arr = Array.isArray(f.values[field.target]) ? (f.values[field.target] as string[]) : [];
      control = (
        <div className="cf-choices" role="group" aria-labelledby={`${id}-l`} aria-describedby={`err-${field.target}`}>
          {field.choices.map((c) => {
            const on = arr.includes(c.value);
            return (
              <label key={c.value} className={`cf-chip${on ? " on" : ""}`}>
                <input type="checkbox" name={field.target} value={c.value} checked={on} disabled={field.readOnly}
                  onChange={() => f.setValues((p) => ({ ...p, [field.target]: on ? arr.filter((x) => x !== c.value) : [...arr, c.value] }))} onBlur={() => f.validate(field.target)} />
                {c.label}
              </label>
            );
          })}
        </div>
      );
      return (
        <div className={`${cls} wide`} style={style}>
          {field.showLabel && <span className="cf-label" id={`${id}-l`}>{field.label}{mark(field.required)}</span>}
          {control}{help}{error}
        </div>
      );
    }
    case "checkbox":
      return (
        <div className={`${cls} wide`} style={style}>
          <label className="cf-check">
            <input type="checkbox" id={id} name={field.target} checked={Boolean(f.values[field.target])} disabled={field.readOnly}
              aria-describedby={`err-${field.target}`} onChange={(e) => f.setValues((p) => ({ ...p, [field.target]: e.target.checked }))} onBlur={() => f.validate(field.target)} />
            <span>{field.label}{mark(field.required)}</span>
          </label>
          {help}{error}
        </div>
      );
    default:
      // Payment, appointment, file and other kinds need flows this page does not offer.
      control = <p className="cf-help">{UI[LANG].other}</p>;
  }
  return (
    <div className={cls} style={style}>
      {label}{control}{help}{error}
    </div>
  );
}
