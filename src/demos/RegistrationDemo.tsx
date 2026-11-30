import { useRef, useState } from "react";

type Lang = "en" | "es";

const copy = {
  en: {
    langName: "English",
    title: "Check your registration",
    steps: ["Language", "Name", "ZIP", "Review"],
    next: "Continue",
    back: "Back",
    first: "First name",
    last: "Last name",
    zip: "ZIP code",
    language: "Language",
    review: "Review",
    done: "This is a demo. Nothing is submitted.",
    restart: "Start over",
    needName: "Enter a first and last name.",
    needZip: "Enter a 5-digit ZIP code.",
  },
  es: {
    langName: "Español",
    title: "Revisa tu registro",
    steps: ["Idioma", "Nombre", "Código postal", "Revisión"],
    next: "Continuar",
    back: "Atrás",
    first: "Nombre",
    last: "Apellido",
    zip: "Código postal",
    language: "Idioma",
    review: "Revisión",
    done: "Esto es una demostración. No se envía nada.",
    restart: "Empezar de nuevo",
    needName: "Escribe nombre y apellido.",
    needZip: "Escribe un código postal de 5 dígitos.",
  },
} as const;

export function RegistrationDemo() {
  const [lang, setLang] = useState<Lang>("en");
  const [step, setStep] = useState(0);
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [zip, setZip] = useState("");
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const t = copy[lang];

  function go(next: number) {
    setError("");
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function forward() {
    if (step === 1 && (first.trim().length < 1 || last.trim().length < 1)) {
      setError(t.needName);
      return;
    }
    if (step === 2 && !/^\d{5}$/.test(zip)) {
      setError(t.needZip);
      return;
    }
    go(step + 1);
  }

  return (
    <div className="reg">
      <p className="demo-kicker">{t.title}</p>
      <ol className="reg-steps" aria-label={t.title}>
        {t.steps.map((label, index) => (
          <li key={label} aria-current={index === step ? "step" : undefined}>
            <span>{index + 1}</span>
            {label}
          </li>
        ))}
      </ol>
      <h3 ref={heading} tabIndex={-1}>
        {step < 4 ? t.steps[step] : t.done}
      </h3>

      {step === 0 ? (
        <div className="reg-choice" role="radiogroup" aria-label={t.language}>
          {(["en", "es"] as const).map((code) => (
            <button
              key={code}
              type="button"
              role="radio"
              aria-checked={lang === code}
              onClick={() => setLang(code)}
            >
              {copy[code].langName}
            </button>
          ))}
        </div>
      ) : null}

      {step === 1 ? (
        <div className="reg-fields">
          <label>
            {t.first}
            <input value={first} onChange={(event) => setFirst(event.target.value)} autoComplete="given-name" />
          </label>
          <label>
            {t.last}
            <input value={last} onChange={(event) => setLast(event.target.value)} autoComplete="family-name" />
          </label>
        </div>
      ) : null}

      {step === 2 ? (
        <label className="reg-fields">
          {t.zip}
          <input
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            value={zip}
            onChange={(event) => setZip(event.target.value.replace(/\D/g, "").slice(0, 5))}
          />
        </label>
      ) : null}

      {step === 3 ? (
        <dl className="reg-review">
          <div>
            <dt>{t.language}</dt>
            <dd>{t.langName}</dd>
          </div>
          <div>
            <dt>{t.first}</dt>
            <dd>{first}</dd>
          </div>
          <div>
            <dt>{t.last}</dt>
            <dd>{last}</dd>
          </div>
          <div>
            <dt>{t.zip}</dt>
            <dd>{zip}</dd>
          </div>
        </dl>
      ) : null}

      {step === 4 ? <p className="reg-done">{t.done}</p> : null}

      <p className="reg-error" role="alert">
        {error}
      </p>
      <div className="reg-actions">
        {step > 0 && step < 4 ? (
          <button type="button" className="ghost" onClick={() => go(step - 1)}>
            {t.back}
          </button>
        ) : null}
        {step < 3 ? (
          <button type="button" onClick={forward}>
            {t.next}
          </button>
        ) : null}
        {step === 3 ? (
          <button type="button" onClick={() => go(4)}>
            {t.review}
          </button>
        ) : null}
        {step === 4 ? (
          <button
            type="button"
            onClick={() => {
              setFirst("");
              setLast("");
              setZip("");
              go(0);
            }}
          >
            {t.restart}
          </button>
        ) : null}
      </div>
    </div>
  );
}
