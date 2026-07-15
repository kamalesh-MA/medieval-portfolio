"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/*
 * Spectral Dragon — Spectral Hybrid
 * Anchored at #research scroll depth.
 * Elongated body + neck/head chain + sine-wave flapping wings + undulating tail.
 * Color locked: #8b5cf6 (purple spectral)
 */
export default function Dragon({ position = [5, -64, -2] as [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Mesh>(null);
  const rightWingRef = useRef<THREE.Mesh>(null);
  const tailRefs = useRef<THREE.Mesh[]>([]);
  const timeRef = useRef(0);

  const PURPLE = "#8b5cf6";
  const CYAN = "#00f0ff";
  const FILL_OPACITY = 0.1;
  const WIRE_OPACITY = 0.45;

  // Wing triangle geometry (custom buffer geometry)
  const wingGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const vertices = new Float32Array([
      0, 0, 0,       // base (body attachment)
      1.2, 0.3, 0,   // wingtip top
      0.8, -0.3, 0.2 // wingtip bottom
    ]);
    geo.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Tail segment count
  const tailCount = 6;

  useFrame((state, delta) => {
    timeRef.current += delta;
    const t = timeRef.current;

    if (groupRef.current) {
      // Dragon banks/rolls toward cursor direction
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.3,
        4, delta
      );
      groupRef.current.rotation.z = THREE.MathUtils.damp(
        groupRef.current.rotation.z,
        -state.pointer.x * 0.15,
        5, delta
      );
      // Gentle floating
      groupRef.current.position.y = Math.sin(t * 1.0) * 0.12;
    }

    // Wings flap via sine wave
    if (leftWingRef.current) {
      leftWingRef.current.rotation.z = Math.sin(t * 2.5) * 0.35 + 0.1;
    }
    if (rightWingRef.current) {
      rightWingRef.current.rotation.z = -Math.sin(t * 2.5) * 0.35 - 0.1;
    }

    // Tail undulation
    tailRefs.current.forEach((seg, i) => {
      if (seg) {
        seg.position.y = Math.sin(t * 2.0 + i * 0.8) * 0.06;
        seg.position.x = Math.sin(t * 1.5 + i * 0.6) * 0.04;
      }
    });
  });

  return (
    <group position={position}>
      <group ref={groupRef}>

        {/* ===== BODY (elongated ellipsoid) ===== */}
        <mesh scale={[1, 0.5, 0.5]}>
          <sphereGeometry args={[0.6, 8, 8]} />
          <meshStandardMaterial color={PURPLE} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
        </mesh>
        <mesh scale={[1, 0.5, 0.5]}>
          <sphereGeometry args={[0.6, 8, 8]} />
          <meshBasicMaterial color={PURPLE} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>

        {/* ===== NECK (chain of smaller spheres angling up) ===== */}
        <mesh position={[0.55, 0.12, 0]}>
          <sphereGeometry args={[0.15, 6, 6]} />
          <meshBasicMaterial color={PURPLE} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>
        <mesh position={[0.72, 0.22, 0]}>
          <sphereGeometry args={[0.12, 6, 6]} />
          <meshBasicMaterial color={PURPLE} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>

        {/* ===== HEAD ===== */}
        <mesh position={[0.88, 0.3, 0]} scale={[1.3, 0.8, 0.8]}>
          <sphereGeometry args={[0.12, 6, 6]} />
          <meshStandardMaterial color={PURPLE} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.88, 0.3, 0]} scale={[1.3, 0.8, 0.8]}>
          <sphereGeometry args={[0.12, 6, 6]} />
          <meshBasicMaterial color={PURPLE} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>
        {/* Eyes */}
        <mesh position={[0.95, 0.33, 0.07]}>
          <sphereGeometry args={[0.02, 4, 4]} />
          <meshBasicMaterial color={CYAN} transparent opacity={0.8} />
        </mesh>
        <mesh position={[0.95, 0.33, -0.07]}>
          <sphereGeometry args={[0.02, 4, 4]} />
          <meshBasicMaterial color={CYAN} transparent opacity={0.8} />
        </mesh>

        {/* ===== LEFT WING (triangle, flapping) ===== */}
        <mesh
          ref={leftWingRef}
          position={[-0.1, 0.15, 0.25]}
          rotation={[Math.PI / 2, 0, 0]}
          geometry={wingGeo}
        >
          <meshStandardMaterial color={PURPLE} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
        </mesh>
        <mesh
          position={[-0.1, 0.15, 0.25]}
          rotation={[Math.PI / 2, 0, 0]}
          geometry={wingGeo}
        >
          <meshBasicMaterial color={PURPLE} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>

        {/* ===== RIGHT WING (mirrored triangle, flapping) ===== */}
        <mesh
          ref={rightWingRef}
          position={[-0.1, 0.15, -0.25]}
          rotation={[-Math.PI / 2, 0, 0]}
          geometry={wingGeo}
        >
          <meshStandardMaterial color={PURPLE} transparent opacity={FILL_OPACITY} side={THREE.DoubleSide} />
        </mesh>
        <mesh
          position={[-0.1, 0.15, -0.25]}
          rotation={[-Math.PI / 2, 0, 0]}
          geometry={wingGeo}
        >
          <meshBasicMaterial color={PURPLE} wireframe transparent opacity={WIRE_OPACITY} />
        </mesh>

        {/* ===== TAIL (chain of small spheres curving back) ===== */}
        {Array.from({ length: tailCount }, (_, i) => {
          const t_x = -0.55 - i * 0.18;
          const t_y = -0.05 - i * 0.03;
          const radius = 0.1 - i * 0.012;
          return (
            <mesh
              key={`tail-${i}`}
              ref={(el) => { if (el) tailRefs.current[i] = el; }}
              position={[t_x, t_y, 0]}
            >
              <sphereGeometry args={[Math.max(radius, 0.03), 6, 6]} />
              <meshBasicMaterial color={PURPLE} wireframe transparent opacity={WIRE_OPACITY * 0.7} />
            </mesh>
          );
        })}

      </group>
    </group>
  );
}
