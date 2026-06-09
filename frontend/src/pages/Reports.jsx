import { useEffect, useState } from "react";
import AppShell from "../components/AppShell.jsx";
import EmptyState from "../components/EmptyState.jsx";
import Icon from "../components/Icon.jsx";
import { listReports } from "../services/api.js";

export default function Reports() {
  const [reports, setReports] = useState(null);
  const [error, setError] = useState("");
  const [hasBrand, setHasBrand] = useState(true);

  useEffect(() => {
    listReports()
      .then((res) => {
        setHasBrand(res.hasBrand);
        setReports(res.reports);
      })
      .catch((e) => setError(e.message));
  }, []);

  return (
    <AppShell
      title="Trend-signal reports"
      subtitle="Quarterly intelligence from quiz responses and purchase data."
    >
      {error && (
        <div className="card" role="alert">
          <p className="text-sm" style={{ color: "var(--accent-600)" }}>{error}</p>
        </div>
      )}

      {!reports && !error && (
        <div className="grid gap-6 md:grid-cols-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="card space-y-3">
              <div className="shimmer aspect-[16/10] w-full rounded" />
              <div className="shimmer h-4 w-2/3 rounded" />
            </div>
          ))}
        </div>
      )}

      {reports && (!hasBrand || reports.length === 0) && (
        <EmptyState
          icon="ph:file-dashed"
          title="Your first report is on the way"
          body="Trend-signal reports publish at the start of each quarter once your shelf has accrued quiz and purchase data."
        />
      )}

      {reports && reports.length > 0 && (
        <ol className="relative space-y-6 border-l border-[color:var(--hairline)] pl-6">
          {reports.map((r) => (
            <li key={r.id} className="relative">
              <span
                className="absolute -left-[31px] top-2 grid h-4 w-4 place-items-center rounded-full"
                style={{ background: r.locked ? "var(--surface-2)" : "var(--brand)" }}
              >
                {!r.locked && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
              </span>
              <ReportCard report={r} />
            </li>
          ))}
        </ol>
      )}
    </AppShell>
  );
}

function ReportCard({ report }) {
  return (
    <article className="card !p-0 overflow-hidden md:grid md:grid-cols-[1fr_1.6fr]">
      <div className="relative aspect-[16/10] overflow-hidden bg-[color:var(--surface-2)] md:aspect-auto">
        <img
          data--img
          data-desc={`Editorial report cover for ${report.quarter} trend signals`}
          alt={`${report.quarter} report cover`}
          loading="lazy"
          className="h-full w-full object-cover"
          src={`https://picsum.photos/seed/report-${encodeURIComponent(report.quarter)}/600/375`}
        />
        {report.locked && (
          <div className="absolute inset-0 grid place-items-center bg-black/45">
            <Icon name="ph:lock-simple" width={28} className="text-white" />
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2">
          <span className="pill">{report.quarter}</span>
          {report.locked ? (
            <span className="pill" style={{ background: "var(--surface-2)" }}>Preview</span>
          ) : (
            <span className="pill" style={{ background: "var(--brand-soft)", color: "var(--brand)" }}>
              Available
            </span>
          )}
        </div>
        <h3 className="display mt-3 text-xl">{report.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-2)]">{report.summary}</p>
        <div className="mt-5 flex items-center gap-3">
          {report.locked ? (
            <button className="btn-secondary !py-2 text-sm" disabled>
              <Icon name="ph:lock-simple" width={16} />
              Unlocks next quarter
            </button>
          ) : (
            <>
              <button className="btn-primary !py-2 text-sm">
                <Icon name="ph:download-simple" width={16} />
                Download PDF
              </button>
              <span className="pill" style={{ background: "var(--surface-2)" }}>Demo · sample data</span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}