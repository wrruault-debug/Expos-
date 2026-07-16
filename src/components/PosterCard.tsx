import Link from "next/link";
import { PosterPlaceholder } from "@/components/PosterPlaceholder";
import { StarRating } from "@/components/StarRating";

export function PosterCard({
  slug,
  title,
  type,
  avgRating,
  reviewCount,
  className = "",
}: {
  slug: string;
  title: string;
  type: "MUSEE" | "EXPO";
  avgRating?: number;
  reviewCount?: number;
  className?: string;
}) {
  return (
    <Link href={`/i/${slug}`} className={`group block ${className}`}>
      <PosterPlaceholder title={title} type={type} className="poster-shadow transition-transform group-hover:-translate-y-0.5" />
      <p className="mt-2 truncate text-sm font-medium text-text group-hover:text-accent">{title}</p>
      {avgRating !== undefined && avgRating > 0 ? (
        <div className="mt-0.5 flex items-center gap-1.5">
          <StarRating rating={avgRating} size="sm" />
          {reviewCount !== undefined && (
            <span className="text-xs text-text-muted">({reviewCount})</span>
          )}
        </div>
      ) : (
        <p className="mt-0.5 text-xs text-text-muted">Pas encore noté</p>
      )}
    </Link>
  );
}
