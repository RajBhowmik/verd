import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Nav from "../components/Nav.jsx";
import Footer from "../components/Footer.jsx";
import Icon from "../components/Icon.jsx";
import StatCounter from "../components/StatCounter.jsx";
import { useReveal } from "../hooks/useReveal.js";

function Hero() {
  return (
    <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
      <div>
        <span className="pill">No slotting fees · No minimums</span>
        <h1 className="display mt-5 text-4xl leading-[1.05] sm:text-5xl md:text-6xl" style={{ overflowWrap: "anywhere" }}>
          The retail launchpad clean-beauty founders graduate from
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-[color:var(--text-2)]">
          Verdé gives independent brands their first credible shelf — an editorial
          storefront, real sell-through analytics, and first-party consumer data.
          Earn your way into Sephora, on your terms.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/apply" className="btn-cta">
            <Icon name="ph:leaf" width={18} />
            Apply as a brand
          </Link>
          <Link to="/shop" className="btn-secondary">
            Shop the edit
          </Link>
        </div>
      </div>

      <figure className="hairline aspect-[4/5] overflow-hidden rounded-[var(--radius)] bg-[color:var(--surface-2)]">
        <img
          data--img
          data-desc="Muted botanical still life — clean-beauty serum bottles among dried herbs on a linen surface, soft daylight"
          alt="Muted botanical still life of clean-beauty products among dried herbs"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[var(--dur-slow)] ease-[var(--ease-hover)] hover:scale-105"
          src="https://picsum.photos/seed/verde-hero-botanical/1000/1250"
        />
      </figure>
    </section>
  );
}

