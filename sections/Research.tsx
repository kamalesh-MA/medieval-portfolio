"use client";

import { motion } from "framer-motion";
import { researchData, ResearchPaper } from "@/data/research";
import { FileText, Play, Cpu, Network } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export default function Research() {
  return (
    <section
      id="research"
      className="relative min-h-screen py-24 px-6 max-w-7xl mx-auto flex flex-col justify-center font-rajdhani border-b border-white/[0.04]"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/3 w-80 h-80 ambient-glow-blue -z-10 opacity-15" />

      {/* Section Title */}
      <div className="mb-16">
        <h2 className="text-sm tracking-[0.3em] text-accent-blue font-orbitron font-bold uppercase mb-2">
          [ SEGMENT: 04_NEURAL_RESEARCH ]
        </h2>
        <h3 className="text-3xl md:text-5xl font-orbitron font-black text-white uppercase tracking-wider">
          ACADEMIC & R&D INITIATIVES
        </h3>
        <div className="w-12 h-1 bg-highlight-cyan mt-3" />
      </div>

      {/* Research Grid */}
      <div className="space-y-12">
        {researchData.map((paper, index) => (
          <ResearchBlock key={paper.id} paper={paper} index={index} />
        ))}
      </div>
    </section>
  );
}

function ResearchBlock({ paper, index }: { paper: ResearchPaper; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="border border-white/[0.08] glass-panel p-8 relative rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-8 hover:border-highlight-cyan/20 transition-all duration-300"
    >
      {/* Left Column: Blueprint Schematic */}
      <div className="lg:col-span-4 border border-dashed border-white/10 rounded bg-white/[0.01] p-6 relative flex flex-col items-center justify-center min-h-[220px] overflow-hidden group">
        <div className="absolute inset-0 bg-grid-backdrop opacity-10" />
        
        {/* Animated blueprint vector graphics using simple CSS */}
        <div className="w-24 h-24 rounded-full border border-highlight-cyan/20 flex items-center justify-center relative scale-75 group-hover:scale-90 transition-transform duration-700">
          <div className="absolute inset-2 border border-dashed border-accent-purple/20 rounded-full animate-[spin_10s_linear_infinite]" />
          <div className="absolute inset-6 border border-highlight-cyan/30 rounded-full" />
          <Network className="w-6 h-6 text-highlight-cyan/40 group-hover:text-highlight-cyan transition-colors" />
        </div>
        
        <div className="mt-4 text-center font-mono text-[9px] text-gray-500 tracking-wider">
          <div className="font-bold text-gray-400">NETWORK_SCHEMATIC: v1.8.4</div>
          <div>WEIGHTS: {paper.slug.includes("drone") ? "PPO_MODEL_DEPLOYED" : "TFLITE_FLOAT16_QUANTIZED"}</div>
        </div>

        <div className="absolute top-2 left-2 p-1.5 bg-black/40 border border-white/[0.08] rounded text-[8px] tracking-widest text-accent-blue font-mono font-semibold uppercase">
          [ SCHEMATIC_0{index + 1} ]
        </div>
      </div>

      {/* Right Column: Abstract & Contributions */}
      <div className="lg:col-span-8 space-y-6 text-left">
        <div>
          <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
            <span className="px-2 py-0.5 border border-highlight-cyan/30 bg-highlight-cyan/5 rounded-sm text-[9px] font-mono text-highlight-cyan tracking-wider font-semibold uppercase">
              {paper.date}
            </span>
            <span className="text-[10px] text-gray-500 font-mono tracking-wider font-semibold uppercase">
              {paper.journal}
            </span>
          </div>
          
          <h4 className="font-orbitron font-bold text-lg md:text-xl text-white hover:text-highlight-cyan transition-colors tracking-wide leading-snug">
            {paper.title}
          </h4>
          
          <p className="text-[11px] text-gray-400 font-semibold tracking-wider uppercase mt-1">
            Authors: {paper.authors.join(", ")}
          </p>
        </div>

        {/* Abstract */}
        <div className="space-y-2">
          <h5 className="font-orbitron font-bold text-xs tracking-widest text-accent-blue uppercase">
            ABSTRACT_ANALYSIS
          </h5>
          <p className="text-xs text-gray-300 leading-relaxed tracking-wider">
            {paper.abstract}
          </p>
        </div>

        {/* Contributions */}
        <div className="space-y-2">
          <h5 className="font-orbitron font-bold text-xs tracking-widest text-accent-blue uppercase">
            KEY_R&D_CONTRIBUTIONS
          </h5>
          <ul className="text-xs text-gray-400 space-y-2 tracking-wider">
            {paper.contributions.map((contr, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-highlight-cyan mr-2 font-bold font-mono">[{idx + 1}]</span>
                <span>{contr}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech stacks & Action links */}
        <div className="pt-4 border-t border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1">
            {paper.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[9px] tracking-wider font-mono px-2 py-0.5 border border-white/[0.04] bg-white/[0.01] text-gray-500 rounded-sm"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            {paper.arXivUrl && (
              <a
                href={paper.arXivUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-xs font-orbitron font-bold tracking-widest text-highlight-cyan hover:text-white transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>ARXIV_LOG</span>
              </a>
            )}
            {paper.codeUrl && (
              <a
                href={paper.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-xs font-orbitron font-bold tracking-widest text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>CODEBASE</span>
              </a>
            )}
            {paper.demoUrl && (
              <a
                href={paper.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-xs font-orbitron font-bold tracking-widest text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>PLAY_DEMO</span>
              </a>
            )}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
