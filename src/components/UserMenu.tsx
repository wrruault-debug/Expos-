"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { UserAvatar } from "@/components/UserAvatar";
import { logout } from "@/app/actions/auth";

export function UserMenu({
  username,
  displayName,
}: {
  username: string;
  displayName: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-sm px-1 py-1 hover:opacity-80"
      >
        <UserAvatar name={displayName} size="sm" />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-20 mt-2 w-52 rounded-sm border border-border bg-elevated py-1 shadow-xl">
          <div className="border-b border-border px-3 py-2">
            <p className="truncate text-sm font-semibold text-text">{displayName}</p>
            <p className="truncate text-xs text-text-muted">@{username}</p>
          </div>
          <Link
            href={`/u/${username}`}
            onClick={() => setOpen(false)}
            className="block px-3 py-2 text-sm text-text-secondary hover:bg-hover hover:text-text"
          >
            Mon profil
          </Link>
          <Link
            href={`/u/${username}/avis`}
            onClick={() => setOpen(false)}
            className="block px-3 py-2 text-sm text-text-secondary hover:bg-hover hover:text-text"
          >
            Mes avis
          </Link>
          <Link
            href={`/u/${username}/envies`}
            onClick={() => setOpen(false)}
            className="block px-3 py-2 text-sm text-text-secondary hover:bg-hover hover:text-text"
          >
            Ma liste d&apos;envies
          </Link>
          <form action={logout} className="border-t border-border">
            <button
              type="submit"
              className="block w-full px-3 py-2 text-left text-sm text-text-secondary hover:bg-hover hover:text-text"
            >
              Se déconnecter
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
