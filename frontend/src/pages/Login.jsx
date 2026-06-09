import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Nav from "../components/Nav.jsx";
import Icon from "../components/Icon.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const dest = location.state?.from || "/dashboard";

  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (mode === "login") {
        await login(form.email, form.password);
      } else {
        await register({ ...form, role: "brand" });
      }
      navigate(dest, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Nav />
      <div className="mx-auto max-w-md px-5 py-16">
        <h1 className="display text-3xl">{mode === "login" ? "Brand sign in" : "Create your brand account"}</h1>
        <p className="mt-2 text-sm text-[color:var(--text-2)]">
          Access your sell-through dashboard, trend reports and pop-up bookings.
        </p>

        <div className="card mt-8">
          <div className="mb-5 flex rounded-[var(--radius)] border border-[color:var(--hairline)] p-1">
            {["login", "register"].map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setError("");
                }}
                className="flex-1 rounded-[calc(var(--radius)-0.2rem)] px-3 py-2 text-sm font-medium transition-colors"
                style={mode === m ? { background: "var(--brand)", color: "#fff" } : { color: "var(--text-2)" }}
              >
                {m === "login" ? "Sign in" : "Register"}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="block text-sm font-medium" htmlFor="name">Your name</label>
                <input
                  id="name"
                  className="input mt-2"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium" htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className="input mt-2"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium" htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                className="input mt-2"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                minLength={6}
              />
            </div>

            {error && (
              <p className="text-sm" style={{ color: "var(--accent-600)" }}>{error}</p>
            )}

            <button type="submit" className="btn-cta w-full" disabled={busy}>
              {busy ? (
                <>
                  <Icon name="ph:circle-notch" width={16} className="animate-spin-slow" />
                  Please wait…
                </>
              ) : mode === "login" ? (
                "Sign in"
              ) : (
                "Create account"
              )}
            </button>
          </form>

          {mode === "login" && (
            <p className="mt-4 text-center text-xs text-[color:var(--text-2)]">
              Demo account: founder@evergreenbotanics.com · demo1234
            </p>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-[color:var(--text-2)]">
          Not on Verdé yet? <Link to="/apply" className="font-medium" style={{ color: "var(--brand)" }}>Apply as a brand</Link>
        </p>
      </div>
    </>
  );
}