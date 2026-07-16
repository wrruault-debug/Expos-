import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`font-display text-2xl font-semibold tracking-tight text-text ${className}`}>
      Expos<span className="text-accent">—</span>
    </Link>
  );
}
