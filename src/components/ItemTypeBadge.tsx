export function ItemTypeBadge({ type }: { type: "MUSEE" | "EXPO" }) {
  const isMusee = type === "MUSEE";
  return (
    <span
      className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide"
      style={{
        color: isMusee ? "var(--color-musee)" : "var(--color-expo)",
        background: isMusee ? "var(--color-musee-soft)" : "var(--color-expo-soft)",
      }}
    >
      {isMusee ? "Musée" : "Exposition"}
    </span>
  );
}
