"use client";

import { useState } from "react";

function StarButton({
  index,
  value,
  hoverValue,
  onHover,
  onPick,
}: {
  index: number;
  value: number;
  hoverValue: number | null;
  onHover: (v: number | null) => void;
  onPick: (v: number) => void;
}) {
  const active = hoverValue ?? value;
  const fill = Math.max(0, Math.min(1, active - index));

  return (
    <span className="relative inline-block h-8 w-8 cursor-pointer" onMouseLeave={() => onHover(null)}>
      <svg viewBox="0 0 24 24" className="absolute inset-0 h-full w-full text-border-light" fill="currentColor">
        <path d="M12 2.5l2.9 6.6 7.1.7-5.4 4.8 1.6 7-6.2-3.7-6.2 3.7 1.6-7-5.4-4.8 7.1-.7z" />
      </svg>
      <span className="absolute inset-0 overflow-hidden text-accent" style={{ width: `${fill * 100}%` }}>
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor">
          <path d="M12 2.5l2.9 6.6 7.1.7-5.4 4.8 1.6 7-6.2-3.7-6.2 3.7 1.6-7-5.4-4.8 7.1-.7z" />
        </svg>
      </span>
      <button
        type="button"
        aria-label={`${index + 0.5} étoile`}
        className="absolute inset-y-0 left-0 w-1/2"
        onMouseEnter={() => onHover(index + 0.5)}
        onClick={() => onPick(index + 0.5)}
      />
      <button
        type="button"
        aria-label={`${index + 1} étoile`}
        className="absolute inset-y-0 right-0 w-1/2"
        onMouseEnter={() => onHover(index + 1)}
        onClick={() => onPick(index + 1)}
      />
    </span>
  );
}

export function RatingInput({
  name = "rating",
  defaultValue = 0,
}: {
  name?: string;
  defaultValue?: number;
}) {
  const [value, setValue] = useState(defaultValue);
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  return (
    <div className="flex items-center gap-2">
      <div className="flex" onMouseLeave={() => setHoverValue(null)}>
        {[0, 1, 2, 3, 4].map((i) => (
          <StarButton
            key={i}
            index={i}
            value={value}
            hoverValue={hoverValue}
            onHover={setHoverValue}
            onPick={setValue}
          />
        ))}
      </div>
      <span className="text-sm text-text-secondary">{value > 0 ? value.toFixed(1) : "—"}</span>
      <input type="hidden" name={name} value={value} />
    </div>
  );
}
