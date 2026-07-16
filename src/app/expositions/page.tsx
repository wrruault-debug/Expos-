import { Suspense } from "react";
import { FilterBar } from "@/components/FilterBar";
import { ItemGrid } from "@/components/ItemGrid";
import { getItems } from "@/lib/data";

export const metadata = { title: "Expositions à Paris · Expos—" };

export default async function ExpositionsPage({
  searchParams,
}: {
  searchParams: Promise<{ arr?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const items = await getItems("EXPO", {
    arrondissement: params.arr ? Number(params.arr) : undefined,
    sort: params.sort,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl italic text-text">Expositions à Paris</h1>
          <p className="mt-1 text-sm text-text-secondary">{items.length} expositions référencées</p>
        </div>
        <Suspense>
          <FilterBar />
        </Suspense>
      </div>
      <ItemGrid items={items} />
    </div>
  );
}
