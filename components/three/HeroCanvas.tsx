"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import NebulaParticles from "./NebulaParticles";
import * as THREE from "three";

// 3D Camera Scroll depth and Mouse Parallax manager
function ScrollParallax() {
  const scrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      scrollY.current = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useFrame((state) => {
    // Camera descends downwards proportional to window scroll
    const targetY = -scrollY.current * 0.016;
    
    // Mouse hover offsets (parallax depth)
    const targetX = state.pointer.x * 1.5;
    const targetZ = 13.5 - Math.abs(state.pointer.x) * 0.5; // subtle zoom out on edges

    // Lerp positions for high-frequency motion dampening
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY + (state.pointer.y * 0.8), 0.05);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.05);

    // Keep focus aligned ahead of the scroll viewport
    state.camera.lookAt(new THREE.Vector3(0, targetY, 0));
  });

  return null;
}

// Volumetric pointLight following the cursor coordinates
function MouseSpotlight() {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (lightRef.current) {
      // Map 2D pointer to 3D space tracking camera scroll heights
      lightRef.current.position.x = state.pointer.x * 8;
      lightRef.current.position.y = state.camera.position.y + state.pointer.y * 5;
    }
  });

  return (
    <pointLight
      ref={lightRef}
      intensity={3.0}
      distance={14}
      color="#00f0ff"
      decay={2}
    />
  );
}

export default function HeroCanvas() {
  return (
    <div className="fixed inset-0 w-full h-full -z-10 bg-transparent overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 14], fov: 65 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, depth: true }}
      >
        <ambientLight intensity={0.35} />
        
        {/* Cool-toned backdrop lights (existing) */}
        <pointLight position={[8, 5, -8]} intensity={1.5} color="#0052ff" />
        <pointLight position={[-8, -5, -8]} intensity={1.2} color="#8b5cf6" />
        
        {/* Warm amber torch light — medieval atmosphere */}
        <pointLight position={[4, 2, 3]} intensity={1.0} color="#ff6b00" distance={18} decay={2} />
        
        {/* Dynamic mouse flow light cursor tracking */}
        <MouseSpotlight />
        
        {/* Fog — slightly warmer tint for medieval atmosphere */}
        <fog attach="fog" args={["#0a0a0f", 8, 22]} />
        
        {/* Parallax scroll director */}
        <ScrollParallax />

        {/* 3D particles + medieval figures */}
        <NebulaParticles />

      </Canvas>

      {/* CSS Vignette overlay — darkened edges for cinematic framing.
          Applied here (inside HeroCanvas wrapper) to avoid modifying app/globals.css. */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: "radial-gradient(ellipse at center, transparent 55%, rgba(10, 10, 15, 0.7) 100%)",
        }}
      />
    </div>
  );
}
