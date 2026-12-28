"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useFormStatus } from "react-dom";
import { submitContactForm, type ContactFormState } from "@/app/actions/contact";
import { applicationChecks, type CheckedField } from "@/lib/application-checks";
import type { FormsConfig, Settings } from "@/lib/cms/documents";
import { WhatsAppIcon } from "@/lib/icons";
import { VACANCY_PARAM } from "@/lib/vacancy-link";
import { readVisitSource } from "@/lib/visit-source";
import { telHref, whatsappHref } from "@/lib/whatsapp";
import { buttons, textIcon } from "./buttons";

const initialState: ContactFormState = { status: "idle", message: "" };

function SubmitButton({ label, sending }: { label: string; sending: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={`${buttons.go} w-full disabled:cursor-not-allowed disabled:opacity-60`}>
      {pending ? sending : label}
    </button>
  );
}

type FieldId = "name" | "phone" | "email" | "city" | "availability" | "vacancy" | "message";

function Field({ id, label, error, children }: { id: FieldId; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-base/6 text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

// Enter moves on to the next field (the phone keyboard labels the key "next") instead of sending a
// half-filled form; the button sends it.
function focusNextField(e: KeyboardEvent<HTMLFormElement>) {
  const field = e.target;
  if (e.key !== "Enter" || e.nativeEvent.isComposing || !(field instanceof HTMLInputElement) || field.type === "radio") return;
  const fields = Array.from(e.currentTarget.elements).filter(
    (el): el is HTMLElement =>
      (el instanceof HTMLInputElement && el.type !== "hidden" && el.tabIndex >= 0) || el instanceof HTMLTextAreaElement,
  );
  const next = fields[fields.indexOf(field) + 1];
  if (!next) return;
  e.preventDefault();
  next.focus();
}

/** What takes the place of the form after sending is a lot shorter, so the visitor is taken to its heading. */
function ResultHeading({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <p ref={ref} tabIndex={-1} className="head-2 outline-none!">
      {children}
    </p>
  );
}

/** The details someone filled in as a ready message, for when the website itself cannot deliver the application. */
function Handoff({ values, vacancy, source, contact }: { values: NonNullable<ContactFormState["values"]>; vacancy: string; source: string; contact: Settings["contact"] }) {
  const text = [
    "Hoi! Ik wil graag solliciteren.",
    "",
    `Naam: ${values.name}`,
    `Telefoon: ${values.phone}`,
    `E-mail: ${values.email}`,
    `Woonplaats: ${values.city}`,
    values.availability && `Beschikbaar: ${values.availability}`,
    vacancy && `Vacature: ${vacancy}`,
    values.message && `\n${values.message}`,
  ]
    // An empty line separates the greeting from the details; optional details that were left out are dropped.
    .filter((line, i) => i === 1 || Boolean(line))
    .join("\n");
  const whatsapp = whatsappHref(contact.whatsapp, text);
  const mail = contact.email
    ? `mailto:${contact.email}?subject=${encodeURIComponent(`Sollicitatie: ${values.name} (${values.city})`)}&body=${encodeURIComponent(source ? `${text}\n\nHerkomst: ${source}` : text)}`
    : null;
  const tel = telHref(contact.phone);
  return (
    <div className="py-6 text-center">
      <ResultHeading>Nog één tik</ResultHeading>
      <p className="mx-auto mt-3 max-w-sm text-(--soft)">
        Je gegevens staan klaar, maar zijn nog niet verstuurd. Stuur ze naar ons door, dan bellen we je binnen 24 uur.
      </p>
      <div className="mx-auto mt-7 flex max-w-sm flex-col gap-3">
        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={buttons.go}
          >
            <WhatsAppIcon className={textIcon} />
            Verstuur via WhatsApp
          </a>
        )}
        {mail && (
          <a href={mail} className={buttons.line}>
            Verstuur per e-mail
          </a>
        )}
        {tel && (
          <a href={tel} className={buttons.line}>
            Of bel ons: {contact.phone}
          </a>
        )}
      </div>
    </div>
  );
}

