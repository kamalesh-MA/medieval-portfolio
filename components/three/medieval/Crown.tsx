"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/*
 * King's Crown — Spectral Hybrid
 * Anchored at #projects scroll depth.
 * Torus band + 5 cone points + gem spheres + orbiting golden sparkle particles.
 * Color locked: #fbbf24 (golden)
 */
export default function Crown({ position = [-5, -48, -2] as [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const sparklesRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);

  const GOLD = "#fbbf24";
  const CYAN = "#00f0ff";
  const FILL_OPACITY = 0.15;
  const WIRE_OPACITY = 0.55;

  // Orbiting sparkle particles
  const sparkleCount = 20;
  const sparkleBase = useMemo(() => {
    const angles = new Float32Array(sparkleCount);
    const radii = new Float32Array(sparkleCount);
    const heights = new Float32Array(sparkleCount);
    const pos = new Float32Array(sparkleCount * 3);
    for (let i = 0; i < sparkleCount; i++) {
      angles[i] = (i / sparkleCount) * Math.PI * 2;
      radii[i] = 0.7 + Math.random() * 0.4;
      heights[i] = (Math.random() - 0.5) * 0.6;
    }
    return { angles, radii, heights, pos };
  }, []);

  // Crown point positions (5 points, radially placed)
  const pointAngles = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => (i / 5) * Math.PI * 2);
  }, []);

  useFrame((state, delta) => {
    timeRef.current += delta;
    const t = timeRef.current;

    if (groupRef.current) {
      // Gentle floating rotation + mouse tilt
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        t * 0.15 + state.pointer.x * 0.25,
        5, delta
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.12,
        4, delta
      );
      // Gentle float
      groupRef.current.position.y = Math.sin(t * 1.5) * 0.08;
    }

    // Animate orbiting sparkles
    if (sparklesRef.current) {
      const posAttr = sparklesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < sparkleCount; i++) {
        const angle = sparkleBase.angles[i] + t * 0.8;
        const r = sparkleBase.radii[i];
        arr[i * 3] = Math.cos(angle) * r;
        arr[i * 3 + 1] = sparkleBase.heights[i] + Math.sin(t * 2 + i) * 0.05;
        arr[i * 3 + 2] = Math.sin(angle) * r;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group position={position}>
      <group ref={groupRef}>

        {/* ===== CROWN BAND (torus) ===== */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.45, 0.06, 6, 12]} />
          <meshStandardMaterial color={GOLD} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.45, 0.06, 6, 12]} />
          <meshBasicMaterial color={GOLD} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>

        {/* ===== 5 CROWN POINTS (cones) ===== */}
        {pointAngles.map((angle, i) => {
          const x = Math.cos(angle) * 0.45;
          const z = Math.sin(angle) * 0.45;
          return (
            <group key={`point-${i}`}>
              {/* Cone point */}
              <mesh position={[x, 0.25, z]}>
                <coneGeometry args={[0.06, 0.3, 4]} />
                <meshStandardMaterial color={GOLD} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
              </mesh>
              <mesh position={[x, 0.25, z]}>
                <coneGeometry args={[0.06, 0.3, 4]} />
                <meshBasicMaterial color={GOLD} wireframe transparent opacity={WIRE_OPACITY} />
              </mesh>
              {/* Gem at base of point */}
              <mesh position={[x, 0.08, z]}>
                <sphereGeometry args={[0.035, 6, 6]} />
                <meshBasicMaterial color={CYAN} transparent opacity={0.6} />
              </mesh>
            </group>
          );
        })}

        {/* ===== ORBITING SPARKLE PARTICLES ===== */}
        <points ref={sparklesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[sparkleBase.pos, 3]}
              count={sparkleCount}
              array={sparkleBase.pos}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.04}
            color={GOLD}
            transparent
            opacity={0.6}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>

      </group>
    </group>
  );
}
