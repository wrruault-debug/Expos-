"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";

const ARRONDISSEMENTS = Array.from({ length: 20 }, (_, i) => i + 1);

export function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={searchParams.get("arr") ?? ""}
        onChange={(e) => updateParam("arr", e.target.value)}
        className="rounded-sm border border-border bg-elevated px-2 py-1.5 text-sm text-text-secondary focus:border-accent focus:outline-none"
      >
        <option value="">Tous arrondissements</option>
        {ARRONDISSEMENTS.map((a) => (
          <option key={a} value={a}>
            {a}
            {a === 1 ? "er" : "e"} arrondissement
          </option>
        ))}
      </select>

      <select
        value={searchParams.get("sort") ?? "recent"}
        onChange={(e) => updateParam("sort", e.target.value)}
        className="rounded-sm border border-border bg-elevated px-2 py-1.5 text-sm text-text-secondary focus:border-accent focus:outline-none"
      >
        <option value="recent">Plus récents</option>
        <option value="rating">Mieux notés</option>
        <option value="popular">Plus populaires</option>
        <option value="az">A-Z</option>
      </select>
    </div>
  );
}
