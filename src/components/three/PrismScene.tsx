import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import type { ThemePreset } from '@/hooks/useTheme';
import type { TabId } from '@/lib/utils';
import { OrbitalRings } from './OrbitalRings';
import { PrismCore } from './PrismCore';
import { StarField } from './StarField';

interface PrismSceneProps {
  theme: ThemePreset;
  activeTab: TabId;
  isCompact: boolean;
  onContextLost: () => void;
  onContextRestored: () => void;
}

interface RigProps {
  theme: ThemePreset;
  activeTab: TabId;
  isCompact: boolean;
}

function SceneRig({ theme, activeTab, isCompact }: RigProps) {
  const anchorRef = useRef<THREE.Group>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const intensityRef = useRef(activeTab === 'about' ? 1 : 0.22);
  const { size } = useThree();

  const accentTarget = theme === 'cyan' ? '#38bdf8' : '#ffdb70';
  const secondaryTarget = theme === 'cyan' ? '#818cf8' : '#d4a84f';
  const accentColorRef = useRef(new THREE.Color(accentTarget));

  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onScroll = () => {
      scrollRef.current = Math.min(1, window.scrollY / Math.max(window.innerHeight, 600));
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const isAbout = activeTab === 'about';
    const targetIntensity = isAbout ? (isCompact ? 0.24 : 1.0) : 0.08;
    intensityRef.current = THREE.MathUtils.lerp(intensityRef.current, targetIntensity, delta * 3.5);

    const anchor = anchorRef.current;
    if (anchor) {
      const desktopX = size.width >= 1280 ? 2.85 : size.width >= 1024 ? 2.35 : 0;
      const targetX = isAbout ? desktopX : desktopX + 0.8;
      const targetY =
        (isCompact ? -1.15 : 0.92) + Math.sin(t * 0.7) * 0.1 - scrollRef.current * 0.95;
      const targetZ = isAbout ? (isCompact ? -2.4 : -0.2) : -4.2;
      const targetScale = isCompact ? 0.62 : isAbout ? 0.86 : 0.68;

      anchor.position.x = THREE.MathUtils.lerp(anchor.position.x, targetX, delta * 2.8);
      anchor.position.y = THREE.MathUtils.lerp(anchor.position.y, targetY, delta * 2.8);
      anchor.position.z = THREE.MathUtils.lerp(anchor.position.z, targetZ, delta * 2.8);
      const nextScale = THREE.MathUtils.lerp(anchor.scale.x, targetScale, delta * 3.0);
      anchor.scale.setScalar(nextScale);

      const rotTargetY = pointerRef.current.x * 0.34;
      const rotTargetX = -pointerRef.current.y * 0.24;
      anchor.rotation.y = THREE.MathUtils.lerp(anchor.rotation.y, rotTargetY, delta * 2.6);
      anchor.rotation.x = THREE.MathUtils.lerp(anchor.rotation.x, rotTargetX, delta * 2.6);
    }

    if (rimLightRef.current) {
      accentColorRef.current.set(accentTarget);
      rimLightRef.current.color.lerp(accentColorRef.current, delta * 3.5);
    }
  });

  return (
    <>
      <ambientLight intensity={0.28} />
      <directionalLight position={[4, 5, 6]} intensity={2.1} color="#eef3ff" />
      <pointLight
        ref={rimLightRef}
        position={[-4, -2, 4]}
        intensity={16}
        distance={16}
        color={accentTarget}
      />
      <pointLight position={[4, -3, -3]} intensity={9} distance={14} color={secondaryTarget} />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="ring"
          intensity={2}
          position={[0, 5, 2]}
          scale={8}
          color={accentTarget}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          position={[-5, 2, 4]}
          scale={[6, 4, 1]}
          color="#d8e7ff"
        />
        <Lightformer
          form="circle"
          intensity={1.8}
          position={[5, -3, 3]}
          scale={4}
          color={secondaryTarget}
        />
      </Environment>

      <StarField theme={theme} isCompact={isCompact} />

      <group ref={anchorRef} position={[isCompact ? 0 : 2.85, isCompact ? -1.15 : 0.92, isCompact ? -2.4 : -0.2]}>
        <PrismCore theme={theme} isCompact={isCompact} intensityRef={intensityRef} />
        <OrbitalRings theme={theme} isCompact={isCompact} intensityRef={intensityRef} />
      </group>
    </>
  );
}

export default function PrismScene({
  theme,
  activeTab,
  isCompact,
  onContextLost,
  onContextRestored,
}: PrismSceneProps) {
  const [hidden, setHidden] = useState(false);
  const unmountedRef = useRef(false);
  const listenerCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    unmountedRef.current = false;
    const onVis = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      unmountedRef.current = true;
      document.removeEventListener('visibilitychange', onVis);
      listenerCleanupRef.current?.();
      listenerCleanupRef.current = null;
    };
  }, []);

  return (
    <div
      className="fixed inset-0"
      style={{ zIndex: 'var(--z-canvas)', pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <Canvas
        dpr={isCompact ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 7.6], fov: 44, near: 0.1, far: 60 }}
        gl={{
          alpha: true,
          antialias: !isCompact,
          powerPreference: 'high-performance',
        }}
        frameloop={hidden ? 'demand' : 'always'}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          dom.style.pointerEvents = 'none';
          const handleLost = (e: Event) => {
            if (unmountedRef.current) return;
            e.preventDefault();
            onContextLost();
          };
          const handleRestored = () => {
            if (unmountedRef.current) return;
            onContextRestored();
          };
          dom.addEventListener('webglcontextlost', handleLost, false);
          dom.addEventListener('webglcontextrestored', handleRestored, false);
          listenerCleanupRef.current = () => {
            dom.removeEventListener('webglcontextlost', handleLost, false);
            dom.removeEventListener('webglcontextrestored', handleRestored, false);
          };
        }}
      >
        <SceneRig theme={theme} activeTab={activeTab} isCompact={isCompact} />
      </Canvas>
    </div>
  );
}
