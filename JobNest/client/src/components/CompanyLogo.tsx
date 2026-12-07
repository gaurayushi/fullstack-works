/**
 * A company avatar built from the company's initials.
 *
 * Real logos would mean either bundling third-party trademarks or fetching
 * from an external host, so the mark is generated instead: the colour is
 * derived from the name, which keeps each company visually consistent
 * everywhere it appears without storing anything.
 */
const PALETTE = [
  'bg-blue-600',
  'bg-emerald-600',
  'bg-violet-600',
  'bg-amber-600',
  'bg-rose-600',
  'bg-cyan-700',
  'bg-indigo-600',
  'bg-teal-700',
] as const;

const SIZES = {
  sm: 'h-9 w-9 text-xs',
  md: 'h-11 w-11 text-sm',
  lg: 'h-14 w-14 text-base',
} as const;

function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

/** Stable hash so a company keeps the same colour across renders and pages. */
function colorFor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) % 100000;
  return PALETTE[hash % PALETTE.length];
}

export function CompanyLogo({
  name,
  size = 'md',
}: {
  name: string;
  size?: keyof typeof SIZES;
}) {
  return (
    <div
      className={`grid shrink-0 place-items-center rounded-lg font-semibold text-white ${colorFor(name)} ${SIZES[size]}`}
      aria-hidden="true"
    >
      {initials(name)}
    </div>
  );
}
