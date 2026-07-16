import { ItemGrid } from "@/components/ItemGrid";
import { searchItems } from "@/lib/data";

export const metadata = { title: "Recherche · Expos—" };

export default async function RecherchePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const items = q ? await searchItems(q) : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-2xl italic text-text">
        {q ? (
          <>
            Résultats pour <span className="text-accent">« {q} »</span>
          </>
        ) : (
          "Recherche"
        )}
      </h1>
      {q && <p className="mt-1 text-sm text-text-secondary">{items.length} résultat(s)</p>}
      <div className="mt-6">
        {q ? (
          <ItemGrid items={items} />
        ) : (
          <p className="text-text-muted">
            Cherche un musée, une exposition, un artiste ou un quartier grâce à la barre de
            recherche en haut de page.
          </p>
        )}
      </div>
    </div>
  );
}
