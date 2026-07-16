import { hashString } from "@/lib/utils";

const PALETTES: [string, string][] = [
  ["#e3a53d", "#c1553a"],
  ["#4f9d8d", "#2d5c53"],
  ["#c1553a", "#7a2f1f"],
  ["#8a6fae", "#4a2f66"],
  ["#3f7d9e", "#1f3f52"],
  ["#d97b46", "#8a3a1f"],
  ["#6d9d4f", "#33501f"],
  ["#b0466f", "#5c1f38"],
];

export function PosterPlaceholder({
  title,
  type,
  className = "",
}: {
  title: string;
  type: "MUSEE" | "EXPO";
  className?: string;
}) {
  const idx = hashString(title) % PALETTES.length;
  const [from, to] = PALETTES[idx];
  const angle = (hashString(title + "a") % 4) * 45;

  return (
    <div
      className={`relative w-full aspect-[2/3] overflow-hidden rounded-sm ${className}`}
      style={{
        backgroundImage: `linear-gradient(${angle}deg, ${from}, ${to})`,
      }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.5) 0%, transparent 45%)",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center">
        <span className="font-display italic text-white/95 leading-tight text-sm sm:text-base drop-shadow-sm">
          {title}
        </span>
      </div>
      <div className="absolute bottom-2 right-2 text-[10px] font-semibold uppercase tracking-wider text-white/70">
        {type === "MUSEE" ? "Musée" : "Expo"}
      </div>
    </div>
  );
}
