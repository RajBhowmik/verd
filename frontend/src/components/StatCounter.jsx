import { useCountUp } from "../hooks/useCountUp.js";

export default function StatCounter({ value, suffix = "", label, decimals = 0 }) {
  const [ref, current] = useCountUp(value);
  const display = decimals
    ? current.toFixed(decimals)
    : Math.round(current).toLocaleString();
  return (
    <div ref={ref}>
      <div className="display text-4xl tabular-nums" style={{ color: "var(--brand)" }}>
        {display}
        {suffix}
      </div>
      <div className="mt-1 text-sm text-[color:var(--text-2)]">{label}</div>
    </div>
  );
}