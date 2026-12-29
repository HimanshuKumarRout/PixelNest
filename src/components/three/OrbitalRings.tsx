import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ThemePreset } from '@/hooks/useTheme';

interface OrbitalRingsProps {
  theme: ThemePreset;
  isCompact: boolean;
  intensityRef: React.MutableRefObject<number>;
}

const RING_SPECS = [
  { radius: 1.72, tube: 0.011, tilt: [0.49, 0.25, 0.1] as const, speed: 0.36, useSecondary: false },
  { radius: 2.04, tube: 0.009, tilt: [-0.9, 0.32, 0.62] as const, speed: -0.26, useSecondary: true },
  { radius: 2.34, tube: 0.008, tilt: [1.28, -0.4, 0.2] as const, speed: 0.19, useSecondary: false },
];

const COLORS = {
  cyan: {
    primary: new THREE.Color('#38bdf8'),
    secondary: new THREE.Color('#818cf8'),
  },
  gold: {
    primary: new THREE.Color('#ffdb70'),
    secondary: new THREE.Color('#d4a84f'),
  },
};

export function OrbitalRings({ theme, isCompact, intensityRef }: OrbitalRingsProps) {
  const ringRefs = useRef<Array<THREE.Group | null>>([]);
  const nodeRefs = useRef<Array<THREE.Mesh | null>>([]);
  const matRefs = useRef<Array<THREE.MeshBasicMaterial | null>>([]);
  const nodeMatRefs = useRef<Array<THREE.MeshBasicMaterial | null>>([]);

  const activeSpecs = isCompact ? RING_SPECS.slice(0, 2) : RING_SPECS;

  const { geos, nodeGeo } = useMemo(() => {
    const rings = activeSpecs.map((spec) => new THREE.TorusGeometry(spec.radius, spec.tube, 10, 96));
    const node = new THREE.SphereGeometry(0.055, 12, 12);
    return { geos: rings, nodeGeo: node };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCompact]);

  useEffect(() => {
    return () => {
      geos.forEach((g) => g.dispose());
      nodeGeo.dispose();
    };
  }, [geos, nodeGeo]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const vis = intensityRef.current;
    const pal = COLORS[theme];
    const lerp = Math.min(1, delta * 3.5);

    activeSpecs.forEach((spec, idx) => {
      const grp = ringRefs.current[idx];
      if (grp) {
        grp.rotation.z += delta * spec.speed;
      }
      const node = nodeRefs.current[idx];
      if (node) {
        const angle = t * spec.speed * 1.8 + idx * 2.1;
        node.position.set(
          Math.cos(angle) * spec.radius,
          Math.sin(angle) * spec.radius,
          0,
        );
      }
      const mat = matRefs.current[idx];
      if (mat) {
        mat.color.lerp(spec.useSecondary ? pal.secondary : pal.primary, lerp);
        mat.opacity = (spec.useSecondary ? 0.58 : 0.78) * vis;
      }
      const nMat = nodeMatRefs.current[idx];
      if (nMat) {
        nMat.color.lerp(spec.useSecondary ? pal.secondary : pal.primary, lerp);
        nMat.opacity = 0.95 * vis;
      }
    });
  });

  return (
    <group>
      {activeSpecs.map((spec, idx) => (
        <group
          key={spec.radius}
          ref={(el) => {
            ringRefs.current[idx] = el;
          }}
          rotation={[spec.tilt[0], spec.tilt[1], spec.tilt[2]]}
        >
          <mesh geometry={geos[idx]}>
            <meshBasicMaterial
              ref={(el) => {
                matRefs.current[idx] = el;
              }}
              color={spec.useSecondary ? COLORS[theme].secondary : COLORS[theme].primary}
              transparent
              opacity={spec.useSecondary ? 0.36 : 0.48}
            />
          </mesh>
          <mesh
            ref={(el) => {
              nodeRefs.current[idx] = el;
            }}
            geometry={nodeGeo}
            position={[spec.radius, 0, 0]}
          >
            <meshBasicMaterial
              ref={(el) => {
                nodeMatRefs.current[idx] = el;
              }}
              color={spec.useSecondary ? COLORS[theme].secondary : COLORS[theme].primary}
              transparent
              opacity={0.95}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
