import { notFound } from "next/navigation";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ReviewCard } from "@/components/ReviewCard";
import { getUserByUsername, getUserReviews } from "@/lib/data";

export async function generateMetadata({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const user = await getUserByUsername(username);
  if (!user) return {};
  return { title: `Avis de ${user.displayName} · Expos—` };
}

export default async function UserReviewsPage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const user = await getUserByUsername(username);
  if (!user) notFound();

  const reviews = await getUserReviews(user.id);

  return (
    <div>
      <ProfileHeader user={user} active="avis" />
      <div className="mx-auto max-w-3xl px-4 py-10">
        {reviews.length === 0 ? (
          <p className="text-sm text-text-muted">Aucun avis pour le moment.</p>
        ) : (
          <div>
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} showItem />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