function Problem() {
  return (
    <section className="reveal mx-auto max-w-[1200px] px-5 py-16">
      <div className="hairline-t pt-10">
        <h2 className="display max-w-2xl text-3xl sm:text-4xl">
          Prestige retail was built to keep new brands out
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="card">
            <span className="pill" style={{ color: "var(--text-2)" }}>The wall</span>
            <ul className="mt-4 space-y-4 text-[color:var(--text-1)]">
              {[
                "Sephora, Ulta and Credo route through brokers and buying committees.",
                "Slotting fees and case minimums demand capital you'd rather spend on formulation.",
                "Even a validated hero SKU stalls without shelf data to prove demand.",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Icon name="ph:x-circle" width={20} className="mt-0.5 shrink-0 text-[color:var(--text-2)]" />
                  <span className="text-sm leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card" style={{ borderColor: "var(--brand)" }}>
            <span className="pill" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}>
              Where you are
            </span>
            <ul className="mt-4 space-y-4">
              {[
                "You have a hero product customers reorder — and no shelf to sell it from.",
                "You can prove the story but not the sell-through.",
                "You need a credible first placement that travels into the next pitch.",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Icon name="ph:check-circle" width={20} className="mt-0.5 shrink-0" style={{ color: "var(--brand)" }} />
                  <span className="text-sm leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const solutionCards = [
  {
    icon: "ph:books",
    title: "Curated editorial storefront",
    body: "A magazine-grade shelf where your founder story sits beside the product — not buried under a commodity grid.",
  },
  {
    icon: "ph:chart-line-up",
    title: "Real-time sell-through",
    body: "Units sold, repeat-purchase rate and cart abandonment by skin type — the proof a buyer actually asks for.",
  },
  {
    icon: "ph:compass-tool",
    title: "Quarterly trend signals",
    body: "Quiz responses plus purchase data, distilled into a report you can put in front of your next retail partner.",
  },
];

function Solution() {
  return (
    <section className="reveal mx-auto max-w-[1200px] px-5 py-16">
      <div className="max-w-2xl">
        <h2 className="display text-3xl sm:text-4xl">An omnichannel shelf with a data flywheel</h2>
        <p className="mt-4 text-[color:var(--text-2)]">
          The skin quiz feeds personalization, personalization drives sell-through,
          and sell-through becomes the first-party signal you carry into the room.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {solutionCards.map((c, i) => (
          <div key={c.title} className="card hover-lift" style={{ transitionDelay: `${i * 60}ms` }}>
            <span
              className="grid h-11 w-11 place-items-center rounded-[var(--radius)]"
              style={{ background: "var(--surface-2)", color: "var(--brand)" }}
            >
              <Icon name={c.icon} width={22} />
            </span>
            <h3 className="display mt-4 text-xl">{c.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-2)]">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function QuizFeature() {
  const samples = [
    { q: "How does your skin feel by midday?", a: ["Tight or flaky", "Shiny T-zone", "Oily center, dry edges"] },
    { q: "What would you most like to change?", a: ["Lasting hydration", "A stronger barrier", "Fewer breakouts"] },
  ];
  const [step, setStep] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => setStep((s) => (s + 1) % samples.length), 3200);
    return () => clearInterval(t);
  }, []);
  const cur = samples[step];

  return (
    <section className="reveal mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-16 md:grid-cols-2">
      <div>
        <h2 className="display text-3xl sm:text-4xl">The skin quiz is the hook — and the engine</h2>
        <p className="mt-4 text-[color:var(--text-2)]">
          Shoppers get a genuinely personalized shop. You get first-party preference
          data — skin type, concern, routine depth — attached to every conversion.
        </p>
        <Link to="/quiz" className="btn-primary mt-6">
          Find your match
          <Icon name="ph:arrow-right" width={18} />
        </Link>
      </div>
      <div className="card hover-lift">
        <div className="flex items-center justify-between">
          <span className="pill">Question {step + 1} of {samples.length}</span>
          <span className="text-xs text-[color:var(--text-2)]">Preview</span>
        </div>
        <h3 className="display mt-4 text-2xl transition-opacity duration-[var(--dur-base)]">{cur.q}</h3>
        <div className="mt-5 space-y-3">
          {cur.a.map((opt) => (
            <div
              key={opt}
              className="hairline flex items-center gap-3 rounded-[var(--radius)] px-4 py-3 text-sm"
            >
              <span
                className="grid h-5 w-5 place-items-center rounded-full"
                style={{ border: "1px solid var(--hairline-strong)" }}
              />
              {opt}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    name: "Mara Okafor",
    role: "Founder, Evergreen Botanics",
    quote:
      "Verdé gave us a real shelf before any of the big retailers would take a meeting. The sell-through report did the talking for us.",
  },
  {
    name: "Devon Hale",
    role: "Founder, North Meridian",
    quote:
      "Seeing repeat-purchase rate by skin type changed how we reformulated. That's data we never had selling DTC alone.",
  },
  {
    name: "Priya Nair",
    role: "Founder, Wild Yarrow",
    quote:
      "The pop-up playbook turned a weekend in SoHo into our first buyer introduction. No slotting fee in sight.",
  },
];

function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  return (
    <section className="reveal mx-auto max-w-[1200px] px-5 py-16">
      <div className="hairline-t grid gap-10 pt-12 md:grid-cols-[1fr_0.7fr]">
        <div>
          <h2 className="display text-3xl sm:text-4xl">Founders, in their words</h2>
          <figure className="card mt-8">
            <Icon name="ph:quotes" width={28} style={{ color: "var(--accent)" }} />
            <blockquote className="mt-3 text-lg leading-relaxed">{t.quote}</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <img
                data--img
                src={`https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(t.name)}`}
                alt={t.name}
                className="h-11 w-11 rounded-full"
              />
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-[color:var(--text-2)]">{t.role}</div>
              </div>
            </figcaption>
            <div className="mt-5 flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Show testimonial ${idx + 1}`}
                  onClick={() => setI(idx)}
                  className="h-2 rounded-full transition-all"
                  style={{
                    width: idx === i ? 22 : 8,
                    background: idx === i ? "var(--brand)" : "var(--hairline-strong)",
                  }}
                />
              ))}
            </div>
          </figure>
        </div>

        <div className="grid content-center gap-8">
          <StatCounter value={42} label="Independent brands placed" />
          <StatCounter value={38} suffix="%" label="Average sell-through, first quarter" />
          <StatCounter value={1.9} decimals={1} suffix="x" label="Repeat-purchase lift vs DTC" />
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="reveal mx-auto max-w-[1200px] px-5 py-16">
      <div className="mx-auto max-w-xl">
        <h2 className="display text-center text-3xl sm:text-4xl">Transparent economics</h2>
        <p className="mt-3 text-center text-[color:var(--text-2)]">
          One platform fee, one revenue share. No slotting fees, no minimums.
        </p>
        <div className="card mt-8">
          <div className="flex items-baseline gap-2">
            <span className="display text-5xl tabular-nums">$299</span>
            <span className="text-[color:var(--text-2)]">/ month platform fee</span>
          </div>
          <ul className="mt-6 space-y-3">
            {[
              "12% revenue share on what you sell — nothing more",
              "$500 flat per pop-up event, POS included",
              "No slotting fees · No volume minimums",
              "Sell-through dashboard + quarterly trend report included",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-sm">
                <Icon name="ph:check" width={18} style={{ color: "var(--brand)" }} className="mt-0.5 shrink-0" />
                {t}
              </li>
            ))}
          </ul>
          <Link to="/apply" className="btn-cta mt-7 w-full">
            Apply as a brand
          </Link>
        </div>
      </div>
    </section>
  );
}

function CTABanner() {
  return (
    <section className="reveal mx-auto max-w-[1200px] px-5 pb-8 pt-16">
      <div
        className="rounded-[var(--radius)] px-8 py-14 text-center"
        style={{ background: "var(--brand)" }}
      >
        <h2 className="display text-3xl text-white sm:text-4xl">Earn your way into Sephora</h2>
        <p className="mx-auto mt-3 max-w-md text-white/80">
          Bring your hero SKU. Leave with a shelf, the data, and the story that opens the next door.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/apply" className="btn-cta">
            Apply as a brand
          </Link>
          <Link
            to="/quiz"
            className="inline-flex items-center justify-center gap-2 rounded-[calc(var(--radius)-0.15rem)] px-5 py-2.5 font-medium text-white underline-offset-4 hover:underline"
          >
            Take the skin quiz
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Landing() {
  useReveal([]);
  return (
    <>
      <Nav />
      <Hero />
      <Problem />
      <Solution />
      <QuizFeature />
      <Testimonials />
      <Pricing />
      <CTABanner />
      <Footer />
    </>
  );
}