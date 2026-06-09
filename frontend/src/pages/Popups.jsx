import { useEffect, useState } from "react";
import AppShell from "../components/AppShell.jsx";
import EmptyState from "../components/EmptyState.jsx";
import Icon from "../components/Icon.jsx";
import { listPopups, registerForPopup, myRegistrations } from "../services/api.js";

const checklist = [
  "Confirm your metro and event date",
  "Ship hero SKU inventory to the venue (we handle merchandising)",
  "Sync your catalog to the Verdé POS terminal",
  "Brief staff with your founder story card",
  "Review the event recap report afterwards",
];

export default function Popups() {
  const [events, setEvents] = useState(null);
  const [regs, setRegs] = useState([]);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [notice, setNotice] = useState("");

  async function load() {
    try {
      const [e, r] = await Promise.all([listPopups(), myRegistrations()]);
      setEvents(e);
      setRegs(r);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const registeredIds = new Set(regs.map((r) => r.eventId));

  async function register(id) {
    setBusyId(id);
    setError("");
    setNotice("");
    try {
      await registerForPopup(id);
      setNotice("You're booked. Check the playbook checklist below.");
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <AppShell
      title="Pop-up playbook"
      subtitle="Book a metro pop-up, sync the POS, and run the event from one checklist."
    >
      {error && (
        <div className="card mb-6" role="alert">
          <p className="text-sm" style={{ color: "var(--accent-600)" }}>{error}</p>
        </div>
      )}
      {notice && (
        <div className="card mb-6" style={{ borderColor: "var(--brand)" }} role="status">
          <p className="text-sm" style={{ color: "var(--brand)" }}>{notice}</p>
        </div>
      )}

      {!events && !error && (
        <div className="grid gap-5 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card">
              <div className="shimmer h-5 w-1/2 rounded" />
              <div className="shimmer mt-3 h-4 w-2/3 rounded" />
            </div>
          ))}
        </div>
      )}

      {events && events.length === 0 && (
        <EmptyState
          icon="ph:calendar-blank"
          title="No pop-ups scheduled yet"
          body="When Verdé opens dates in your target metros, you'll be able to book them here for a flat $500 — POS and merchandising included."
        />
      )}

      {events && events.length > 0 && (
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <section>
            <h2 className="display text-xl">Event calendar</h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {events.map((e) => {
                const booked = registeredIds.has(e.id);
                return (
                  <article key={e.id} className="card flex flex-col">
                    <div className="flex items-center justify-between">
                      <span className="pill">{e.metro}</span>
                      <POSBadge status={e.posStatus} />
                    </div>
                    <h3 className="display mt-3 text-lg">{e.venue}</h3>
                    <p className="mt-1 text-sm text-[color:var(--text-2)]">
                      {new Date(e.date).toLocaleDateString(undefined, {
                        weekday: "short",
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-semibold tabular-nums">${e.fee.toFixed(0)} flat</span>
                      {booked ? (
                        <span className="pill" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}>
                          <Icon name="ph:check" width={14} /> Registered
                        </span>
                      ) : (
                        <button
                          className="btn-cta !px-4 !py-2 text-sm"
                          onClick={() => register(e.id)}
                          disabled={busyId === e.id}
                        >
                          {busyId === e.id ? (
                            <>
                              <Icon name="ph:circle-notch" width={16} className="animate-spin-slow" />
                              Booking…
                            </>
                          ) : (
                            "Register"
                          )}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <aside className="space-y-6">
            <section className="card">
              <h2 className="display text-xl">Playbook checklist</h2>
              <ol className="mt-4 space-y-3">
                {checklist.map((step, i) => (
                  <li key={step} className="flex gap-3 text-sm">
                    <span
                      className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-semibold"
                      style={{ background: "var(--surface-2)", color: "var(--brand)" }}
                    >
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="card">
              <h2 className="display text-xl">POS integration</h2>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-2)]">
                Each event uses a Verdé-managed POS terminal. Status reflects whether
                the venue terminal is provisioned for your catalog.
              </p>
              <span className="pill mt-4" style={{ background: "var(--surface-2)" }}>
                Demo · status preview
              </span>
            </section>

            {regs.length > 0 && (
              <section className="card">
                <h2 className="display text-xl">Your bookings</h2>
                <ul className="mt-3 space-y-3 text-sm">
                  {regs.map((r) => (
                    <li key={r.id} className="flex items-center justify-between">
                      <span>{r.event?.metro}</span>
                      <span className="pill" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}>
                        {r.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>
        </div>
      )}
    </AppShell>
  );
}

function POSBadge({ status }) {
  const ready = status === "ready";
  return (
    <span
      className="pill"
      style={
        ready
          ? { background: "var(--brand-soft)", color: "var(--brand)" }
          : { background: "var(--accent-soft)", color: "var(--accent-600)" }
      }
    >
      <Icon name={ready ? "ph:check-circle" : "ph:clock"} width={14} />
      POS {ready ? "ready" : "pending"}
    </span>
  );
}