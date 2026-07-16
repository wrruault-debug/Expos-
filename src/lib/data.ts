import "server-only";
import { prisma } from "@/lib/prisma";
import { average } from "@/lib/utils";

export async function withRatings<T extends { id: string }>(items: T[]) {
  const reviews = await prisma.review.findMany({
    where: { itemId: { in: items.map((i) => i.id) } },
    select: { itemId: true, rating: true },
  });

  return items.map((item) => {
    const itemReviews = reviews.filter((r) => r.itemId === item.id).map((r) => r.rating);
    return {
      ...item,
      avgRating: average(itemReviews),
      reviewCount: itemReviews.length,
    };
  });
}

export async function getFeaturedExpos(limit = 8) {
  const items = await prisma.item.findMany({
    where: { type: "EXPO" },
    orderBy: [{ featured: "desc" }, { startDate: "desc" }],
    take: limit,
  });
  return withRatings(items);
}

export async function getPopularMuseums(limit = 8) {
  const items = await prisma.item.findMany({
    where: { type: "MUSEE" },
    take: limit,
  });
  const withR = await withRatings(items);
  return withR.sort((a, b) => b.avgRating - a.avgRating || b.reviewCount - a.reviewCount);
}

export async function getRecentReviews(limit = 8) {
  return prisma.review.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
    include: {
      user: { select: { username: true, displayName: true } },
      item: { select: { slug: true, title: true, type: true } },
    },
  });
}

export async function getItems(type: "MUSEE" | "EXPO", opts?: { arrondissement?: number; sort?: string; q?: string }) {
  const items = await prisma.item.findMany({
    where: {
      type,
      ...(opts?.arrondissement ? { arrondissement: opts.arrondissement } : {}),
      ...(opts?.q
        ? {
            OR: [
              { title: { contains: opts.q } },
              { tags: { contains: opts.q } },
              { venueName: { contains: opts.q } },
            ],
          }
        : {}),
    },
  });

  const withR = await withRatings(items);

  switch (opts?.sort) {
    case "rating":
      return withR.sort((a, b) => b.avgRating - a.avgRating);
    case "popular":
      return withR.sort((a, b) => b.reviewCount - a.reviewCount);
    case "az":
      return withR.sort((a, b) => a.title.localeCompare(b.title, "fr"));
    default:
      return withR.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
}

export async function searchItems(q: string) {
  if (!q.trim()) return [];
  const items = await prisma.item.findMany({
    where: {
      OR: [
        { title: { contains: q } },
        { tags: { contains: q } },
        { venueName: { contains: q } },
        { description: { contains: q } },
      ],
    },
    take: 40,
  });
  return withRatings(items);
}

export async function getItemBySlug(slug: string) {
  return prisma.item.findUnique({ where: { slug } });
}

export async function getReviewsForItem(itemId: string) {
  return prisma.review.findMany({
    where: { itemId },
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { username: true, displayName: true } },
      likes: { select: { userId: true } },
    },
  });
}

export async function getUserByUsername(username: string) {
  return prisma.user.findUnique({
    where: { username },
    select: {
      id: true,
      username: true,
      displayName: true,
      bio: true,
      createdAt: true,
      _count: { select: { reviews: true, following: true, followers: true } },
    },
  });
}

export async function getUserReviews(userId: string) {
  return prisma.review.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      item: { select: { slug: true, title: true, type: true } },
      user: { select: { username: true, displayName: true } },
    },
  });
}

export async function getUserWatchlist(userId: string) {
  const entries = await prisma.watchlistEntry.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: { item: true },
  });
  const items = await withRatings(entries.map((e) => e.item));
  return items;
}
