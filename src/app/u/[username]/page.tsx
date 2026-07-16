import { notFound } from "next/navigation";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ReviewCard } from "@/components/ReviewCard";
import { ItemGrid } from "@/components/ItemGrid";
import { getUserByUsername, getUserReviews, getUserWatchlist } from "@/lib/data";

export async function generateMetadata({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const user = await getUserByUsername(username);
  if (!user) return {};
  return { title: `${user.displayName} (@${user.username}) · Expos—` };
}

export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const user = await getUserByUsername(username);
  if (!user) notFound();

  const [reviews, watchlist] = await Promise.all([
    getUserReviews(user.id),
    getUserWatchlist(user.id),
  ]);

  return (
    <div>
      <ProfileHeader user={user} active="overview" />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <section className="mb-10">
          <h2 className="mb-3 font-display text-lg italic text-text">Avis récents</h2>
          {reviews.length === 0 ? (
            <p className="text-sm text-text-muted">Aucun avis pour le moment.</p>
          ) : (
            <div>
              {reviews.slice(0, 5).map((review) => (
                <ReviewCard key={review.id} review={review} showItem />
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="mb-3 font-display text-lg italic text-text">Liste d&apos;envies</h2>
          <ItemGrid items={watchlist.slice(0, 12)} />
        </section>
      </div>
    </div>
  );
}
