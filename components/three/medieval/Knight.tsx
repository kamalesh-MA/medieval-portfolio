"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/*
 * Knight Sentinel — Spectral Hybrid
 * Anchored at #about scroll depth.
 * Helmet + visor + chest plate + shield (with cross emblem) + sword.
 * Rotates Y-axis to face cursor like a sentinel tracking you.
 * Color locked: #a1a1aa (silver/steel)
 */
export default function Knight({ position = [-5, -16, -2] as [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  const STEEL = "#a1a1aa";
  const CYAN = "#00f0ff";
  const FILL_OPACITY = 0.12;
  const WIRE_OPACITY = 0.5;

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Knight tracks the cursor — rotates to face you
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.4,
        5, delta
      );
      // Subtle vertical tilt
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.1,
        4, delta
      );
    }
  });

  return (
    <group position={position}>
      <group ref={groupRef}>

        {/* ===== HELMET (sphere + visor slit) ===== */}
        {/* Fill */}
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.28, 8, 8]} />
          <meshStandardMaterial color={STEEL} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
        </mesh>
        {/* Wireframe */}
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.28, 8, 8]} />
          <meshBasicMaterial color={STEEL} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>
        {/* Visor slit */}
        <mesh position={[0, 1.18, 0.26]}>
          <boxGeometry args={[0.22, 0.04, 0.04]} />
          <meshBasicMaterial color={CYAN} transparent opacity={0.6} />
        </mesh>

        {/* ===== NECK ===== */}
        <mesh position={[0, 0.95, 0]}>
          <cylinderGeometry args={[0.1, 0.12, 0.15, 6]} />
          <meshBasicMaterial color={STEEL} wireframe transparent opacity={WIRE_OPACITY * 0.6} />
        </mesh>

        {/* ===== CHEST PLATE (tapered cylinder) ===== */}
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.25, 0.35, 0.8, 6]} />
          <meshStandardMaterial color={STEEL} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.25, 0.35, 0.8, 6]} />
          <meshBasicMaterial color={STEEL} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>

        {/* ===== WAIST / BELT ===== */}
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.32, 0.3, 0.12, 8]} />
          <meshBasicMaterial color={STEEL} wireframe transparent opacity={WIRE_OPACITY * 0.7} />
        </mesh>

        {/* ===== LEFT ARM — SHIELD ===== */}
        {/* Shield body (flattened circle) */}
        <mesh position={[-0.55, 0.5, 0.05]} rotation={[0, 0.3, 0]}>
          <circleGeometry args={[0.3, 6]} />
          <meshStandardMaterial color={STEEL} transparent opacity={FILL_OPACITY * 1.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[-0.55, 0.5, 0.05]} rotation={[0, 0.3, 0]}>
          <circleGeometry args={[0.3, 6]} />
          <meshBasicMaterial color={STEEL} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>
        {/* Shield cross emblem — vertical bar */}
        <mesh position={[-0.54, 0.5, 0.08]} rotation={[0, 0.3, 0]}>
          <boxGeometry args={[0.03, 0.4, 0.02]} />
          <meshBasicMaterial color={CYAN} transparent opacity={0.5} />
        </mesh>
        {/* Shield cross emblem — horizontal bar */}
        <mesh position={[-0.54, 0.55, 0.08]} rotation={[0, 0.3, 0]}>
          <boxGeometry args={[0.3, 0.03, 0.02]} />
          <meshBasicMaterial color={CYAN} transparent opacity={0.5} />
        </mesh>

        {/* ===== RIGHT ARM — SWORD ===== */}
        {/* Blade */}
        <mesh position={[0.45, 0.7, 0]} rotation={[0, 0, -0.15]}>
          <boxGeometry args={[0.04, 0.9, 0.015]} />
          <meshBasicMaterial color={STEEL} wireframe transparent opacity={WIRE_OPACITY * 0.8} />
        </mesh>
        {/* Crossguard */}
        <mesh position={[0.42, 0.22, 0]} rotation={[0, 0, -0.15]}>
          <boxGeometry args={[0.25, 0.04, 0.04]} />
          <meshBasicMaterial color={STEEL} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>
        {/* Grip */}
        <mesh position={[0.4, 0.1, 0]} rotation={[0, 0, -0.15]}>
          <cylinderGeometry args={[0.025, 0.025, 0.18, 6]} />
          <meshBasicMaterial color="#6b7280" wireframe transparent opacity={WIRE_OPACITY * 0.6} />
        </mesh>

      </group>
    </group>
  );
}
