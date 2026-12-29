import type { ThemePreset } from '@/hooks/useTheme';
import type { PostCategory } from '@/lib/schemas';
import { cn } from '@/lib/utils';

interface ArticleCoverProps {
  category: PostCategory;
  seed: number;
  readMinutes: number;
  theme: ThemePreset;
  featured?: boolean;
  className?: string;
}

const CATEGORY_META: Record<PostCategory, { code: string; label: string }> = {
  security: { code: 'SEC // 01', label: 'Security' },
  'ai-ml': { code: 'ML // 02', label: 'AI / ML' },
  engineering: { code: 'SYS // 03', label: 'Engineering' },
  python: { code: 'PY // 04', label: 'Python' },
  design: { code: 'UI // 05', label: 'Design' },
};

/**
 * Distinct topic-driven editorial SVG artwork for Writing & Technical Logs.
 * Every category gets its own visual language instead of identical card geometry.
 */
export function ArticleCover({
  category,
  seed,
  readMinutes,
  theme,
  featured = false,
  className,
}: ArticleCoverProps) {
  const primary = theme === 'cyan' ? '#38bdf8' : '#ffdb70';
  const secondary = theme === 'cyan' ? '#818cf8' : '#d4a84f';
  const gradId = `art-grad-${category}-${seed}-${theme}`;
  const meta = CATEGORY_META[category];

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-white/10 bg-[#0b0e14]',
        featured ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[240px]' : 'aspect-[16/9] w-full',
        className,
      )}
    >
      <svg
        viewBox="0 0 420 236"
        className="h-full w-full transition duration-500 group-hover:scale-[1.03]"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={gradId} cx="68%" cy="46%" r="65%">
            <stop offset="0%" stopColor={primary} stopOpacity="0.26" />
            <stop offset="55%" stopColor={secondary} stopOpacity="0.09" />
            <stop offset="100%" stopColor="#0b0e14" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="420" height="236" fill="#0b0e14" />
        <rect width="420" height="236" fill={`url(#${gradId})`} />

        {/* Subtle dot matrix background */}
        <g fill="rgba(255,255,255,0.06)">
          {Array.from({ length: 12 }).map((_, c) =>
            Array.from({ length: 7 }).map((__, r) => (
              <circle key={`${c}-${r}`} cx={24 + c * 34} cy={22 + r * 32} r="1" />
            )),
          )}
        </g>

        {/* Category-specific technical illustration */}
        {category === 'security' && (
          <g transform="translate(278 118)">
            <circle r="76" fill="none" stroke={primary} strokeOpacity="0.24" strokeWidth="1.1" strokeDasharray="4 6" />
            <circle r="54" fill="none" stroke={secondary} strokeOpacity="0.36" strokeWidth="1.3" />
            <path
              d="M0 -42 L34 -28 L34 6 C34 28 18 42 0 50 C-18 42 -34 28 -34 6 L-34 -28 Z"
              stroke={primary}
              strokeWidth="1.8"
              fill={primary}
              fillOpacity="0.08"
            />
            <rect x="-11" y="-2" width="22" height="18" rx="4" stroke={primary} strokeWidth="1.5" fill="none" />
            <path d="M-6 -2 V-9 A6 6 0 0 1 6 -9 V-2" stroke={secondary} strokeWidth="1.5" fill="none" />
            <line x1="-88" y1={((seed % 3) - 1) * 14} x2="88" y2={((seed % 3) - 1) * 14} stroke={primary} strokeOpacity="0.35" strokeWidth="1" />
          </g>
        )}

        {category === 'ai-ml' && (
          <g transform="translate(200 42)">
            {/* Neural layer connections */}
            {[36, 76, 116].map((y1) =>
              [24, 62, 100, 138].map((y2) => (
                <line
                  key={`a-${y1}-${y2}`}
                  x1="28"
                  y1={y1}
                  x2="108"
                  y2={y2}
                  stroke={secondary}
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />
              )),
            )}
            {[24, 62, 100, 138].map((y1) =>
              [50, 102].map((y2) => (
                <line
                  key={`b-${y1}-${y2}`}
                  x1="108"
                  y1={y1}
                  x2="180"
                  y2={y2}
                  stroke={primary}
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
              )),
            )}
            {[36, 76, 116].map((y) => (
              <circle key={`l1-${y}`} cx="28" cy={y} r="6" fill="#0b0e14" stroke={primary} strokeWidth="1.6" />
            ))}
            {[24, 62, 100, 138].map((y) => (
              <circle key={`l2-${y}`} cx="108" cy={y} r="6.5" fill={secondary} fillOpacity="0.22" stroke={secondary} strokeWidth="1.6" />
            ))}
            {[50, 102].map((y) => (
              <circle key={`l3-${y}`} cx="180" cy={y} r="7.5" fill={primary} fillOpacity="0.8" />
            ))}
          </g>
        )}

        {category === 'engineering' && (
          <g transform="translate(182 68)">
            <rect x="0" y="28" width="64" height="44" rx="8" stroke={primary} strokeOpacity="0.6" strokeWidth="1.5" fill={primary} fillOpacity="0.06" />
            <rect x="86" y="0" width="64" height="40" rx="8" stroke={secondary} strokeOpacity="0.55" strokeWidth="1.5" fill={secondary} fillOpacity="0.06" />
            <rect x="86" y="56" width="64" height="40" rx="8" stroke={secondary} strokeOpacity="0.55" strokeWidth="1.5" fill={secondary} fillOpacity="0.06" />
            <rect x="172" y="28" width="46" height="44" rx="8" stroke={primary} strokeOpacity="0.7" strokeWidth="1.5" fill={primary} fillOpacity="0.1" />
            <path d="M64 46 H75 V20 H86 M64 54 H75 V76 H86 M150 20 H161 V46 H172 M150 76 H161 V54 H172" stroke={primary} strokeOpacity="0.5" strokeWidth="1.3" fill="none" />
            <line x1="12" y1="44" x2="48" y2="44" stroke={primary} strokeOpacity="0.45" strokeWidth="2" />
            <line x1="12" y1="54" x2="36" y2="54" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
            <circle cx="195" cy="50" r="7" fill={primary} fillOpacity="0.85" />
          </g>
        )}

        {category === 'python' && (
          <g transform="translate(178 54)">
            <rect x="0" y="0" width="212" height="128" rx="12" stroke={primary} strokeOpacity="0.4" strokeWidth="1.4" fill="#0d111a" />
            <line x1="0" y1="26" x2="212" y2="26" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <circle cx="16" cy="13" r="3" fill={primary} fillOpacity="0.75" />
            <circle cx="28" cy="13" r="3" fill={secondary} fillOpacity="0.55" />
            <circle cx="40" cy="13" r="3" fill="rgba(255,255,255,0.25)" />
            <text x="16" y="54" fill={primary} fontFamily="monospace" fontSize="11">$ scan --tcp 22..443</text>
            <line x1="16" y1="70" x2="148" y2="70" stroke="rgba(255,255,255,0.28)" strokeWidth="3" strokeLinecap="round" />
            <line x1="16" y1="86" x2="178" y2="86" stroke={secondary} strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
            <line x1="16" y1="102" x2="112" y2="102" stroke={primary} strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {category === 'design' && (
          <g transform="translate(284 118)">
            <polygon points="0,-60 52,-30 52,30 0,60 -52,30 -52,-30" stroke={primary} strokeOpacity="0.65" strokeWidth="1.6" fill={primary} fillOpacity="0.06" />
            <polygon points="0,-34 30,-17 30,17 0,34 -30,17 -30,-17" stroke={secondary} strokeOpacity="0.6" strokeWidth="1.2" fill="none" />
            <line x1="0" y1="-60" x2="0" y2="60" stroke={primary} strokeOpacity="0.25" />
            <circle cx="0" cy="0" r="6" fill={primary} />
          </g>
        )}

        {/* Editorial metadata tag */}
        <text x="24" y="34" fill={primary} fontFamily="monospace" fontSize="11" letterSpacing="2">
          {meta.code}
        </text>
        <rect x="24" y="182" width="38" height="2.5" rx="1.25" fill={primary} opacity="0.8" />
        <text x="24" y="206" fill="#d4d8e1" fontFamily="monospace" fontSize="11" letterSpacing="1">
          {meta.label.toUpperCase()} · {readMinutes} MIN READ
        </text>
      </svg>
    </div>
  );
}
