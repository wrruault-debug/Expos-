import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SearchBox } from "@/components/SearchBox";
import { UserMenu } from "@/components/UserMenu";
import { MobileMenu } from "@/components/MobileMenu";

type NavUser = {
  username: string;
  displayName: string;
} | null;

export function Navbar({ user }: { user: NavUser }) {
  return (
    <header className="relative z-30 border-b border-border bg-elevated">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
        <Logo />

        <nav className="hidden items-center gap-4 text-sm font-medium text-text-secondary sm:flex">
          <Link href="/musees" className="hover:text-text">
            Musées
          </Link>
          <Link href="/expositions" className="hover:text-text">
            Expositions
          </Link>
        </nav>

        <div className="ml-auto hidden max-w-xs flex-1 sm:block">
          <SearchBox />
        </div>

        <div className="ml-auto flex items-center gap-3 sm:ml-0">
          {user ? (
            <UserMenu username={user.username} displayName={user.displayName} />
          ) : (
            <div className="hidden items-center gap-3 sm:flex">
              <Link href="/connexion" className="text-sm font-medium text-text-secondary hover:text-text">
                Se connecter
              </Link>
              <Link
                href="/inscription"
                className="rounded-sm bg-accent px-3 py-1.5 text-sm font-semibold text-base hover:bg-accent-hover"
              >
                Créer un compte
              </Link>
            </div>
          )}
          <MobileMenu user={user} />
        </div>
      </div>
    </header>
  );
}
