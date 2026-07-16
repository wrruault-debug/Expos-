import { ratingHistogram } from "@/lib/utils";

export function RatingHistogram({ ratings }: { ratings: number[] }) {
  const buckets = ratingHistogram(ratings);

  return (
    <div className="flex h-12 items-end gap-1">
      {buckets.map((b) => (
        <div
          key={b.rating}
          title={`${b.count} note${b.count > 1 ? "s" : ""} à ${b.rating}`}
          className="w-full rounded-t-sm bg-border-light"
          style={{ height: `${Math.max(4, b.pct)}%` }}
        />
      ))}
    </div>
  );
}
