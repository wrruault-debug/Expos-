import Link from "next/link";
import { notFound } from "next/navigation";
import { PosterPlaceholder } from "@/components/PosterPlaceholder";
import { StarRating } from "@/components/StarRating";
import { RatingHistogram } from "@/components/RatingHistogram";
import { ItemTypeBadge } from "@/components/ItemTypeBadge";
import { ReviewCard } from "@/components/ReviewCard";
import { ReviewForm } from "@/components/ReviewForm";
import { WatchlistButton } from "@/components/WatchlistButton";
import { LikeButton } from "@/components/LikeButton";
import { getItemBySlug, getReviewsForItem } from "@/lib/data";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { average, formatDateRangeFr } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getItemBySlug(slug);
  if (!item) return {};
  return { title: `${item.title} · Expos—` };
}

export default async function ItemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getItemBySlug(slug);
  if (!item) notFound();

  const [reviews, user] = await Promise.all([getReviewsForItem(item.id), getCurrentUser()]);

  const avgRating = average(reviews.map((r) => r.rating));
  const myReview = user ? reviews.find((r) => r.userId === user.id) : undefined;
  const otherReviews = reviews.filter((r) => r.id !== myReview?.id);

  let watchlisted = false;
  let venueItem: { slug: string } | null = null;

  const [watchlistEntry, venue] = await Promise.all([
    user
      ? prisma.watchlistEntry.findUnique({
          where: { userId_itemId: { userId: user.id, itemId: item.id } },
        })
      : Promise.resolve(null),
    item.type === "EXPO" && item.venueName
      ? prisma.item.findFirst({ where: { title: item.venueName }, select: { slug: true } })
      : Promise.resolve(null),
  ]);
  watchlisted = Boolean(watchlistEntry);
  venueItem = venue;

  const tags = item.tags.split(",").map((t) => t.trim()).filter(Boolean);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-[220px_1fr]">
        <div>
          <PosterPlaceholder title={item.title} type={item.type} className="poster-shadow" />
          <div className="mt-4 flex flex-col gap-3">
            {user && (
              <WatchlistButton itemId={item.id} itemSlug={item.slug} inWatchlist={watchlisted} />
            )}
            <dl className="space-y-2 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wide text-text-muted">Adresse</dt>
                <dd className="text-text-secondary">{item.address}</dd>
              </div>
              {item.type === "EXPO" && item.venueName && (
                <div>
                  <dt className="text-xs uppercase tracking-wide text-text-muted">Lieu</dt>
                  <dd className="text-text-secondary">
                    {venueItem ? (
                      <Link href={`/i/${venueItem.slug}`} className="text-accent hover:text-accent-hover">
                        {item.venueName}
                      </Link>
                    ) : (
                      item.venueName
                    )}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs uppercase tracking-wide text-text-muted">Dates</dt>
                <dd className="text-text-secondary">{formatDateRangeFr(item.startDate, item.endDate)}</dd>
              </div>
              {item.website && (
                <div>
                  <dt className="text-xs uppercase tracking-wide text-text-muted">Site</dt>
                  <dd>
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-accent-hover"
                    >
                      Site officiel ↗
                    </a>
                  </dd>
                </div>
              )}
            </dl>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-2 py-0.5 text-xs text-text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="min-w-0">
          <div className="mb-1 flex items-center gap-2">
            <ItemTypeBadge type={item.type} />
            <span className="text-sm text-text-muted">{item.arrondissement}e arrondissement</span>
          </div>
          <h1 className="font-display text-3xl italic text-text">{item.title}</h1>
          {item.subtitle && <p className="mt-1 text-text-secondary">{item.subtitle}</p>}

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <StarRating rating={avgRating} size="lg" />
              <span className="text-sm text-text-secondary">
                {avgRating > 0 ? avgRating.toFixed(1) : "—"} · {reviews.length} avis
              </span>
            </div>
            <div className="w-40">
              <RatingHistogram ratings={reviews.map((r) => r.rating)} />
            </div>
          </div>

          <p className="mt-6 max-w-2xl whitespace-pre-line text-text-secondary">{item.description}</p>

          <div className="mt-8">
            <h2 className="mb-3 font-display text-lg italic text-text">
              {myReview ? "Ton avis" : "Noter cette visite"}
            </h2>
            {user ? (
              <ReviewForm itemId={item.id} itemSlug={item.slug} existingReview={myReview} />
            ) : (
              <p className="rounded-sm border border-border bg-elevated p-4 text-sm text-text-secondary">
                <Link href="/connexion" className="text-accent hover:text-accent-hover">
                  Connecte-toi
                </Link>{" "}
                pour noter et écrire un avis sur {item.title}.
              </p>
            )}
          </div>

          <div className="mt-10">
            <h2 className="mb-2 font-display text-lg italic text-text">
              Avis {otherReviews.length > 0 && `(${otherReviews.length})`}
            </h2>
            {otherReviews.length === 0 ? (
              <p className="text-sm text-text-muted">Aucun avis pour le moment. Sois le premier !</p>
            ) : (
              <div>
                {otherReviews.map((review) => (
                  <ReviewCard
                    key={review.id}
                    review={review}
                    actions={
                      <LikeButton
                        reviewId={review.id}
                        itemSlug={item.slug}
                        liked={Boolean(user && review.likes.some((l) => l.userId === user.id))}
                        count={review.likes.length}
                        disabled={!user}
                      />
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
