import { lazy, Suspense, useCallback, useState } from 'react';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';
import type { ThemePreset } from '@/hooks/useTheme';
import type { TabId } from '@/lib/utils';
import { StaticFallback } from './StaticFallback';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

const PrismScene = lazy(() => import('./PrismScene'));

interface SceneHostProps {
  theme: ThemePreset;
  activeTab: TabId;
  motionEnabled: boolean;
}

interface ActiveCanvasProps {
  theme: ThemePreset;
  activeTab: TabId;
  isCompact: boolean;
  motionEnabled: boolean;
}

/**
 * Mounted only while WebGL + 3D motion are enabled. Remounting on each
 * Calm -> 3D On toggle guarantees clean fresh `contextLost = false` state.
 */
function ActiveCanvasHost({ theme, activeTab, isCompact, motionEnabled }: ActiveCanvasProps) {
  const [contextLost, setContextLost] = useState(false);

  const handleContextLost = useCallback(() => setContextLost(true), []);
  const handleContextRestored = useCallback(() => setContextLost(false), []);

  const fallback = (
    <StaticFallback theme={theme} activeTab={activeTab} motionEnabled={motionEnabled} />
  );

  if (contextLost) {
    return fallback;
  }

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <PrismScene
          theme={theme}
          activeTab={activeTab}
          isCompact={isCompact}
          onContextLost={handleContextLost}
          onContextRestored={handleContextRestored}
        />
      </Suspense>
    </WebGLErrorBoundary>
  );
}

export function SceneHost({ theme, activeTab, motionEnabled }: SceneHostProps) {
  const { supported, isCompact } = useWebGLSupport();

  if (!supported || !motionEnabled) {
    return <StaticFallback theme={theme} activeTab={activeTab} motionEnabled={motionEnabled} />;
  }

  return (
    <ActiveCanvasHost
      theme={theme}
      activeTab={activeTab}
      isCompact={isCompact}
      motionEnabled={motionEnabled}
    />
  );
}
