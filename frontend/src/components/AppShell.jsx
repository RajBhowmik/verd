import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Icon from "./Icon.jsx";

const nav = [
  { to: "/dashboard", label: "Sell-through", icon: "ph:chart-line-up" },
  { to: "/reports", label: "Trend reports", icon: "ph:file-text" },
  { to: "/popups", label: "Pop-up playbook", icon: "ph:storefront" },
];

export default function AppShell({ title, subtitle, actions, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-[100dvh] md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      {/* Sidebar */}
      <aside className="hairline-b md:hairline-b-0 md:border-r md:border-[color:var(--hairline)]">
        <div className="flex items-center justify-between px-5 py-4">
          <Link to="/" className="flex items-center gap-2">
            <span
              className="grid h-8 w-8 place-items-center rounded-[var(--radius)] text-sm font-bold text-white"
              style={{ background: "var(--brand)" }}
            >
              V
            </span>
            <span className="display text-lg">Verdé</span>
          </Link>
          <button
            className="md:hidden btn-secondary !px-2.5 !py-1.5"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <Icon name="ph:list" width={18} />
          </button>
        </div>

        <nav className={`px-3 pb-4 ${open ? "block" : "hidden"} md:block`}>
          <p className="px-2 pb-2 pt-3 text-xs font-semibold uppercase tracking-wide text-[color:var(--text-2)]">
            Brand studio
          </p>
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `mb-1 flex items-center gap-3 rounded-[var(--radius)] px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[color:var(--surface-2)] text-[color:var(--brand)]"
                    : "text-[color:var(--text-2)] hover:bg-[color:var(--surface-2)] hover:text-[color:var(--text-1)]"
                }`
              }
            >
              <Icon name={n.icon} width={18} />
              {n.label}
            </NavLink>
          ))}

          <div className="hairline-t mt-4 px-2 pt-4">
            <p className="truncate text-sm font-medium">{user?.name}</p>
            <p className="truncate text-xs text-[color:var(--text-2)]">{user?.email}</p>
            <button
              className="btn-secondary mt-3 w-full !py-2 text-sm"
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              Sign out
            </button>
          </div>
        </nav>
      </aside>

      {/* Content */}
      <main className="min-w-0 px-5 py-8 md:px-10">
        <div className="mx-auto max-w-[1100px]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="display text-3xl">{title}</h1>
              {subtitle && (
                <p className="mt-1 text-sm text-[color:var(--text-2)]">{subtitle}</p>
              )}
            </div>
            {actions}
          </div>
          <div className="mt-8">{children}</div>
        </div>
      </main>
    </div>
  );
}