"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/*
 * Medieval Castle — Spectral Hybrid
 * Anchored at #system (Hero) scroll depth.
 * Two towers + connecting wall + crenellations + torch ember particles.
 * Colors locked: stone #6b7280, torch fire #ff6b00
 */
export default function Castle({ position = [5, 0, -2] as [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const embersRef = useRef<THREE.Points>(null);

  const STONE = "#6b7280";
  const FIRE = "#ff6b00";
  const FILL_OPACITY = 0.12;
  const WIRE_OPACITY = 0.5;

  // Torch ember particles
  const emberCount = 30;
  const emberPositions = useMemo(() => {
    const pos = new Float32Array(emberCount * 3);
    for (let i = 0; i < emberCount; i++) {
      // Spawn near tower tops
      const tower = i % 2 === 0 ? -0.8 : 0.8;
      pos[i * 3] = tower + (Math.random() - 0.5) * 0.3;
      pos[i * 3 + 1] = 1.0 + Math.random() * 0.8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Damped tilt toward cursor — weighty game-menu feel
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.15,
        5, delta
      );
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.08,
        4, delta
      );
    }

    // Animate ember particles rising
    if (embersRef.current) {
      const posAttr = embersRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < emberCount; i++) {
        arr[i * 3 + 1] += delta * 0.8; // Rise
        arr[i * 3] += Math.sin(Date.now() * 0.003 + i) * delta * 0.15; // Drift
        if (arr[i * 3 + 1] > 2.5) {
          // Reset to tower top
          const tower = i % 2 === 0 ? -0.8 : 0.8;
          arr[i * 3] = tower + (Math.random() - 0.5) * 0.3;
          arr[i * 3 + 1] = 1.0;
        }
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group position={position}>
      <group ref={groupRef}>

        {/* ===== LEFT TOWER ===== */}
        {/* Fill */}
        <mesh position={[-0.8, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.35, 2.0, 8]} />
          <meshStandardMaterial color={STONE} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
        </mesh>
        {/* Wireframe */}
        <mesh position={[-0.8, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.35, 2.0, 8]} />
          <meshBasicMaterial color={STONE} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>

        {/* ===== RIGHT TOWER ===== */}
        <mesh position={[0.8, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.35, 2.0, 8]} />
          <meshStandardMaterial color={STONE} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.8, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.35, 2.0, 8]} />
          <meshBasicMaterial color={STONE} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>

        {/* ===== CONNECTING WALL ===== */}
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[1.6, 1.2, 0.25]} />
          <meshStandardMaterial color={STONE} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[1.6, 1.2, 0.25]} />
          <meshBasicMaterial color={STONE} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>

        {/* ===== CRENELLATIONS (left tower top) ===== */}
        {[-0.95, -0.8, -0.65].map((x, i) => (
          <group key={`cren-l-${i}`}>
            <mesh position={[x, 1.15, 0]}>
              <boxGeometry args={[0.1, 0.2, 0.1]} />
              <meshBasicMaterial color={STONE} wireframe transparent opacity={WIRE_OPACITY} />
            </mesh>
          </group>
        ))}
        {/* Crenellations (right tower top) */}
        {[0.65, 0.8, 0.95].map((x, i) => (
          <group key={`cren-r-${i}`}>
            <mesh position={[x, 1.15, 0]}>
              <boxGeometry args={[0.1, 0.2, 0.1]} />
              <meshBasicMaterial color={STONE} wireframe transparent opacity={WIRE_OPACITY} />
            </mesh>
          </group>
        ))}

        {/* ===== GATEHOUSE ARCH ===== */}
        <mesh position={[0, -0.55, 0.15]}>
          <boxGeometry args={[0.35, 0.5, 0.08]} />
          <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.3} />
        </mesh>

        {/* ===== TORCH FIRE EMBER PARTICLES ===== */}
        <points ref={embersRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[emberPositions, 3]}
              count={emberCount}
              array={emberPositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.06}
            color={FIRE}
            transparent
            opacity={0.7}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>

      </group>
    </group>
  );
}
