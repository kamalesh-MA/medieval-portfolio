"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experienceData, ExperienceItem } from "@/data/experience";
import { Download, ChevronDown, ChevronUp, FileText, Calendar, Building } from "lucide-react";

export default function Resume() {
  const [activeFilter, setActiveFilter] = useState<"all" | "experience" | "education" | "achievement">("all");
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    "exp-1": true // Pre-expand the first item
  });

  const toggleNode = (id: string) => {
    setExpandedNodes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const filteredData = experienceData.filter(
    item => activeFilter === "all" || item.type === activeFilter
  );

  const filters = [
    { id: "all", label: "ALL HISTORY" },
    { id: "experience", label: "EXPERIENCE" },
    { id: "education", label: "EDUCATION" },
    { id: "achievement", label: "ACHIEVEMENTS" }
  ];

  return (
    <section
      id="resume"
      className="relative min-h-screen py-24 px-6 max-w-7xl mx-auto flex flex-col justify-center font-rajdhani border-b border-white/[0.04]"
    >
      <div className="absolute top-1/3 left-1/4 w-96 h-96 ambient-glow-purple -z-10 opacity-20" />

      {/* Section Title & PDF Download Trigger */}
      <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between">
        <div>
          <h2 className="text-sm tracking-[0.3em] text-accent-purple font-orbitron font-bold uppercase mb-2">
            [ SEGMENT: 05_ARCHIVE_RETRIEVAL ]
          </h2>
          <h3 className="text-3xl md:text-5xl font-orbitron font-black text-white uppercase tracking-wider">
            TIMELINE LOGS
          </h3>
          <div className="w-12 h-1 bg-accent-purple mt-3" />
        </div>
        
        {/* PDF Download Trigger */}
        <a
          href="/resume/resume.pdf"
          download="Kamalesh_G_Resume.pdf"
          className="mt-6 md:mt-0 inline-flex items-center space-x-2 px-6 py-2.5 border border-accent-purple/20 bg-accent-purple/5 text-accent-purple font-orbitron text-xs font-bold tracking-widest uppercase hover:bg-accent-purple/15 hover:shadow-[0_0_15px_rgba(139,92,246,0.25)] transition-all cursor-pointer rounded-sm"
        >
          <span>EXTRACT RESUME_PDF</span>
          <Download className="w-4 h-4" />
        </a>
      </div>

      {/* Filter Toggles */}
      <div className="flex flex-wrap gap-2 mb-12 border border-white/[0.05] p-2 glass-panel rounded-sm self-start">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id as any)}
            className={`px-4 py-2 text-[10px] md:text-xs font-orbitron font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer rounded-sm ${
              activeFilter === filter.id
                ? "bg-accent-purple text-white shadow-[0_0_10px_rgba(139,92,246,0.3)]"
                : "text-gray-400 hover:text-white hover:bg-white/[0.02]"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Interactive Vertical Timeline */}
      <div className="relative border-l border-white/[0.08] ml-4 md:ml-6 pl-6 md:pl-8 space-y-8 text-left">
        <AnimatePresence mode="popLayout">
          {filteredData.map((item, idx) => {
            const isExpanded = !!expandedNodes[item.id];
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                {/* Timeline Node circular bullet */}
                <div
                  className={`absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 flex items-center justify-center bg-black transition-all duration-300 z-10 ${
                    isExpanded 
                      ? "border-accent-purple shadow-[0_0_8px_rgba(139,92,246,0.8)] scale-110" 
                      : "border-white/20 hover:border-accent-purple"
                  }`}
                >
                  {isExpanded && <div className="w-1.5 h-1.5 rounded-full bg-highlight-cyan" />}
                </div>

                {/* Node details */}
                <div
                  onClick={() => toggleNode(item.id)}
                  className={`border glass-panel p-6 rounded-sm relative group cursor-pointer transition-all duration-300 ${
                    isExpanded 
                      ? "border-accent-purple/30 bg-accent-purple/[0.02]" 
                      : "border-white/[0.08] hover:border-white/20 hover:bg-white/[0.01]"
                  }`}
                >
                  {/* Top info row */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-white/5 pb-3 mb-4">
                    <div>
                      <h4 className="font-orbitron font-bold text-base text-white tracking-wide group-hover:text-highlight-cyan transition-colors">
                        {item.role}
                      </h4>
                      <p className="text-xs text-accent-purple font-semibold tracking-wider uppercase mt-0.5 flex items-center">
                        <Building className="w-3.5 h-3.5 mr-1 text-gray-500" />
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 text-[10px] tracking-wider text-gray-400 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-gray-600" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  {/* Short synopsis */}
                  <p className="text-xs text-gray-300 leading-relaxed tracking-wider">
                    {item.description}
                  </p>

                  {/* Expand icon */}
                  <div className="absolute bottom-4 right-4 text-gray-500 group-hover:text-white flex items-center space-x-1 text-[10px] tracking-widest font-orbitron">
                    <span>{isExpanded ? "COLLAPSE LOG" : "EXTRACT FULL LOG"}</span>
                    {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  </div>

                  {/* Expandable detailed logs */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden mt-4 pt-4 border-t border-white/5"
                      >
                        <h5 className="font-orbitron font-bold text-[10px] tracking-widest text-accent-purple uppercase mb-2">
                          SYSTEMS_CONTRIBUTIONS_REPORT
                        </h5>
                        <ul className="text-xs text-gray-400 space-y-2 leading-relaxed tracking-wider pr-10">
                          {item.bulletPoints.map((pt, i) => (
                            <li key={i} className="flex items-start">
                              <span className="text-highlight-cyan mr-2 font-bold font-mono">•</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

    </section>
  );
}
