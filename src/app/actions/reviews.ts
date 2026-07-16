"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export type ReviewFormState = { error?: string } | undefined;

export async function upsertReview(
  _state: ReviewFormState,
  formData: FormData
): Promise<ReviewFormState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Vous devez être connecté pour noter." };

  const itemId = String(formData.get("itemId") ?? "");
  const itemSlug = String(formData.get("itemSlug") ?? "");
  const rating = Number(formData.get("rating"));
  const text = String(formData.get("text") ?? "").trim();

  if (!itemId || !itemSlug) return { error: "Élément introuvable." };
  if (!rating || rating < 0.5 || rating > 5) {
    return { error: "Merci de choisir une note entre 0,5 et 5." };
  }

  await prisma.review.upsert({
    where: { userId_itemId: { userId: user.id, itemId } },
    update: { rating, text },
    create: { userId: user.id, itemId, rating, text },
  });

  revalidatePath(`/i/${itemSlug}`);
  revalidatePath(`/u/${user.username}`);
  return undefined;
}

export async function deleteReview(itemId: string, itemSlug: string) {
  const user = await getCurrentUser();
  if (!user) return;

  await prisma.review.deleteMany({ where: { userId: user.id, itemId } });

  revalidatePath(`/i/${itemSlug}`);
  revalidatePath(`/u/${user.username}`);
}

export async function toggleReviewLike(reviewId: string, itemSlug: string) {
  const user = await getCurrentUser();
  if (!user) return;

  const existing = await prisma.reviewLike.findUnique({
    where: { userId_reviewId: { userId: user.id, reviewId } },
  });

  if (existing) {
    await prisma.reviewLike.delete({ where: { id: existing.id } });
  } else {
    await prisma.reviewLike.create({ data: { userId: user.id, reviewId } });
  }

  revalidatePath(`/i/${itemSlug}`);
}
