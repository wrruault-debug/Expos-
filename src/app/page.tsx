import Link from "next/link";
import { PosterCard } from "@/components/PosterCard";
import { ReviewCard } from "@/components/ReviewCard";
import { getFeaturedExpos, getPopularMuseums, getRecentReviews } from "@/lib/data";

export default async function Home() {
  const [expos, museums, reviews] = await Promise.all([
    getFeaturedExpos(10),
    getPopularMuseums(10),
    getRecentReviews(8),
  ]);

  return (
    <div>
      <section className="border-b border-border bg-elevated">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <h1 className="max-w-2xl font-display text-4xl italic leading-tight text-text sm:text-5xl">
            Note, commente et découvre les musées et expositions de Paris.
          </h1>
          <p className="mt-4 max-w-xl text-text-secondary">
            Le carnet de bord des amateurs d&apos;art — suis ce que tu as vu, ce que tu veux
            voir, et lis les avis d&apos;autres visiteurs parisiens.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/inscription"
              className="rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold text-base hover:bg-accent-hover"
            >
              Créer un compte gratuit
            </Link>
            <Link
              href="/expositions"
              className="rounded-sm border border-border-light px-5 py-2.5 text-sm font-semibold text-text hover:bg-hover"
            >
              Explorer les expositions
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="font-display text-xl italic text-text">Expositions à l&apos;affiche</h2>
          <Link href="/expositions" className="text-sm text-accent hover:text-accent-hover">
            Voir tout →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
          {expos.map((item) => (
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
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="font-display text-xl italic text-text">Musées les mieux notés</h2>
          <Link href="/musees" className="text-sm text-accent hover:text-accent-hover">
            Voir tout →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
          {museums.map((item) => (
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
      </section>

      <section className="mx-auto max-w-3xl px-4 py-10">
        <h2 className="mb-4 font-display text-xl italic text-text">Avis récents</h2>
        <div>
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} showItem />
          ))}
        </div>
      </section>
    </div>
  );
}
