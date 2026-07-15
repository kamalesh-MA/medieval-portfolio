"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Medieval figure imports
import Castle from "./medieval/Castle";
import Knight from "./medieval/Knight";
import Weapons from "./medieval/Weapons";
import Crown from "./medieval/Crown";
import Dragon from "./medieval/Dragon";
import Scroll from "./medieval/Scroll";

export default function NebulaParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const count = 2200;

  // Track mouse coordinates for velocity
  const prevMouse = useRef({ x: 0, y: 0 });
  const mouseVelocity = useRef({ x: 0, y: 0 });
  const timeRef = useRef(0);

  // Initialize particle base coordinates, live coordinates, and colors once
  // Includes warm ember-colored particles alongside existing blue/purple/cyan
  const [basePositions, positions, colors] = useMemo(() => {
    const basePos = new Float32Array(count * 3);
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    
    const colorChoices = [
      new THREE.Color("#0052ff"), // Electric Blue
      new THREE.Color("#8b5cf6"), // Purple
      new THREE.Color("#00f0ff"), // Cyan
      new THREE.Color("#ff6b00"), // Torch fire (ember warmth)
      new THREE.Color("#fbbf24"), // Crown gold (warm sparkle)
    ];

    for (let i = 0; i < count; i++) {
      // Cylinder/spherical distribution spread across massive vertical range
      // to cover all scroll depths where medieval figures live
      const radius = Math.random() * 20 + 3;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 220; // Extended range to cover scroll depths

      const px = Math.cos(theta) * radius;
      const py = y;
      const pz = Math.sin(theta) * radius;

      basePos[i * 3] = px;
      basePos[i * 3 + 1] = py;
      basePos[i * 3 + 2] = pz;

      pos[i * 3] = px;
      pos[i * 3 + 1] = py;
      pos[i * 3 + 2] = pz;

      // Weighted color selection: 70% cool (blue/purple/cyan), 30% warm (fire/gold)
      const roll = Math.random();
      const color = roll < 0.3
        ? colorChoices[Math.floor(Math.random() * 2) + 3] // warm
        : colorChoices[Math.floor(Math.random() * 3)];    // cool
      cols[i * 3] = color.r;
      cols[i * 3 + 1] = color.g;
      cols[i * 3 + 2] = color.b;
    }

    return [basePos, pos, cols];
  }, []);

  useFrame((state, delta) => {
    // 1. Accumulate elapsed time manually (bypass deprecated Clock)
    timeRef.current += delta;
    const time = timeRef.current;

    // 2. Calculate cursor velocity vector per frame
    const dx = state.pointer.x - prevMouse.current.x;
    const dy = state.pointer.y - prevMouse.current.y;
    prevMouse.current.x = state.pointer.x;
    prevMouse.current.y = state.pointer.y;

    // Smooth velocity with lerp to create decay/flow latency
    mouseVelocity.current.x = THREE.MathUtils.lerp(mouseVelocity.current.x, dx / (delta || 0.016), 0.1);
    mouseVelocity.current.y = THREE.MathUtils.lerp(mouseVelocity.current.y, dy / (delta || 0.016), 0.1);

    // 3. Animate particles undulations & warp stretches
    const points = pointsRef.current;
    if (points) {
      // Rotate the whole system slowly
      points.rotation.y = time * 0.025;
      points.rotation.x = THREE.MathUtils.lerp(points.rotation.x, state.pointer.y * 0.1, 0.05);

      const positionsAttr = points.geometry.attributes.position as THREE.BufferAttribute;
      const arr = positionsAttr.array as Float32Array;

      const warpFactor = 0.25; // Warp stretch sensitivity

      for (let i = 0; i < count; i++) {
        const idx = i * 3;
        const bx = basePositions[idx];
        const by = basePositions[idx + 1];
        const bz = basePositions[idx + 2];

        // Core waves offset
        const dist = Math.sqrt(bx * bx + bz * bz);
        const wave = Math.sin(time * 0.7 + dist * 0.25) * 0.12;

        // Dynamic coordinate warp based on cursor velocities
        const warpX = mouseVelocity.current.x * warpFactor * (1.0 + Math.sin(time + i * 0.1));
        const warpY = mouseVelocity.current.y * warpFactor * (1.0 + Math.cos(time + i * 0.1));

        arr[idx] = bx + warpX;
        arr[idx + 1] = by + wave + warpY;
        arr[idx + 2] = bz;
      }
      positionsAttr.needsUpdate = true;
    }
  });

  /*
   * Scroll-depth Y positions for medieval figures.
   * Camera descends at: camera.y = -scrollY * 0.016
   * Each section is ~900-1100px tall, so spacing ≈ 16 Y-units apart.
   * Figures alternate left/right (X = ±5) to avoid blocking centered text.
   *
   * #system  (Hero)     → Castle     Y=0,   X=+5  (right)
   * #about   (About)    → Knight     Y=-16, X=-5  (left)
   * #skills  (Skills)   → Weapons    Y=-32, X=+5  (right)
   * #projects (Projects) → Crown     Y=-48, X=-5  (left)
   * #research (Research) → Dragon    Y=-64, X=+5  (right)
   * #resume  (Resume)   → (transition zone — no figure)
   * #contact (Contact)  → Scroll     Y=-96, X=-5  (left)
   */

  return (
    <>
      {/* 3D Points particle field with mouse-velocity warp */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={count}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
            count={count}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          vertexColors
          transparent
          opacity={0.65}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Medieval Figures — Spectral Hybrid, mapped to scroll depths */}
      <Castle   position={[5,   0,   -2]} />
      <Knight   position={[-5, -16,  -2]} />
      <Weapons  position={[5,  -32,  -2]} />
      <Crown    position={[-5, -48,  -2]} />
      <Dragon   position={[5,  -64,  -2]} />
      {/* #resume at Y≈-80 is intentionally a transition zone — no figure */}
      <Scroll   position={[-5, -96,  -2]} />
    </>
  );
}
