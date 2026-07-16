import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-elevated">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-text-muted">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-display text-lg text-text-secondary">
            Expos<span className="text-accent">—</span>
          </p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/musees" className="hover:text-text-secondary">
              Musées
            </Link>
            <Link href="/expositions" className="hover:text-text-secondary">
              Expositions
            </Link>
            <Link href="/rechercher" className="hover:text-text-secondary">
              Recherche
            </Link>
          </nav>
        </div>
        <p className="mt-6">
          Expos— répertorie les musées et expositions de Paris. Projet non affilié aux
          établissements cités.
        </p>
      </div>
    </footer>
  );
}
