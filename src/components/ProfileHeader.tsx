import Link from "next/link";
import { UserAvatar } from "@/components/UserAvatar";
import { cn } from "@/lib/utils";

export function ProfileHeader({
  user,
  active,
}: {
  user: {
    username: string;
    displayName: string;
    bio: string;
    _count: { reviews: number; following: number; followers: number };
  };
  active: "overview" | "avis" | "envies";
}) {
  const tabs = [
    { key: "overview", label: "Profil", href: `/u/${user.username}` },
    { key: "avis", label: "Avis", href: `/u/${user.username}/avis` },
    { key: "envies", label: "Envies", href: `/u/${user.username}/envies` },
  ] as const;

  return (
    <div className="border-b border-border bg-elevated">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-wrap items-center gap-4">
          <UserAvatar name={user.displayName} size="lg" />
          <div>
            <h1 className="font-display text-2xl italic text-text">{user.displayName}</h1>
            <p className="text-sm text-text-muted">@{user.username}</p>
          </div>
          <div className="ml-auto flex gap-6 text-center text-sm">
            <div>
              <p className="font-semibold text-text">{user._count.reviews}</p>
              <p className="text-text-muted">avis</p>
            </div>
            <div>
              <p className="font-semibold text-text">{user._count.followers}</p>
              <p className="text-text-muted">abonnés</p>
            </div>
            <div>
              <p className="font-semibold text-text">{user._count.following}</p>
              <p className="text-text-muted">abonnements</p>
            </div>
          </div>
        </div>
        {user.bio && <p className="mt-4 max-w-2xl text-sm text-text-secondary">{user.bio}</p>}
        <nav className="mt-6 flex gap-6 text-sm font-medium">
          {tabs.map((tab) => (
            <Link
              key={tab.key}
              href={tab.href}
              className={cn(
                "border-b-2 pb-2",
                active === tab.key
                  ? "border-accent text-text"
                  : "border-transparent text-text-muted hover:text-text-secondary"
              )}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
