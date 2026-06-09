import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Icon from "./Icon.jsx";

const links = [
  { to: "/shop", label: "Shop the edit" },
  { to: "/quiz", label: "Skin quiz" },
  { to: "/dashboard", label: "Brands" },
];

export default function Nav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="glass-nav">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2">
          <span
            className="grid h-8 w-8 place-items-center rounded-[var(--radius)] text-sm font-bold text-white"
            style={{ background: "var(--brand)" }}
          >
            V
          </span>
          <span className="display text-xl" style={{ color: "var(--text-1)" }}>
            Verdé
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-[var(--radius)] px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? "text-[color:var(--brand)]" : "text-[color:var(--text-2)] hover:text-[color:var(--text-1)]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="hidden text-sm text-[color:var(--text-2)] sm:inline">
                {user.name}
              </span>
              <button
                className="btn-secondary !px-3 !py-2 text-sm"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                Sign out
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-secondary !px-3 !py-2 text-sm">
              Brand sign in
            </Link>
          )}
          <Link to="/apply" className="btn-cta !px-4 !py-2 text-sm">
            <Icon name="ph:leaf" width={16} />
            Apply
          </Link>
        </div>
      </div>
    </header>
  );
}