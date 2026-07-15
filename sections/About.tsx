"use client";

import { motion } from "framer-motion";
import { User, Shield, Zap, Target, Star, Award } from "lucide-react";

export default function About() {
  // Mock biometric telemetry stats
  const biometricStats = [
    { label: "LOGICAL_THINKING", value: 98, icon: Zap, color: "from-blue-500 to-cyan-500" },
    { label: "CREATIVE_DIRECTION", value: 92, icon: Star, color: "from-purple-500 to-indigo-500" },
    { label: "OPTIMIZATION_FOCUS", value: 95, icon: Target, color: "from-cyan-500 to-teal-500" },
    { label: "SECURITY_ARCH", value: 88, icon: Shield, color: "from-blue-600 to-purple-600" }
  ];

  // Mock unlocked milestones achievements
  const achievements = [
    { title: "AI NAVIGATOR", desc: "Trained RL policies in Unreal Engine 5 to handle obstacle fields.", unlocked: true },
    { title: "SHADING VETERAN", desc: "Coded custom PBR and flake car paint shaders directly in HLSL.", unlocked: true },
    { title: "VOXEL ARCHITECT", desc: "Coded custom multi-threaded voxel terrain system in Unity using Job system.", unlocked: true }
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen py-24 px-6 max-w-7xl mx-auto flex flex-col justify-center font-rajdhani border-b border-white/[0.04]"
    >
      <div className="absolute top-1/2 left-1/4 w-80 h-80 ambient-glow-cyan -z-10 opacity-30" />

      {/* Section Title */}
      <div className="mb-16">
        <h2 className="text-sm tracking-[0.3em] text-accent-blue font-orbitron font-bold uppercase mb-2">
          [ SEGMENT: 01_BIOMETRIC_PROFILE ]
        </h2>
        <h3 className="text-3xl md:text-5xl font-orbitron font-black text-white uppercase tracking-wider">
          WHO IS KAMALESH G?
        </h3>
        <div className="w-12 h-1 bg-highlight-cyan mt-3" />
      </div>

      {/* Grid: Character Sheet Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Portrait Frame & Bio Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="border border-color glass-panel p-8 relative cyber-corners">
            
            {/* HUD Status tags */}
            <div className="absolute top-4 right-4 flex items-center space-x-2 text-[10px] tracking-widest text-highlight-cyan font-mono uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              <span>LINKED: OK</span>
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <div className="p-3 bg-accent-blue/10 border border-accent-blue/30 rounded">
                <User className="w-6 h-6 text-highlight-cyan" />
              </div>
              <div>
                <h4 className="font-orbitron font-bold text-lg text-white tracking-widest uppercase">
                  OBJECTIVE_OBJECT_DECLARED
                </h4>
                <p className="text-xs text-gray-500 tracking-wider">SECURE LEVEL: STAFF ENGINEER</p>
              </div>
            </div>

            <div className="space-y-4 text-gray-300 tracking-wide leading-relaxed text-sm md:text-base">
              <p>
                I am a specialized <strong className="text-highlight-cyan font-bold">AAA Game Developer & AI Engineer</strong> focused on writing highly optimized systems. I specialize in C#, C++, and Python, bridging high-level algorithmic artificial intelligence with raw GPU/CPU game loop architecture.
              </p>
              <p>
                My work spans designing scalable multiplayer backends, crafting procedural shader systems, training deep reinforcement learning flight models for drones, and coding immersive spatial VR games for Meta Quest.
              </p>
              <p>
                I believe that games are the ultimate testbed for engineering boundaries. Whether it's squeeze-optimizing polygon buffers in Blender, mapping 3D skeleton configurations from camera feeds, or building reactive gameplay modules using Unity's Job System, I aim to create cinematic systems that scale.
              </p>
            </div>
          </div>

          {/* Locked/Unlocked Achievements Panel */}
          <div className="border border-color glass-panel p-6 relative">
            <h4 className="font-orbitron font-bold text-xs tracking-[0.2em] text-accent-blue uppercase mb-4 flex items-center">
              <Award className="w-4 h-4 mr-2 text-highlight-cyan animate-pulse" />
              SYSTEM_MILESTONES_UNLOCKED
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {achievements.map((ach, idx) => (
                <div
                  key={idx}
                  className="p-4 border border-white/[0.05] bg-white/[0.01] rounded relative overflow-hidden group hover:border-highlight-cyan/20 transition-all duration-300"
                >
                  <div className="absolute top-2 right-2 text-[9px] font-mono tracking-widest text-emerald-400">
                    [ UNLOCKED ]
                  </div>
                  <h5 className="font-orbitron font-bold text-xs text-white tracking-wider mb-1 mt-2">
                    {ach.title}
                  </h5>
                  <p className="text-[10px] text-gray-500 leading-normal tracking-wide">
                    {ach.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Character Attributes Telemetry */}
        <div className="lg:col-span-5 border border-color glass-panel p-8 relative cyber-corners">
          <div className="border-b border-white/5 pb-4 mb-6">
            <h4 className="font-orbitron font-bold text-sm text-white tracking-widest uppercase">
              BIOMETRIC_TELEMETRY
            </h4>
            <p className="text-[10px] text-gray-500 tracking-wider font-mono">SPEC: LIVE_HARDWARE_FEED_SYS</p>
          </div>

          <div className="space-y-6">
            {biometricStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="flex items-center tracking-widest text-gray-400 font-medium">
                      <Icon className="w-3.5 h-3.5 mr-2 text-highlight-cyan" />
                      {stat.label}
                    </span>
                    <span className="text-highlight-cyan font-orbitron font-bold tracking-widest">
                      {stat.value}/100
                    </span>
                  </div>
                  {/* Glowing progress bar */}
                  <div className="h-2 w-full bg-gray-900 border border-gray-800 rounded-sm overflow-hidden p-[1px]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stat.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: idx * 0.1, ease: "easeOut" }}
                      className={`h-full bg-gradient-to-r ${stat.color} rounded-sm`}
                      style={{
                        boxShadow: "0 0 8px rgba(0, 240, 255, 0.2)"
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Hard Specifications block */}
          <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-2 gap-4 text-xs font-mono text-gray-500">
            <div>
              <span className="block text-gray-600 uppercase tracking-widest text-[9px] mb-1">HOST OS</span>
              <span className="text-gray-300 font-bold tracking-wider">WINDOWS / LINUX</span>
            </div>
            <div>
              <span className="block text-gray-600 uppercase tracking-widest text-[9px] mb-1">COMPILING</span>
              <span className="text-gray-300 font-bold tracking-wider">DOTS / BURST / GCC</span>
            </div>
            <div>
              <span className="block text-gray-600 uppercase tracking-widest text-[9px] mb-1">INPUT TELEMETRY</span>
              <span className="text-gray-300 font-bold tracking-wider">VR_XR / MOTION_HUD</span>
            </div>
            <div>
              <span className="block text-gray-600 uppercase tracking-widest text-[9px] mb-1">NEURAL DEVICE</span>
              <span className="text-gray-300 font-bold tracking-wider">CUDA / SHADER_CORES</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
