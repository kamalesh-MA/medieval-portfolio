import Link from "next/link";
import { researchData } from "@/data/research";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowLeft, FileText, Play, Network } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export default function ResearchArchive() {
  return (
    <div className="relative min-h-screen text-white bg-[#050505] selection:bg-highlight-cyan selection:text-black font-rajdhani pt-24 pb-12">
      <div className="scanlines" />
      <Navbar />

      {/* Background ambient lighting */}
      <div className="absolute top-24 left-24 w-96 h-96 ambient-glow-blue -z-10 opacity-15" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs font-orbitron font-bold tracking-widest text-accent-blue hover:text-highlight-cyan transition-colors"
          >
            <ArrowLeft className="w-4.5 h-4.5" />
            <span>RETURN TO CENTRAL_DASHBOARD</span>
          </Link>
        </div>

        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-sm tracking-[0.3em] text-highlight-cyan font-orbitron font-bold uppercase mb-2">
            [ CATALOG: NEURAL_RESEARCH_DATABASE ]
          </h2>
          <h3 className="text-3xl md:text-5xl font-orbitron font-black text-white uppercase tracking-wider">
            RESEARCH ARCHIVE
          </h3>
          <p className="text-xs text-gray-500 tracking-widest mt-2 uppercase">
            DISPLAYING {researchData.length} CLASSIFIED AI INTEL REPORTS
          </p>
        </div>

        {/* Papers list */}
        <div className="space-y-12">
          {researchData.map((paper, idx) => (
            <div
              key={paper.id}
              className="border border-white/[0.08] glass-panel p-8 relative rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-8 hover:border-highlight-cyan/20 transition-all duration-300 text-left"
            >
              {/* Schematic panel */}
              <div className="lg:col-span-4 border border-dashed border-white/10 rounded bg-white/[0.01] p-6 relative flex flex-col items-center justify-center min-h-[220px] overflow-hidden group">
                <div className="absolute inset-0 bg-grid-backdrop opacity-10" />
                <div className="w-20 h-20 rounded-full border border-highlight-cyan/20 flex items-center justify-center relative scale-75 group-hover:scale-90 transition-all duration-700">
                  <div className="absolute inset-2 border border-dashed border-accent-purple/20 rounded-full animate-[spin_8s_linear_infinite]" />
                  <Network className="w-6 h-6 text-highlight-cyan/40" />
                </div>
                <div className="mt-4 text-center font-mono text-[9px] text-gray-500 tracking-wider">
                  <div className="font-bold text-gray-400">SCHEMATIC_0{idx + 1}</div>
                  <div>DEVICE: EDGE_AI_DEVICE</div>
                </div>
              </div>

              {/* Text detail */}
              <div className="lg:col-span-8 space-y-6">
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

                <div className="space-y-2">
                  <h5 className="font-orbitron font-bold text-xs tracking-widest text-accent-blue uppercase">
                    ABSTRACT_ANALYSIS
                  </h5>
                  <p className="text-xs text-gray-300 leading-relaxed tracking-wider">
                    {paper.abstract}
                  </p>
                </div>

                <div className="space-y-2">
                  <h5 className="font-orbitron font-bold text-xs tracking-widest text-accent-blue uppercase">
                    KEY_CONTRIBUTIONS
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
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      <Footer />
    </div>
  );
}
