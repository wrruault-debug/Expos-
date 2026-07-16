export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

const MONTHS_FR = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

export function formatDateFr(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return `${d.getDate()} ${MONTHS_FR[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatDateRangeFr(start?: Date | null, end?: Date | null): string {
  if (!start && !end) return "Exposition permanente";
  if (start && end) return `Du ${formatDateFr(start)} au ${formatDateFr(end)}`;
  if (start) return `À partir du ${formatDateFr(start)}`;
  if (end) return `Jusqu'au ${formatDateFr(end)}`;
  return "";
}

export function itemStatus(start?: Date | null, end?: Date | null): "permanent" | "upcoming" | "ongoing" | "past" {
  if (!start && !end) return "permanent";
  const now = new Date();
  if (start && now < start) return "upcoming";
  if (end && now > end) return "past";
  return "ongoing";
}

export function average(nums: number[]): number {
  if (nums.length === 0) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

export function ratingHistogram(ratings: number[]): { rating: number; count: number; pct: number }[] {
  const buckets = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];
  const max = Math.max(1, ...buckets.map((b) => ratings.filter((r) => r === b).length));
  return buckets.map((rating) => {
    const count = ratings.filter((r) => r === rating).length;
    return { rating, count, pct: (count / max) * 100 };
  });
}
