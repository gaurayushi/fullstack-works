/**
 * The JobNest mark: three bars narrowing downward — the hiring funnel the
 * product is built around.
 *
 * Drawn as inline SVG rather than an image file so it stays sharp at any size,
 * needs no network request, and inherits colour from the surrounding UI.
 */
const SIZES = {
  sm: 'h-7 w-7',
  md: 'h-8 w-8',
  lg: 'h-10 w-10',
} as const;

export function Logo({ size = 'md' }: { size?: keyof typeof SIZES }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={`${SIZES[size]} shrink-0`}
      role="img"
      aria-label="JobNest"
    >
      <rect width="32" height="32" rx="7" className="fill-brand-600" />
      <rect x="7" y="8" width="18" height="4" rx="2" fill="#fff" />
      <rect x="7" y="14" width="12" height="4" rx="2" fill="#fff" opacity="0.85" />
      <rect x="7" y="20" width="6" height="4" rx="2" fill="#fff" opacity="0.7" />
    </svg>
  );
}

/** The mark plus the wordmark, for the header and footer. */
export function Wordmark({ size = 'md' }: { size?: keyof typeof SIZES }) {
  return (
    <span className="flex items-center gap-2">
      <Logo size={size} />
      <span className="text-lg font-bold tracking-tight text-slate-900">JobNest</span>
    </span>
  );
}
