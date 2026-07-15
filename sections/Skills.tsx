"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillsData, Skill } from "@/data/skills";
import { Code2, Gamepad2, Brain, MonitorPlay, Cloud } from "lucide-react";

export default function Skills() {
  const categories = [
    { id: "Languages", label: "LANGUAGES", icon: Code2 },
    { id: "Engines & Tools", label: "ENGINES & ART", icon: Gamepad2 },
    { id: "AI & ML", label: "INTELLIGENCE", icon: Brain },
    { id: "Graphics & Web", label: "GRAPHICS & WEB", icon: MonitorPlay },
    { id: "Cloud & DevOps", label: "CLOUD & DEVOPS", icon: Cloud }
  ];

  const [activeCategory, setActiveCategory] = useState("Languages");
  const filteredSkills = skillsData.filter(s => s.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative min-h-screen py-24 px-6 max-w-7xl mx-auto flex flex-col justify-center font-rajdhani border-b border-white/[0.04]"
    >
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 ambient-glow-purple -z-10 opacity-30" />

      {/* Section Title */}
      <div className="mb-16">
        <h2 className="text-sm tracking-[0.3em] text-accent-purple font-orbitron font-bold uppercase mb-2">
          [ SEGMENT: 02_CAPABILITIES_SHEET ]
        </h2>
        <h3 className="text-3xl md:text-5xl font-orbitron font-black text-white uppercase tracking-wider">
          SKILLSET ARCHITECTURE
        </h3>
        <div className="w-12 h-1 bg-accent-purple mt-3" />
      </div>

      {/* Skills Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Category Toggles */}
        <div className="lg:col-span-4 flex flex-col space-y-4">
          <div className="border border-color glass-panel p-4 rounded-sm flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 scrollbar-none">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`w-full flex items-center justify-start space-x-4 px-4 py-3.5 border transition-all duration-300 cursor-pointer rounded-sm text-left flex-shrink-0 lg:flex-shrink-1 min-w-[180px] lg:min-w-0 ${
                    isActive
                      ? "border-accent-purple bg-accent-purple/10 text-white shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                      : "border-white/10 text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/[0.02]"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-highlight-cyan" : "text-gray-500"}`} />
                  <span className="text-xs font-orbitron font-bold tracking-widest uppercase">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick HUD metrics summary */}
          <div className="hidden lg:block border border-color glass-panel p-6 relative rounded-sm flex-1">
            <h4 className="font-orbitron font-bold text-xs tracking-widest text-accent-purple uppercase mb-3">
              COMPILER STATS
            </h4>
            <ul className="text-xs font-mono space-y-2 text-gray-500">
              <li>• STACK ALIGNMENT: SOLID_PRINCIPLES</li>
              <li>• DATA RETRIEVAL: MEMORY_OPTIMIZED</li>
              <li>• GRAPHICS DEPT: HLSL / SHADERS_WEBGL</li>
              <li>• THREAD PROCESS: BURST_COMPILED</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Skill Detail Bars */}
        <div className="lg:col-span-8 border border-color glass-panel p-8 relative cyber-corners rounded-sm flex flex-col justify-between min-h-[400px]">
          
          <div className="absolute top-4 right-4 text-[10px] tracking-widest text-accent-purple font-mono uppercase">
            ACTIVE_PANEL: {activeCategory.toUpperCase()}
          </div>

          <div className="space-y-8 flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                {filteredSkills.map((skill, idx) => (
                  <div key={skill.name} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                    
                    {/* Skill Info */}
                    <div className="md:col-span-4">
                      <div className="flex justify-between items-center md:block">
                        <h4 className="font-orbitron font-bold text-sm text-white tracking-widest uppercase">
                          {skill.name}
                        </h4>
                        <span className="text-highlight-cyan font-orbitron text-xs font-bold tracking-widest md:block md:mt-1">
                          {skill.level}%
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-400 leading-relaxed tracking-wider mt-1.5 hidden md:block">
                        {skill.description}
                      </p>
                    </div>

                    {/* Progress Bar & Highlights */}
                    <div className="md:col-span-8 space-y-3">
                      {/* Animated slide bar */}
                      <div className="h-2 w-full bg-gray-900 border border-gray-800 rounded-sm overflow-hidden p-[1px]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-accent-purple via-indigo-500 to-highlight-cyan rounded-sm shadow-[0_0_8px_rgba(168,85,247,0.3)]"
                        />
                      </div>
                      {/* Highlights tag nodes */}
                      <div className="flex flex-wrap gap-1.5">
                        {skill.highlights.map((h, i) => (
                          <span
                            key={i}
                            className="text-[9px] tracking-wider font-mono px-2 py-0.5 border border-white/[0.04] bg-white/[0.01] text-gray-400 rounded-sm uppercase"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] tracking-widest text-gray-600 font-mono">
            <span>METRICS LOGGED ON {new Date().toLocaleDateString()}</span>
            <span>SYSTEM CORE v3.1</span>
          </div>

        </div>

      </div>
    </section>
  );
}
