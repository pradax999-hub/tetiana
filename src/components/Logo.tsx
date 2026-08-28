export default function Logo({ className = "w-7 h-7 text-[#191919]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 28 L32 8 L56 28 L50 28 L50 56 L38 56 L38 38 L26 38 L26 56 L14 56 L14 28 Z" />
      <rect x="28" y="42" width="8" height="14" />
    </svg>
  );
}
