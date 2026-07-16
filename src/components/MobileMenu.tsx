"use client";

import Link from "next/link";
import { useState } from "react";
import { SearchBox } from "@/components/SearchBox";

export function MobileMenu({
  user,
}: {
  user: { username: string } | null;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="sm:hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Menu"
        className="flex h-9 w-9 items-center justify-center text-text-secondary"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          )}
        </svg>
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full z-30 border-b border-border bg-elevated px-4 py-4 shadow-xl">
          <SearchBox className="mb-4" />
          <nav className="flex flex-col gap-1">
            <Link href="/musees" onClick={() => setOpen(false)} className="rounded-sm px-2 py-2 text-sm text-text-secondary hover:bg-hover hover:text-text">
              Musées
            </Link>
            <Link href="/expositions" onClick={() => setOpen(false)} className="rounded-sm px-2 py-2 text-sm text-text-secondary hover:bg-hover hover:text-text">
              Expositions
            </Link>
            {user ? (
              <>
                <Link href={`/u/${user.username}`} onClick={() => setOpen(false)} className="rounded-sm px-2 py-2 text-sm text-text-secondary hover:bg-hover hover:text-text">
                  Mon profil
                </Link>
                <Link href={`/u/${user.username}/envies`} onClick={() => setOpen(false)} className="rounded-sm px-2 py-2 text-sm text-text-secondary hover:bg-hover hover:text-text">
                  Ma liste d&apos;envies
                </Link>
              </>
            ) : (
              <>
                <Link href="/connexion" onClick={() => setOpen(false)} className="rounded-sm px-2 py-2 text-sm text-text-secondary hover:bg-hover hover:text-text">
                  Se connecter
                </Link>
                <Link href="/inscription" onClick={() => setOpen(false)} className="rounded-sm px-2 py-2 text-sm text-accent">
                  Créer un compte
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </div>
  );
}
