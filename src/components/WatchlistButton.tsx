"use client";

import { useTransition } from "react";
import { toggleWatchlist } from "@/app/actions/watchlist";
import { cn } from "@/lib/utils";

export function WatchlistButton({
  itemId,
  itemSlug,
  inWatchlist,
}: {
  itemId: string;
  itemSlug: string;
  inWatchlist: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => startTransition(() => toggleWatchlist(itemId, itemSlug))}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-sm border px-4 py-2 text-sm font-semibold transition-colors",
        inWatchlist
          ? "border-accent bg-accent-soft text-accent"
          : "border-border-light text-text-secondary hover:bg-hover"
      )}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill={inWatchlist ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
        <path d="M12 21s-7.5-4.6-10-9.3C.5 8 2.3 4.5 6 4c2-.3 3.8.7 6 3 2.2-2.3 4-3.3 6-3 3.7.5 5.5 4 4 7.7C19.5 16.4 12 21 12 21z" />
      </svg>
      {inWatchlist ? "Dans ma liste d'envies" : "Ajouter à ma liste d'envies"}
    </button>
  );
}
