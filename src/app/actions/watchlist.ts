"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function toggleWatchlist(itemId: string, itemSlug: string) {
  const user = await getCurrentUser();
  if (!user) return;

  const existing = await prisma.watchlistEntry.findUnique({
    where: { userId_itemId: { userId: user.id, itemId } },
  });

  if (existing) {
    await prisma.watchlistEntry.delete({ where: { id: existing.id } });
  } else {
    await prisma.watchlistEntry.create({ data: { userId: user.id, itemId } });
  }

  revalidatePath(`/i/${itemSlug}`);
  revalidatePath(`/u/${user.username}/envies`);
}
