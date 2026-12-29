import type { ThemePreset } from '@/hooks/useTheme';
import type { TabId } from '@/lib/utils';

interface StaticFallbackProps {
  theme: ThemePreset;
  activeTab: TabId;
  motionEnabled: boolean;
}

/**
 * Zero-GPU concentric SVG prism emblem shown when WebGL is unsupported,
 * context is lost, or reduced-motion mode is active.
 */
export function StaticFallback({ theme, activeTab, motionEnabled }: StaticFallbackProps) {
  const primary = theme === 'cyan' ? '#38bdf8' : '#ffdb70';
  const secondary = theme === 'cyan' ? '#818cf8' : '#d4a84f';
  const isAbout = activeTab === 'about';

  return (
    <div
      className="fixed inset-0 overflow-hidden"
      style={{ zIndex: 'var(--z-canvas)', pointerEvents: 'none' }}
      aria-hidden="true"
      data-testid="static-3d-fallback"
    >
      <div
        className="absolute right-[-60px] top-[6%] h-[420px] w-[420px] transition-opacity duration-500 sm:h-[520px] sm:w-[520px] lg:right-[6%] lg:top-[10%]"
        style={{ opacity: isAbout ? 0.85 : 0.2 }}
      >
        <svg viewBox="0 0 400 400" fill="none" className="h-full w-full">
          <defs>
            <radialGradient id="prismHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={primary} stopOpacity="0.28" />
              <stop offset="52%" stopColor={secondary} stopOpacity="0.09" />
              <stop offset="100%" stopColor="#0a0a0d" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="200" r="190" fill="url(#prismHalo)" />
          <g
            className={motionEnabled ? 'animate-orbit-slow' : ''}
            style={{ transformOrigin: '200px 200px' }}
          >
            <ellipse
              cx="200"
              cy="200"
              rx="154"
              ry="52"
              transform="rotate(-28 200 200)"
              stroke={primary}
              strokeOpacity="0.4"
              strokeWidth="1.25"
            />
            <circle cx="336" cy="128" r="4.5" fill={primary} />
          </g>
          <g
            className={motionEnabled ? 'animate-orbit-reverse' : ''}
            style={{ transformOrigin: '200px 200px' }}
          >
            <ellipse
              cx="200"
              cy="200"
              rx="168"
              ry="46"
              transform="rotate(34 200 200)"
              stroke={secondary}
              strokeOpacity="0.32"
              strokeWidth="1.25"
            />
            <circle cx="62" cy="108" r="3.5" fill={secondary} />
          </g>
          <g className={motionEnabled ? 'animate-pulse-soft' : ''} style={{ transformOrigin: '200px 200px' }}>
            <polygon
              points="200,98 288,149 288,251 200,302 112,251 112,149"
              stroke={primary}
              strokeOpacity="0.62"
              strokeWidth="1.8"
              fill={primary}
              fillOpacity="0.05"
            />
            <polygon
              points="200,136 255,168 255,232 200,264 145,232 145,168"
              stroke={secondary}
              strokeOpacity="0.52"
              strokeWidth="1.2"
            />
            <line x1="200" y1="98" x2="200" y2="302" stroke={primary} strokeOpacity="0.22" />
            <line x1="112" y1="149" x2="288" y2="251" stroke={secondary} strokeOpacity="0.22" />
            <line x1="288" y1="149" x2="112" y2="251" stroke={primary} strokeOpacity="0.22" />
            <circle cx="200" cy="200" r="9" fill={primary} fillOpacity="0.9" />
          </g>
        </svg>
      </div>
    </div>
  );
}
