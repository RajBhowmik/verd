import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppShell from "../components/AppShell.jsx";
import EmptyState from "../components/EmptyState.jsx";
import RevenueChart from "../components/RevenueChart.jsx";
import Icon from "../components/Icon.jsx";
import { SkeletonStat } from "../components/Skeleton.jsx";
import { getDashboard } from "../services/api.js";

const ranges = [
  { id: "all", label: "All time" },
  { id: "90", label: "Last 90 days" },
  { id: "30", label: "Last 30 days" },
];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [range, setRange] = useState("all");

  useEffect(() => {
    getDashboard()
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  return (
    <AppShell
      title="Sell-through"
      subtitle="Your shelf performance on Verdé, in real time."
      actions={
        <div className="flex rounded-[var(--radius)] border border-[color:var(--hairline)] p-1">
          {ranges.map((r) => (
            <button
              key={r.id}
              onClick={() => setRange(r.id)}
              className="rounded-[calc(var(--radius)-0.2rem)] px-3 py-1.5 text-sm font-medium transition-colors"
              style={
                range === r.id
                  ? { background: "var(--brand)", color: "#fff" }
                  : { color: "var(--text-2)" }
              }
            >
              {r.label}
            </button>
          ))}
        </div>
      }
    >
      {error && (
        <div className="card" role="alert">
          <p className="text-sm" style={{ color: "var(--accent-600)" }}>{error}</p>
        </div>
      )}

      {!data && !error && (
        <div className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonStat key={i} />
            ))}
          </div>
          <div className="card">
            <div className="shimmer h-[220px] w-full rounded" />
          </div>
        </div>
      )}

      {data && !data.hasBrand && (
        <EmptyState
          icon="ph:plant"
          title="No sales yet — your shelf is being set up"
          body="Once your products go live on the Verdé storefront, units, repeat-purchase rate and abandonment will populate here."
          action={
            <Link to="/apply" className="btn-cta">
              Complete your brand profile
            </Link>
          }
        />
      )}

      {data && data.hasBrand && (
        <div className="space-y-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Units sold" value={data.stats.unitsSold.toLocaleString()} icon="ph:package" />
            <Stat label="Revenue" value={`$${data.stats.revenue.toLocaleString()}`} icon="ph:currency-circle-dollar" />
            <Stat label="Repeat-purchase rate" value={`${data.stats.repeatRate}%`} icon="ph:arrows-clockwise" />
            <Stat label="Cart abandonment" value={`${data.stats.abandonRate}%`} icon="ph:shopping-cart" />
          </div>

          <section className="card">
            <h2 className="display text-xl">Revenue share over time</h2>
            <p className="mt-1 text-sm text-[color:var(--text-2)]">
              Verdé retains 12%; the dashed line is your take-home.
            </p>
            <div className="mt-5">
              <RevenueChart series={data.revenueSeries} />
            </div>
          </section>

          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <section className="card !p-0 overflow-hidden">
              <div className="p-5">
                <h2 className="display text-xl">Sell-through by product</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] text-sm">
                  <thead>
                    <tr className="hairline-b text-left text-xs uppercase tracking-wide text-[color:var(--text-2)]">
                      <th className="px-5 py-3 font-semibold">Product</th>
                      <th className="px-5 py-3 text-right font-semibold">Units</th>
                      <th className="px-5 py-3 text-right font-semibold">Revenue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.sellThrough.map((row) => (
                      <tr
                        key={row.id}
                        className="hairline-b transition-colors hover:bg-[color:var(--surface-2)]"
                      >
                        <td className="px-5 py-3 font-medium">{row.name}</td>
                        <td className="px-5 py-3 text-right tabular-nums">{row.units}</td>
                        <td className="px-5 py-3 text-right tabular-nums">${row.revenue.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="card">
              <h2 className="display text-xl">Abandonment by skin type</h2>
              <p className="mt-1 text-sm text-[color:var(--text-2)]">Where carts are lost.</p>
              <ul className="mt-5 space-y-4">
                {data.abandonmentBySkin.map((r) => (
                  <li key={r.skinType}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="capitalize">{r.skinType}</span>
                      <span className="tabular-nums text-[color:var(--text-2)]">{r.rate}%</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full" style={{ background: "var(--surface-2)" }}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${r.rate}%`, background: "var(--accent)" }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      )}
    </AppShell>
  );
}

function Stat({ label, value, icon }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <span className="text-sm text-[color:var(--text-2)]">{label}</span>
        <Icon name={icon} width={18} className="text-[color:var(--text-2)]" />
      </div>
      <div className="display mt-2 text-3xl tabular-nums">{value}</div>
    </div>
  );
}