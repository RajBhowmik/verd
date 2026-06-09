import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="hairline-t mt-24">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="grid h-8 w-8 place-items-center rounded-[var(--radius)] text-sm font-bold text-white"
              style={{ background: "var(--brand)" }}
            >
              V
            </span>
            <span className="display text-xl">Verdé</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[color:var(--text-2)]">
            The retail launchpad clean-beauty founders graduate from. No slotting fees,
            no minimums — a credible first shelf and the data to earn the next one.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">For shoppers</h4>
          <ul className="mt-3 space-y-2 text-sm text-[color:var(--text-2)]">
            <li><Link to="/quiz" className="hover:text-[color:var(--text-1)]">Take the skin quiz</Link></li>
            <li><Link to="/shop" className="hover:text-[color:var(--text-1)]">Shop the edit</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">For brands</h4>
          <ul className="mt-3 space-y-2 text-sm text-[color:var(--text-2)]">
            <li><Link to="/apply" className="hover:text-[color:var(--text-1)]">Apply to Verdé</Link></li>
            <li><Link to="/dashboard" className="hover:text-[color:var(--text-1)]">Sell-through dashboard</Link></li>
            <li><Link to="/reports" className="hover:text-[color:var(--text-1)]">Trend-signal reports</Link></li>
            <li><Link to="/popups" className="hover:text-[color:var(--text-1)]">Pop-up playbook</Link></li>
          </ul>
        </div>
      </div>
      <div className="hairline-t">
        <div className="mx-auto max-w-[1200px] px-5 py-5 text-xs text-[color:var(--text-2)]">
          © {new Date().getFullYear()} Verdé. Clean-certified curation for independent beauty.
        </div>
      </div>
    </footer>
  );
}