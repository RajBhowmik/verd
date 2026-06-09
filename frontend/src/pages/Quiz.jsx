import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Nav from "../components/Nav.jsx";
import Icon from "../components/Icon.jsx";
import { SkeletonCard } from "../components/Skeleton.jsx";
import { getQuizQuestions, submitQuiz } from "../services/api.js";

const optionIcons = {
  dry: "ph:drop-half",
  oily: "ph:sun",
  combination: "ph:circle-half",
  sensitive: "ph:heart-half",
  normal: "ph:smiley",
  hydration: "ph:drop",
  barrier: "ph:shield-check",
  acne: "ph:sparkle",
  texture: "ph:waves",
  redness: "ph:flame",
  dullness: "ph:star",
  minimal: "ph:number-circle-two",
  moderate: "ph:number-circle-five",
  devoted: "ph:number-circle-nine",
  tolerant: "ph:thumbs-up",
  cautious: "ph:hand-palm",
  reactive: "ph:warning",
};

export default function Quiz() {
  const [questions, setQuestions] = useState(null);
  const [loadErr, setLoadErr] = useState("");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [email, setEmail] = useState("");
  const [emailErr, setEmailErr] = useState("");
  const [phase, setPhase] = useState("questions"); // questions | email | loading | results
  const [result, setResult] = useState(null);
  const [submitErr, setSubmitErr] = useState("");

  useEffect(() => {
    getQuizQuestions()
      .then(setQuestions)
      .catch((e) => setLoadErr(e.message));
  }, []);

  const total = questions ? questions.length : 0;
  const progress =
    phase === "results"
      ? 100
      : phase === "email"
      ? Math.round((total / (total + 1)) * 100)
      : Math.round((step / (total + 1)) * 100);

  function choose(qid, value) {
    const next = { ...answers, [qid]: value };
    setAnswers(next);
    if (step < total - 1) {
      setStep(step + 1);
    } else {
      setPhase("email");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setEmailErr("");
    setSubmitErr("");
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setEmailErr("Enter a valid email so we can save your match.");
      return;
    }
    setPhase("loading");
    try {
      const res = await submitQuiz({ email, answers });
      setResult(res);
      setPhase("results");
    } catch (err) {
      setSubmitErr(err.message);
      setPhase("email");
    }
  }

  return (
    <>
      <Nav />
      <div className="mx-auto max-w-2xl px-5 py-12">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs text-[color:var(--text-2)]">
            <span>Skin diagnostic</span>
            <span className="tabular-nums">{progress}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full" style={{ background: "var(--surface-2)" }}>
            <div
              className="h-full rounded-full transition-[width] duration-[var(--dur-base)] ease-[var(--ease-hover)]"
              style={{ width: `${progress}%`, background: "var(--brand)" }}
            />
          </div>
        </div>

        {loadErr && (
          <div className="card" role="alert">
            <p className="text-sm" style={{ color: "var(--accent-600)" }}>{loadErr}</p>
          </div>
        )}

        {!questions && !loadErr && (
          <div className="card space-y-4">
            <div className="shimmer h-6 w-2/3 rounded" />
            <div className="shimmer h-12 w-full rounded" />
            <div className="shimmer h-12 w-full rounded" />
          </div>
        )}

        {questions && phase === "questions" && (
          <div className="card">
            <span className="pill">Question {step + 1} of {total}</span>
            <h1 className="display mt-4 text-2xl sm:text-3xl">{questions[step].prompt}</h1>
            <div className="mt-6 grid gap-3">
              {questions[step].options.map((o) => (
                <button
                  key={o.value}
                  onClick={() => choose(questions[step].id, o.value)}
                  className="hairline group flex items-center gap-4 rounded-[var(--radius)] px-4 py-4 text-left transition-colors hover:border-[color:var(--brand)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--brand)]"
                >
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-[var(--radius)]"
                    style={{ background: "var(--surface-2)", color: "var(--brand)" }}
                  >
                    <Icon name={optionIcons[o.value] || "ph:circle"} width={20} />
                  </span>
                  <span className="font-medium">{o.label}</span>
                  <Icon
                    name="ph:arrow-right"
                    width={18}
                    className="ml-auto text-[color:var(--text-2)] opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </button>
              ))}
            </div>
            {step > 0 && (
              <button
                className="mt-5 text-sm text-[color:var(--text-2)] hover:text-[color:var(--text-1)]"
                onClick={() => setStep(step - 1)}
              >
                ← Back
              </button>
            )}
          </div>
        )}

        {phase === "email" && (
          <form className="card" onSubmit={handleSubmit}>
            <span className="pill">Almost there</span>
            <h1 className="display mt-4 text-2xl sm:text-3xl">Where should we send your match?</h1>
            <p className="mt-2 text-sm text-[color:var(--text-2)]">
              We'll save your personalized edit and keep it tied to your skin profile.
            </p>
            <label className="mt-6 block text-sm font-medium" htmlFor="quiz-email">
              Email
            </label>
            <input
              id="quiz-email"
              type="email"
              className="input mt-2"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!emailErr}
            />
            {emailErr && (
              <p className="mt-2 text-sm" style={{ color: "var(--accent-600)" }}>{emailErr}</p>
            )}
            {submitErr && (
              <p className="mt-2 text-sm" style={{ color: "var(--accent-600)" }}>{submitErr}</p>
            )}
            <div className="mt-6 flex items-center gap-3">
              <button type="submit" className="btn-cta">Reveal my match</button>
              <button
                type="button"
                className="text-sm text-[color:var(--text-2)] hover:text-[color:var(--text-1)]"
                onClick={() => setPhase("questions")}
              >
                ← Back
              </button>
            </div>
          </form>
        )}

        {phase === "loading" && (
          <div>
            <h1 className="display text-2xl">Composing your edit…</h1>
            <p className="mt-2 text-sm text-[color:var(--text-2)]">Matching brands to your skin profile.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <SkeletonCard />
              <SkeletonCard />
            </div>
          </div>
        )}

        {phase === "results" && result && (
          <div>
            <div className="card" style={{ borderColor: "var(--brand)" }}>
              <span className="pill" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}>
                Your skin profile
              </span>
              <h1 className="display mt-4 text-2xl capitalize sm:text-3xl">
                {result.skinType} skin · {result.concern}
              </h1>
              <p className="mt-2 text-sm text-[color:var(--text-2)]">
                {result.matches.length} clean-beauty products matched to you.
              </p>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {result.matches.map((p) => (
                <article key={p.id} className="card !p-0 overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden bg-[color:var(--surface-2)]">
                    <img
                      data--img
                      data-desc={`Clean-beauty product photo for ${p.name}`}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                      src={`https://picsum.photos/seed/${encodeURIComponent(p.imageSeed)}/600/450`}
                    />
                  </div>
                  <div className="p-5">
                    <span className="pill" style={{ background: "var(--accent-soft)", color: "var(--accent-600)" }}>
                      Matched to your skin
                    </span>
                    <h3 className="display mt-3 text-lg">{p.name}</h3>
                    <p className="text-sm text-[color:var(--text-2)]">{p.brand?.name}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-semibold tabular-nums">${p.price.toFixed(0)}</span>
                      <Link to={`/shop`} className="text-sm font-medium" style={{ color: "var(--brand)" }}>
                        Shop →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <Link to="/shop" className="btn-primary mt-8">
              Browse the full edit
              <Icon name="ph:arrow-right" width={18} />
            </Link>
          </div>
        )}
      </div>
    </>
  );
}