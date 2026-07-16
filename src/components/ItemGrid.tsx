import { PosterCard } from "@/components/PosterCard";

export function ItemGrid({
  items,
}: {
  items: Array<{
    id: string;
    slug: string;
    title: string;
    type: "MUSEE" | "EXPO";
    avgRating: number;
    reviewCount: number;
  }>;
}) {
  if (items.length === 0) {
    return <p className="py-16 text-center text-text-muted">Aucun résultat pour ces filtres.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
      {items.map((item) => (
        <PosterCard
          key={item.id}
          slug={item.slug}
          title={item.title}
          type={item.type}
          avgRating={item.avgRating}
          reviewCount={item.reviewCount}
        />
      ))}
    </div>
  );
}
