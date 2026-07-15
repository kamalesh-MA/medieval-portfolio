"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/*
 * Medieval Scroll / Banner — Spectral Hybrid
 * Anchored at #contact scroll depth.
 * Parchment body + roll cylinders at ends + floating rune particles.
 * Color locked: #d4a574 (parchment tan), #00f0ff (rune glow)
 */
export default function Scroll({ position = [-5, -96, -2] as [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const runesRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);

  const PARCHMENT = "#d4a574";
  const RUNE = "#00f0ff";
  const FILL_OPACITY = 0.12;
  const WIRE_OPACITY = 0.45;

  // Rune particles floating around the scroll
  const runeCount = 18;
  const runeBase = useMemo(() => {
    const pos = new Float32Array(runeCount * 3);
    for (let i = 0; i < runeCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 1.5;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 1.2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.8;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    timeRef.current += delta;
    const t = timeRef.current;

    if (groupRef.current) {
      // Scroll faces camera with slight tilt from cursor
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.2,
        5, delta
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.1,
        4, delta
      );
      // Gentle float
      groupRef.current.position.y = Math.sin(t * 1.2) * 0.06;
    }

    // Animate rune particles — slow drift and pulse
    if (runesRef.current) {
      const posAttr = runesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < runeCount; i++) {
        arr[i * 3] += Math.sin(t * 0.5 + i * 0.7) * delta * 0.15;
        arr[i * 3 + 1] += Math.cos(t * 0.4 + i * 0.9) * delta * 0.1;
        // Soft boundary reset
        if (Math.abs(arr[i * 3]) > 1.2) arr[i * 3] *= 0.9;
        if (Math.abs(arr[i * 3 + 1]) > 0.9) arr[i * 3 + 1] *= 0.9;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group position={position}>
      <group ref={groupRef}>

        {/* ===== PARCHMENT BODY (flattened box) ===== */}
        <mesh>
          <boxGeometry args={[1.0, 1.3, 0.03]} />
          <meshStandardMaterial color={PARCHMENT} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
        </mesh>
        <mesh>
          <boxGeometry args={[1.0, 1.3, 0.03]} />
          <meshBasicMaterial color={PARCHMENT} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>

        {/* ===== TOP ROLL ===== */}
        <mesh position={[0, 0.7, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, 1.1, 8]} />
          <meshStandardMaterial color={PARCHMENT} transparent opacity={FILL_OPACITY * 1.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.7, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, 1.1, 8]} />
          <meshBasicMaterial color={PARCHMENT} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>

        {/* ===== BOTTOM ROLL ===== */}
        <mesh position={[0, -0.7, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, 1.1, 8]} />
          <meshStandardMaterial color={PARCHMENT} transparent opacity={FILL_OPACITY * 1.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.7, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, 1.1, 8]} />
          <meshBasicMaterial color={PARCHMENT} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>

        {/* ===== RUNE GLOW PARTICLES ===== */}
        <points ref={runesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[runeBase, 3]}
              count={runeCount}
              array={runeBase}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.05}
            color={RUNE}
            transparent
            opacity={0.5}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>

      </group>
    </group>
  );
}
