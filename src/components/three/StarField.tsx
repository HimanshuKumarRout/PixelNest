import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ThemePreset } from '@/hooks/useTheme';

interface StarFieldProps {
  theme: ThemePreset;
  isCompact: boolean;
}

const ACCENT_HEX: Record<ThemePreset, THREE.Color> = {
  cyan: new THREE.Color('#38bdf8'),
  gold: new THREE.Color('#ffdb70'),
};

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function StarField({ theme, isCompact }: StarFieldProps) {
  const neutralRef = useRef<THREE.Points>(null);
  const accentRef = useRef<THREE.Points>(null);
  const accentMatRef = useRef<THREE.PointsMaterial>(null);

  const count = isCompact ? 220 : 620;
  const accentCount = Math.floor(count * 0.2);
  const neutralCount = count - accentCount;

  const { neutralGeo, accentGeo } = useMemo(() => {
    const rand = seededRandom(4219);
    const makeGeo = (n: number) => {
      const positions = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        positions[i * 3] = (rand() - 0.5) * 24;
        positions[i * 3 + 1] = (rand() - 0.5) * 16;
        positions[i * 3 + 2] = -2 - rand() * 14;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      return g;
    };
    return { neutralGeo: makeGeo(neutralCount), accentGeo: makeGeo(accentCount) };
  }, [neutralCount, accentCount]);

  useEffect(() => {
    return () => {
      neutralGeo.dispose();
      accentGeo.dispose();
    };
  }, [neutralGeo, accentGeo]);

  useFrame((_state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (neutralRef.current) {
      neutralRef.current.rotation.y += delta * 0.014;
      neutralRef.current.rotation.x += delta * 0.005;
    }
    if (accentRef.current) {
      accentRef.current.rotation.y -= delta * 0.022;
    }
    if (accentMatRef.current) {
      accentMatRef.current.color.lerp(ACCENT_HEX[theme], Math.min(1, delta * 3));
    }
  });

  return (
    <group>
      <points ref={neutralRef} geometry={neutralGeo}>
        <pointsMaterial
          color="#9aa3b2"
          size={0.048}
          sizeAttenuation
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </points>
      <points ref={accentRef} geometry={accentGeo}>
        <pointsMaterial
          ref={accentMatRef}
          color={ACCENT_HEX[theme]}
          size={0.068}
          sizeAttenuation
          transparent
          opacity={0.62}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
