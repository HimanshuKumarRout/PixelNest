import type { ReactNode } from 'react';
import { useTilt } from '@/hooks/useTilt';
import { cn } from '@/lib/utils';

interface TiltCardProps {
  children: ReactNode;
  motionEnabled: boolean;
  className?: string;
  maxTiltDeg?: number;
  onClick?: () => void;
  asButton?: boolean;
  ariaLabel?: string;
}

export function TiltCard({
  children,
  motionEnabled,
  className,
  maxTiltDeg = 6,
  onClick,
  asButton = false,
  ariaLabel,
}: TiltCardProps) {
  const { ref, onMouseMove, onMouseLeave } = useTilt<HTMLDivElement>(motionEnabled, maxTiltDeg);

  if (asButton || onClick) {
    return (
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-label={ariaLabel}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick?.();
          }
        }}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className={cn(
          'glass-card tilt-spotlight cursor-pointer text-left transition-transform duration-200 ease-out will-change-transform',
          className,
        )}
      >
        <div className="relative z-[2]">{children}</div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn(
        'glass-card tilt-spotlight transition-transform duration-200 ease-out will-change-transform',
        className,
      )}
    >
      <div className="relative z-[2]">{children}</div>
    </div>
  );
}