type ContactFormProps = {
  config: FormsConfig;
  whatsapp?: { href: string; label: string } | null;
  /** The published vacancies to choose from. */
  vacancies?: { slug: string; title: string }[];
  /** Where an application can go when the website cannot deliver it. */
  contact: Settings["contact"];
};

export default function ContactForm({ config, whatsapp = null, vacancies = [], contact }: ContactFormProps) {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const sourceRef = useRef<HTMLInputElement>(null);
  const vacancyRef = useRef<HTMLSelectElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  // Fields fixed since the last submit lose their error message right away (and get it back if they break again).
  const [fixed, setFixed] = useState<{ after: ContactFormState; fields: string[] }>({ after: state, fields: [] });
  const fixedFields = fixed.after === state ? fixed.fields : [];
  const errors: NonNullable<ContactFormState["fieldErrors"]> = Object.fromEntries(
    Object.entries(state.fieldErrors ?? {}).filter(([id]) => !fixedFields.includes(id)),
  );
  const v = state.values;
  const { labels, messages } = config;
  const options = config.availabilityOptions.filter(Boolean);
  const inputClasses =
    "h-13 w-full rounded-xl border border-stone-500 bg-paper px-4 text-[1.0625rem] placeholder:text-stone-500 focus:border-ink focus-visible:outline-offset-0! aria-[invalid=true]:border-red-700";
  const choiceClasses = `flex min-h-13 cursor-pointer items-center gap-3 rounded-xl border bg-paper px-4 py-2.5 has-checked:border-ink has-checked:bg-mist has-focus-visible:outline-3 has-focus-visible:outline-ink ${errors.availability ? "border-red-700" : "border-stone-500"}`;
  const invalid = (id: FieldId) => ({
    "aria-invalid": Boolean(errors[id as keyof typeof errors]),
    "aria-describedby": errors[id as keyof typeof errors] ? `${id}-error` : undefined,
  });

  const recheck = (e: FormEvent<HTMLFormElement>) => {
    const field = e.target as HTMLInputElement;
    const id = field.name;
    const shownErrors: Record<string, string | undefined> = state.fieldErrors ?? {};
    if (!shownErrors[id]) return;
    // Picking any availability option is enough; the other fields follow the same rules as the server.
    const ok = id in applicationChecks ? applicationChecks[id as CheckedField](field.value) : field.value !== "";
    setFixed((f) => {
      const fields = f.after === state ? f.fields.filter((x) => x !== id) : [];
      return { after: state, fields: ok ? [...fields, id] : fields };
    });
  };

  // Where the visitor came from (campaign or referring site), so applications can be traced back to a channel.
  useEffect(() => {
    if (sourceRef.current) sourceRef.current.value = readVisitSource();
  });

  // Someone who comes from a vacancy page (/solliciteren?vacature=promotor) has that vacancy filled in already.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get(VACANCY_PARAM);
    const select = vacancyRef.current;
    if (slug && select && !select.value && vacancies.some((o) => o.slug === slug)) select.value = slug;
  }, [vacancies]);

  // After a rejected submit, take the visitor to the first field that needs attention.
  useEffect(() => {
    if (state.status === "error") formRef.current?.querySelector<HTMLElement>("[aria-invalid='true'], [data-invalid] input")?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div role="status" className="py-10 text-center">
        <ResultHeading>{messages.successTitle}</ResultHeading>
        <p className="mx-auto mt-3 max-w-sm text-(--soft)">{state.message}</p>
        {whatsapp && (
          <a
            href={whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttons.line} mt-7`}
          >
            <WhatsAppIcon className={textIcon} />
            {whatsapp.label}
          </a>
        )}
      </div>
    );
  }

  if (state.status === "handoff" && v && (contact.whatsapp || contact.email || contact.phone)) {
    return <Handoff values={v} source={readVisitSource()} vacancy={vacancies.find((o) => o.slug === v.vacancy)?.title ?? ""} contact={contact} />;
  }

  return (
    <form ref={formRef} key={JSON.stringify(v ?? {})} action={formAction} onKeyDown={focusNextField} onChange={recheck} noValidate className="@container relative space-y-5">
      {/* Honeypot: hidden from people, filled in by naive bots. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={sourceRef} type="hidden" name="source" defaultValue="" />

      <div className="grid gap-5 @lg:grid-cols-2">
        <Field id="name" label={labels.name} error={errors.name}>
          <input
            id="name"
            name="name"
            defaultValue={v?.name}
            type="text"
            autoComplete="name"
            autoCapitalize="words"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="next"
            required
            maxLength={120}
            placeholder={labels.namePlaceholder}
            className={inputClasses}
            {...invalid("name")}
          />
        </Field>
        <Field id="phone" label={labels.phone} error={errors.phone}>
          <input
            id="phone"
            name="phone"
            defaultValue={v?.phone}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            required
            maxLength={20}
            placeholder={labels.phonePlaceholder}
            className={inputClasses}
            {...invalid("phone")}
          />
        </Field>
      </div>

      <div className="grid gap-5 @lg:grid-cols-2">
        <Field id="email" label={labels.email} error={errors.email}>
          <input
            id="email"
            name="email"
            defaultValue={v?.email}
            type="email"
            autoComplete="email"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="next"
            required
            maxLength={200}
            placeholder={labels.emailPlaceholder}
            className={inputClasses}
            {...invalid("email")}
          />
        </Field>
        <Field id="city" label={labels.city} error={errors.city}>
          <input
            id="city"
            name="city"
            defaultValue={v?.city}
            type="text"
            autoComplete="address-level2"
            autoCapitalize="words"
            enterKeyHint="next"
            required
            maxLength={80}
            placeholder={labels.cityPlaceholder}
            className={inputClasses}
            {...invalid("city")}
          />
        </Field>
      </div>

      {options.length > 0 && (
        // Radio buttons instead of a drop-down: with a handful of options one tap is enough, also on a phone.
        <fieldset className="min-w-0" data-invalid={errors.availability ? true : undefined} aria-describedby={errors.availability ? "availability-error" : undefined}>
          <legend className="mb-1.5 block font-semibold">{labels.availability}</legend>
          {labels.availabilityPlaceholder && <p className="-mt-1 mb-2.5 text-base/6 text-(--soft)">{labels.availabilityPlaceholder}</p>}
          <div className="grid gap-2.5 @lg:grid-cols-2">
            {options.map((o) => (
              <label key={o} className={choiceClasses}>
                <input type="radio" name="availability" value={o} defaultChecked={v?.availability === o} required className="peer sr-only" />
                <span aria-hidden="true" className="h-5 w-5 shrink-0 rounded-full border-2 border-stone-500 bg-paper peer-checked:border-[6px] peer-checked:border-ink" />
                {o}
              </label>
            ))}
          </div>
          {errors.availability && (
            <p id="availability-error" className="mt-1.5 text-base/6 text-red-700">
              {errors.availability}
            </p>
          )}
        </fieldset>
      )}

      {vacancies.length > 0 && labels.vacancy && (
        <Field id="vacancy" label={labels.vacancy}>
          <div className="relative">
            <select ref={vacancyRef} id="vacancy" name="vacancy" defaultValue={v?.vacancy ?? ""} className={`${inputClasses} cursor-pointer appearance-none pr-11 text-ellipsis`}>
              <option value="">{labels.vacancyNone || "Nog geen voorkeur"}</option>
              {vacancies.map((o) => (
                <option key={o.slug} value={o.slug}>
                  {o.title}
                </option>
              ))}
            </select>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </Field>
      )}

      <Field id="message" label={labels.message}>
        <textarea
          id="message"
          name="message"
          defaultValue={v?.message}
          rows={3}
          maxLength={2000}
          placeholder={labels.messagePlaceholder}
          className={`${inputClasses} h-auto resize-none py-3`}
        />
      </Field>

      <SubmitButton label={labels.submit} sending={labels.sending} />

      {config.privacyNote && (
        <div
          className="rich text-center text-base/6 text-(--soft) [&_a]:inline-block [&_a]:py-2"
          // Sanitised on save in the CMS; only basic formatting and safe links are possible.
          dangerouslySetInnerHTML={{ __html: config.privacyNote }}
        />
      )}

      {(state.status === "error" || state.status === "handoff") && (
        <p role="alert" className="text-center font-semibold text-red-700">
          {state.message}
        </p>
      )}
    </form>
  );
}
