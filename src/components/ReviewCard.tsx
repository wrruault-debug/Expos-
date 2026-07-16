import Link from "next/link";
import { UserAvatar } from "@/components/UserAvatar";
import { StarRating } from "@/components/StarRating";
import { PosterPlaceholder } from "@/components/PosterPlaceholder";
import { formatDateFr } from "@/lib/utils";

export function ReviewCard({
  review,
  showItem = false,
  actions,
}: {
  review: {
    id: string;
    rating: number;
    text: string;
    createdAt: Date | string;
    user: { username: string; displayName: string };
    item?: { slug: string; title: string; type: "MUSEE" | "EXPO" };
  };
  showItem?: boolean;
  actions?: React.ReactNode;
}) {
  return (
    <article className="flex gap-4 border-b border-border py-5 first:pt-0 last:border-b-0">
      {showItem && review.item && (
        <Link href={`/i/${review.item.slug}`} className="w-16 shrink-0">
          <PosterPlaceholder title={review.item.title} type={review.item.type} />
        </Link>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Link href={`/u/${review.user.username}`} className="flex items-center gap-2">
            <UserAvatar name={review.user.displayName} size="xs" />
            <span className="text-sm font-semibold text-text hover:text-accent">
              {review.user.displayName}
            </span>
          </Link>
          {showItem && review.item && (
            <Link href={`/i/${review.item.slug}`} className="text-sm text-text-secondary hover:text-accent">
              a noté <span className="font-medium">{review.item.title}</span>
            </Link>
          )}
          <StarRating rating={review.rating} size="sm" />
          <span className="text-xs text-text-muted">{formatDateFr(review.createdAt)}</span>
        </div>
        {review.text && (
          <p className="mt-2 whitespace-pre-line text-sm text-text-secondary">{review.text}</p>
        )}
        {actions && <div className="mt-2">{actions}</div>}
      </div>
    </article>
  );
}
