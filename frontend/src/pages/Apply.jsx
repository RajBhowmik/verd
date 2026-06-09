import { useState } from "react";
import { Link } from "react-router-dom";
import Nav from "../components/Nav.jsx";
import Footer from "../components/Footer.jsx";
import Icon from "../components/Icon.jsx";
import { submitApplication } from "../services/api.js";

const steps = [
  {
    title: "About your brand",
    fields: [
      { name: "brandName", label: "Brand name", type: "text", required: true },
      { name: "founderName", label: "Founder name", type: "text", required: true },
    ],
  },
  {
    title: "How to reach you",
    fields: [{ name: "email", label: "Email", type: "email", required: true }],
  },
  {
    title: "Qualifying details",
    fields: [
      { name: "heroSku", label: "Your hero SKU", type: "text", required: false },
      {
        name: "monthlyRevenue",
        label: "Approximate monthly revenue",
        type: "select",
        options: ["Pre-revenue", "Under $10k", "$10k–$50k", "$50k–$200k", "$200k+"],
        required: false,
      },
    ],
  },
];

export default function Apply() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    brandName: "",
    founderName: "",
    email: "",
    heroSku: "",
    monthlyRevenue: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [serverErr, setServerErr] = useState("");

  const current = steps[step];
  const progress = Math.round(((step + (done ? 1 : 0)) / steps.length) * 100);

  function validate() {
    const e = {};
    for (const f of current.fields) {
      if (f.required && !form[f.name].trim()) {
        e[f.name] = `${f.label} is required.`;
      }
      if (f.name === "email" && form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        e.email = "Enter a valid email address.";
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function next() {
    if (!validate()) return;
    if (step < steps.length - 1) {
      setStep(step + 1);
      return;
    }
    setSubmitting(true);
    setServerErr("");
    try {
      await submitApplication(form);
      setDone(true);
    } catch (err) {
      setServerErr(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Nav />
      <div className="mx-auto grid max-w-[1100px] gap-10 px-5 py-12 md:grid-cols-2 md:py-16">
        <aside className="md:pr-6">
          <span className="pill">Brand application</span>
          <h1 className="display mt-4 text-3xl sm:text-4xl">Apply to the Verdé shelf</h1>
          <p className="mt-4 leading-relaxed text-[color:var(--text-2)]">
            We curate for independent clean-beauty brands with a validated hero SKU.
            No slotting fees, no minimums — $299/mo platform fee and a 12% revenue share.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            {["Editorial storefront placement", "Sell-through analytics", "Quarterly trend report"].map((t) => (
              <li key={t} className="flex gap-3">
                <Icon name="ph:check-circle" width={18} style={{ color: "var(--brand)" }} className="mt-0.5 shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </aside>

        <div>
          {!done ? (
            <div className="card">
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs text-[color:var(--text-2)]">
                  <span>Step {step + 1} of {steps.length}</span>
                  <span className="tabular-nums">{progress}%</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full" style={{ background: "var(--surface-2)" }}>
                  <div
                    className="h-full rounded-full transition-[width] duration-[var(--dur-base)]"
                    style={{ width: `${progress}%`, background: "var(--brand)" }}
                  />
                </div>
              </div>

              <h2 className="display text-2xl">{current.title}</h2>
              <div className="mt-5 space-y-5">
                {current.fields.map((f) => (
                  <div key={f.name}>
                    <label className="block text-sm font-medium" htmlFor={f.name}>
                      {f.label} {f.required && <span style={{ color: "var(--accent-600)" }}>*</span>}
                    </label>
                    {f.type === "select" ? (
                      <select
                        id={f.name}
                        className="input mt-2"
                        value={form[f.name]}
                        onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                      >
                        <option value="">Select…</option>
                        {f.options.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={f.name}
                        type={f.type}
                        className="input mt-2"
                        value={form[f.name]}
                        onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                        aria-invalid={!!errors[f.name]}
                      />
                    )}
                    {errors[f.name] && (
                      <p className="mt-1.5 text-sm" style={{ color: "var(--accent-600)" }}>{errors[f.name]}</p>
                    )}
                  </div>
                ))}
              </div>

              {serverErr && (
                <p className="mt-4 text-sm" style={{ color: "var(--accent-600)" }}>{serverErr}</p>
              )}

              <div className="mt-7 flex items-center justify-between">
                <button
                  className="text-sm text-[color:var(--text-2)] hover:text-[color:var(--text-1)] disabled:opacity-40"
                  onClick={() => setStep(Math.max(0, step - 1))}
                  disabled={step === 0}
                >
                  ← Back
                </button>
                <button className="btn-cta" onClick={next} disabled={submitting}>
                  {submitting ? (
                    <>
                      <Icon name="ph:circle-notch" width={16} className="animate-spin-slow" />
                      Submitting…
                    </>
                  ) : step === steps.length - 1 ? (
                    "Submit application"
                  ) : (
                    "Continue"
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="card text-center">
              <span
                className="mx-auto grid h-14 w-14 place-items-center rounded-full"
                style={{ background: "var(--brand-soft)", color: "var(--brand)" }}
              >
                <Icon name="ph:check" width={28} />
              </span>
              <h2 className="display mt-5 text-2xl">Application received</h2>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-2)]">
                Thanks, {form.founderName.split(" ")[0] || "founder"}. Our curation team
                reviews new brands weekly — we'll reach out at {form.email}.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <Link to="/" className="btn-secondary">Back to home</Link>
                <Link to="/shop" className="btn-primary">Explore the edit</Link>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}