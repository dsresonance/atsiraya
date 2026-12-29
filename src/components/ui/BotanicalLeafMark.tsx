interface BotanicalLeafMarkProps {
  className?: string;
}

/**
 * Slender sculptural botanical stem silhouette echoing the tall floating
 * blossoms rising into open sky space in the primary design reference.
 */
export function BotanicalLeafMark({ className = '' }: BotanicalLeafMarkProps) {
  return (
    <svg
      viewBox="0 0 180 340"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Left slender stem & delicate radial bloom */}
      <path
        d="M66 336C62 252 54 176 34 74"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="32" cy="64" r="14" stroke="currentColor" strokeWidth="1" />
      <circle cx="32" cy="64" r="5" fill="currentColor" fillOpacity="0.28" />
      <path
        d="M52 178C36 164 24 148 16 128"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Right tall slender stem & delicate bloom */}
      <path
        d="M112 336C116 238 124 148 142 36"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="144" cy="24" r="17" stroke="currentColor" strokeWidth="1" />
      <circle cx="144" cy="24" r="6" fill="currentColor" fillOpacity="0.24" />
      <path
        d="M126 196C144 182 158 164 166 142"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}
