export function SkeletonLine({ className = "" }) {
  return <div className={`shimmer h-3.5 ${className}`} />;
}

export function SkeletonCard() {
  return (
    <div className="card !p-0 overflow-hidden">
      <div className="shimmer aspect-[4/3] w-full" />
      <div className="space-y-3 p-5">
        <SkeletonLine className="w-1/3" />
        <SkeletonLine className="w-3/4" />
        <SkeletonLine className="w-1/2" />
      </div>
    </div>
  );
}

export function SkeletonStat() {
  return (
    <div className="card space-y-3">
      <SkeletonLine className="w-1/2" />
      <SkeletonLine className="h-7 w-2/3" />
    </div>
  );
}

export function SkeletonRow({ cols = 4 }) {
  return (
    <tr className="hairline-b">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-4 py-4">
          <SkeletonLine className="w-3/4" />
        </td>
      ))}
    </tr>
  );
}