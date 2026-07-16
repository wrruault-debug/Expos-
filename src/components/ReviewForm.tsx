"use client";

import { useActionState } from "react";
import { upsertReview, deleteReview } from "@/app/actions/reviews";
import { RatingInput } from "@/components/RatingInput";

export function ReviewForm({
  itemId,
  itemSlug,
  existingReview,
}: {
  itemId: string;
  itemSlug: string;
  existingReview?: { rating: number; text: string } | null;
}) {
  const [state, action, pending] = useActionState(upsertReview, undefined);

  return (
    <div className="rounded-sm border border-border bg-elevated p-4">
      <form action={action} className="flex flex-col gap-3">
        <input type="hidden" name="itemId" value={itemId} />
        <input type="hidden" name="itemSlug" value={itemSlug} />
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-text-muted">
            Ta note
          </p>
          <RatingInput defaultValue={existingReview?.rating ?? 0} />
        </div>
        <div>
          <textarea
            name="text"
            defaultValue={existingReview?.text ?? ""}
            placeholder="Écris ton avis (optionnel)..."
            rows={4}
            className="w-full resize-none rounded-sm border border-border bg-base px-3 py-2 text-sm text-text placeholder:text-text-muted focus:border-accent focus:outline-none"
          />
        </div>
        {state?.error && <p className="text-sm text-danger">{state.error}</p>}
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={pending}
            className="rounded-sm bg-accent px-4 py-2 text-sm font-semibold text-base hover:bg-accent-hover disabled:opacity-60"
          >
            {pending ? "Envoi..." : existingReview ? "Mettre à jour" : "Publier"}
          </button>
          {existingReview && (
            <button
              type="button"
              onClick={() => deleteReview(itemId, itemSlug)}
              className="text-sm text-text-muted hover:text-danger"
            >
              Supprimer mon avis
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
