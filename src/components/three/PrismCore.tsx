import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ThemePreset } from '@/hooks/useTheme';

interface PrismCoreProps {
  theme: ThemePreset;
  isCompact: boolean;
  intensityRef: React.MutableRefObject<number>;
}

const PALETTE = {
  cyan: {
    primary: new THREE.Color('#38bdf8'),
    secondary: new THREE.Color('#818cf8'),
    shell: new THREE.Color('#0f1d33'),
  },
  gold: {
    primary: new THREE.Color('#ffdb70'),
    secondary: new THREE.Color('#f59e0b'),
    shell: new THREE.Color('#281f10'),
  },
};

export function PrismCore({ theme, isCompact, intensityRef }: PrismCoreProps) {
  const outerRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const coreLightRef = useRef<THREE.Mesh>(null);

  const outerMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const wireMatRef = useRef<THREE.LineBasicMaterial>(null);
  const innerMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const nucleusMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const { outerGeo, edgesGeo, innerGeo, nucleusGeo } = useMemo(() => {
    const outer = new THREE.IcosahedronGeometry(1.18, isCompact ? 0 : 1);
    const edges = new THREE.EdgesGeometry(outer, 12);
    const inner = new THREE.OctahedronGeometry(0.64, 0);
    const nucleus = new THREE.OctahedronGeometry(0.24, 0);
    return { outerGeo: outer, edgesGeo: edges, innerGeo: inner, nucleusGeo: nucleus };
  }, [isCompact]);

  useEffect(() => {
    return () => {
      outerGeo.dispose();
      edgesGeo.dispose();
      innerGeo.dispose();
      nucleusGeo.dispose();
    };
  }, [outerGeo, edgesGeo, innerGeo, nucleusGeo]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const target = PALETTE[theme];
    const lerpFactor = Math.min(1, delta * 3.5);
    const vis = intensityRef.current;

    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.22;
      outerRef.current.rotation.x = Math.sin(t * 0.35) * 0.16;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = outerRef.current?.rotation.y ?? 0;
      wireRef.current.rotation.x = outerRef.current?.rotation.x ?? 0;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.42;
      innerRef.current.rotation.z += delta * 0.28;
      const pulse = 1 + Math.sin(t * 1.8) * 0.045;
      innerRef.current.scale.setScalar(pulse);
    }
    if (coreLightRef.current) {
      const corePulse = 1 + Math.sin(t * 2.6) * 0.14;
      coreLightRef.current.scale.setScalar(corePulse);
      coreLightRef.current.rotation.y += delta * 0.9;
    }

    if (outerMatRef.current) {
      outerMatRef.current.color.lerp(target.shell, lerpFactor);
      outerMatRef.current.emissive.lerp(target.secondary, lerpFactor);
      outerMatRef.current.emissiveIntensity = 0.48 * vis;
      outerMatRef.current.opacity = 0.62 * vis;
    }
    if (wireMatRef.current) {
      wireMatRef.current.color.lerp(target.primary, lerpFactor);
      wireMatRef.current.opacity = 0.92 * vis;
    }
    if (innerMatRef.current) {
      innerMatRef.current.color.lerp(target.secondary, lerpFactor);
      innerMatRef.current.emissive.lerp(target.primary, lerpFactor);
      innerMatRef.current.emissiveIntensity = (1.35 + Math.sin(t * 1.8) * 0.3) * vis;
      innerMatRef.current.opacity = 0.95 * vis;
    }
    if (nucleusMatRef.current) {
      nucleusMatRef.current.color.lerp(target.primary, lerpFactor);
      nucleusMatRef.current.opacity = 1 * vis;
    }
  });

  return (
    <group>
      <mesh ref={outerRef} geometry={outerGeo}>
        <meshPhysicalMaterial
          ref={outerMatRef}
          color={PALETTE[theme].shell}
          metalness={0.78}
          roughness={0.18}
          clearcoat={0.9}
          clearcoatRoughness={0.15}
          transparent
          opacity={0.62}
          flatShading
        />
      </mesh>
      <lineSegments ref={wireRef} geometry={edgesGeo} scale={1.015}>
        <lineBasicMaterial
          ref={wireMatRef}
          color={PALETTE[theme].primary}
          transparent
          opacity={0.92}
        />
      </lineSegments>
      <mesh ref={innerRef} geometry={innerGeo}>
        <meshStandardMaterial
          ref={innerMatRef}
          color={PALETTE[theme].secondary}
          emissive={PALETTE[theme].primary}
          emissiveIntensity={0.9}
          wireframe
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh ref={coreLightRef} geometry={nucleusGeo}>
        <meshBasicMaterial
          ref={nucleusMatRef}
          color={PALETTE[theme].primary}
          transparent
          opacity={0.95}
        />
      </mesh>
    </group>
  );
}
