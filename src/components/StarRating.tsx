import { cn } from "@/lib/utils";

function Star({ fill }: { fill: number }) {
  return (
    <span className="relative inline-block" style={{ width: "1em", height: "1em" }}>
      <svg viewBox="0 0 24 24" className="absolute inset-0 h-full w-full text-border-light" fill="currentColor">
        <path d="M12 2.5l2.9 6.6 7.1.7-5.4 4.8 1.6 7-6.2-3.7-6.2 3.7 1.6-7-5.4-4.8 7.1-.7z" />
      </svg>
      <span
        className="absolute inset-0 overflow-hidden text-accent"
        style={{ width: `${fill * 100}%` }}
      >
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor" style={{ width: "1em", height: "1em" }}>
          <path d="M12 2.5l2.9 6.6 7.1.7-5.4 4.8 1.6 7-6.2-3.7-6.2 3.7 1.6-7-5.4-4.8 7.1-.7z" />
        </svg>
      </span>
    </span>
  );
}

export function StarRating({
  rating,
  size = "md",
  className,
}: {
  rating: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClass = size === "sm" ? "text-xs" : size === "lg" ? "text-2xl" : "text-base";
  const stars = [0, 1, 2, 3, 4].map((i) => {
    const fill = Math.max(0, Math.min(1, rating - i));
    return <Star key={i} fill={fill} />;
  });

  return (
    <span className={cn("inline-flex items-center gap-[1px]", sizeClass, className)} aria-label={`${rating} sur 5`}>
      {stars}
    </span>
  );
}
