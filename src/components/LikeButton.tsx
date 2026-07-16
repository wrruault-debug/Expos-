"use client";

import { useTransition } from "react";
import { toggleReviewLike } from "@/app/actions/reviews";
import { cn } from "@/lib/utils";

export function LikeButton({
  reviewId,
  itemSlug,
  liked,
  count,
  disabled,
}: {
  reviewId: string;
  itemSlug: string;
  liked: boolean;
  count: number;
  disabled?: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={disabled || isPending}
      onClick={() => startTransition(() => toggleReviewLike(reviewId, itemSlug))}
      className={cn(
        "inline-flex items-center gap-1 text-xs",
        liked ? "text-expo" : "text-text-muted hover:text-expo",
        disabled && "cursor-not-allowed opacity-50"
      )}
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
      {count > 0 && count}
    </button>
  );
}
