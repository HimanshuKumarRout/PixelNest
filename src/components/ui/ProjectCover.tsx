import type { ThemePreset } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';

interface ProjectCoverProps {
  seed: number;
  title: string;
  label: string;
  theme: ThemePreset;
  coverImage?: string | null;
  className?: string;
}

/**
 * Deterministic procedural geometric SVG poster cover when no screenshot is supplied.
 * Gives every project/note card a crisp, bespoke, zero-404 visual identity.
 */
export function ProjectCover({
  seed,
  title,
  label,
  theme,
  coverImage,
  className,
}: ProjectCoverProps) {
  if (coverImage) {
    return (
      <div className={cn('relative aspect-[16/10] w-full overflow-hidden rounded-xl', className)}>
        <img
          src={coverImage}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
      </div>
    );
  }

  const primary = theme === 'cyan' ? '#38bdf8' : '#ffdb70';
  const secondary = theme === 'cyan' ? '#818cf8' : '#d4a84f';
  const angle = (seed * 37) % 180;
  const cx = 180 + ((seed * 29) % 120) - 60;
  const cy = 100 + ((seed * 19) % 44) - 22;
  const radius = 56 + ((seed * 13) % 24);
  const gradId = `cover-grad-${seed}-${theme}`;

  return (
    <div
      className={cn(
        'relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d1016]',
        className,
      )}
    >
      <svg
        viewBox="0 0 400 250"
        className="h-full w-full transition duration-500 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={gradId} cx={`${(cx / 400) * 100}%`} cy={`${(cy / 250) * 100}%`} r="65%">
            <stop offset="0%" stopColor={primary} stopOpacity="0.28" />
            <stop offset="55%" stopColor={secondary} stopOpacity="0.1" />
            <stop offset="100%" stopColor="#0d1016" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="250" fill="#0d1016" />
        <rect width="400" height="250" fill={`url(#${gradId})`} />
        {/* Subtle blueprint grid */}
        <g stroke="rgba(255,255,255,0.045)" strokeWidth="1">
          {[50, 100, 150, 200, 250, 300, 350].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="250" />
          ))}
          {[50, 100, 150, 200].map((y) => (
            <line key={y} x1="0" y1={y} x2="400" y2={y} />
          ))}
        </g>
        {/* Geometric motif uniquely rotated per seed */}
        <g transform={`rotate(${angle} 240 125)`}>
          <circle cx="240" cy="125" r={radius} stroke={primary} strokeOpacity="0.45" strokeWidth="1.4" fill="none" />
          <rect
            x={240 - radius * 0.65}
            y={125 - radius * 0.65}
            width={radius * 1.3}
            height={radius * 1.3}
            rx="12"
            stroke={secondary}
            strokeOpacity="0.42"
            strokeWidth="1.3"
            fill={primary}
            fillOpacity="0.04"
          />
          <circle cx={240 + radius} cy="125" r="4" fill={primary} />
        </g>
        <line x1="28" y1="196" x2="128" y2="196" stroke={primary} strokeWidth="2" strokeOpacity="0.7" />
        <text
          x="28"
          y="46"
          fill={primary}
          fontFamily="monospace"
          fontSize="11"
          letterSpacing="2.2"
          opacity="0.88"
        >
          {label.toUpperCase()}
        </text>
        <text
          x="28"
          y="222"
          fill="#f5f5f7"
          fontFamily="system-ui, sans-serif"
          fontWeight="600"
          fontSize="16"
          opacity="0.85"
        >
          {title.length > 26 ? `${title.slice(0, 25)}…` : title}
        </text>
      </svg>
    </div>
  );
}
