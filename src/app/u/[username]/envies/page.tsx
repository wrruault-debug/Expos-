import { notFound } from "next/navigation";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ItemGrid } from "@/components/ItemGrid";
import { getUserByUsername, getUserWatchlist } from "@/lib/data";

export async function generateMetadata({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const user = await getUserByUsername(username);
  if (!user) return {};
  return { title: `Liste d'envies de ${user.displayName} · Expos—` };
}

export default async function UserWatchlistPage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const user = await getUserByUsername(username);
  if (!user) notFound();

  const watchlist = await getUserWatchlist(user.id);

  return (
    <div>
      <ProfileHeader user={user} active="envies" />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <ItemGrid items={watchlist} />
      </div>
    </div>
  );
}
