"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/*
 * Floating Weapons Rack — Spectral Hybrid
 * Anchored at #skills scroll depth.
 * Sword + battle-axe + war hammer, each hovering and spinning independently.
 * Color locked: #a1a1aa (silver/steel)
 */
export default function Weapons({ position = [5, -32, -2] as [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const swordRef = useRef<THREE.Group>(null);
  const axeRef = useRef<THREE.Group>(null);
  const hammerRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  const STEEL = "#a1a1aa";
  const STONE = "#6b7280";
  const WIRE_OPACITY = 0.5;
  const FILL_OPACITY = 0.12;

  useFrame((state, delta) => {
    timeRef.current += delta;
    const t = timeRef.current;

    // Parent group reacts to cursor
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.2,
        4, delta
      );
    }

    // Each weapon spins independently + hovers
    if (swordRef.current) {
      swordRef.current.rotation.y = t * 0.5;
      swordRef.current.position.y = Math.sin(t * 1.2) * 0.1;
    }
    if (axeRef.current) {
      axeRef.current.rotation.y = t * 0.4 + 2;
      axeRef.current.position.y = Math.sin(t * 1.0 + 1) * 0.12;
    }
    if (hammerRef.current) {
      hammerRef.current.rotation.y = t * 0.35 + 4;
      hammerRef.current.position.y = Math.sin(t * 0.8 + 2) * 0.1;
    }
  });

  return (
    <group position={position}>
      <group ref={groupRef}>

        {/* ===== SWORD (center) ===== */}
        <group ref={swordRef} position={[0, 0.3, 0]}>
          {/* Blade */}
          <mesh position={[0, 0.5, 0]}>
            <boxGeometry args={[0.05, 1.0, 0.015]} />
            <meshStandardMaterial color={STEEL} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.5, 0]}>
            <boxGeometry args={[0.05, 1.0, 0.015]} />
            <meshBasicMaterial color={STEEL} wireframe transparent opacity={WIRE_OPACITY} />
          </mesh>
          {/* Crossguard */}
          <mesh position={[0, -0.05, 0]}>
            <boxGeometry args={[0.3, 0.04, 0.04]} />
            <meshBasicMaterial color={STEEL} wireframe transparent opacity={WIRE_OPACITY} />
          </mesh>
          {/* Grip */}
          <mesh position={[0, -0.22, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.3, 6]} />
            <meshBasicMaterial color={STONE} wireframe transparent opacity={WIRE_OPACITY * 0.7} />
          </mesh>
          {/* Pommel */}
          <mesh position={[0, -0.4, 0]}>
            <sphereGeometry args={[0.04, 6, 6]} />
            <meshBasicMaterial color={STEEL} wireframe transparent opacity={WIRE_OPACITY} />
          </mesh>
        </group>

        {/* ===== BATTLE-AXE (left) ===== */}
        <group ref={axeRef} position={[-1.0, 0, 0]}>
          {/* Shaft */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 1.2, 6]} />
            <meshBasicMaterial color={STONE} wireframe transparent opacity={WIRE_OPACITY * 0.7} />
          </mesh>
          {/* Axe head (wedge — cone) */}
          <mesh position={[0.15, 0.35, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.25, 0.3, 4]} />
            <meshStandardMaterial color={STEEL} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0.15, 0.35, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <coneGeometry args={[0.25, 0.3, 4]} />
            <meshBasicMaterial color={STEEL} wireframe transparent opacity={WIRE_OPACITY} />
          </mesh>
        </group>

        {/* ===== WAR HAMMER (right) ===== */}
        <group ref={hammerRef} position={[1.0, 0, 0]}>
          {/* Shaft */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 1.2, 6]} />
            <meshBasicMaterial color={STONE} wireframe transparent opacity={WIRE_OPACITY * 0.7} />
          </mesh>
          {/* Hammer head (box) */}
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[0.3, 0.18, 0.18]} />
            <meshStandardMaterial color={STEEL} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[0.3, 0.18, 0.18]} />
            <meshBasicMaterial color={STEEL} wireframe transparent opacity={WIRE_OPACITY} />
          </mesh>
        </group>

      </group>
    </group>
  );
}
