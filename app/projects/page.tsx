"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { projectsData, Project } from "@/data/projects";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Search, SlidersHorizontal, ArrowLeft, Terminal } from "lucide-react";

// SSR-safe client tools
const CustomCursor = dynamic(() => import("@/components/layout/CustomCursor"), { ssr: false });
const LenisScroll = dynamic(() => import("@/components/layout/LenisScroll"), { ssr: false });

export default function ProjectsGallery() {
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState<"all" | "game" | "vr" | "ai" | "art">("all");
  const [sortBy, setSortBy] = useState<"name" | "newest">("newest");

  // Filtering logic
  const filtered = projectsData.filter(project => {
    const matchesSearch = 
      project.title.toLowerCase().includes(search.toLowerCase()) || 
      project.techStack.some(t => t.toLowerCase().includes(search.toLowerCase())) ||
      project.subtitle.toLowerCase().includes(search.toLowerCase());
      
    const matchesCategory = filterCat === "all" || project.category === filterCat;

    return matchesSearch && matchesCategory;
  });

  // Sorting
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "name") {
      return a.title.localeCompare(b.title);
    }
    // Newest is default based on sequence in array (apex survival is 10mo, configs is 4mo, drone is 8mo, etc.)
    return 0; // maintain array declaration order
  });

  const categories = [
    { id: "all", label: "ALL METRICS" },
    { id: "game", label: "GAMEPLAY_LOGS" },
    { id: "vr", label: "VR_XR_SYSTEMS" },
    { id: "ai", label: "NEURAL_NET_AI" },
    { id: "art", label: "3D_ART_RENDERS" }
  ];

  return (
    <div className="relative min-h-screen text-white bg-[#050505] selection:bg-highlight-cyan selection:text-black font-rajdhani pt-24 pb-12">
      <LenisScroll />
      <CustomCursor />
      <div className="scanlines" />
      <Navbar />

      {/* Background glow grids */}
      <div className="absolute top-20 right-20 w-96 h-96 ambient-glow-blue -z-10 opacity-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Breadcrumb back to dashboard */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs font-orbitron font-bold tracking-widest text-accent-blue hover:text-highlight-cyan transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>RETURN TO CENTRAL_DASHBOARD</span>
          </Link>
        </div>

        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-sm tracking-[0.3em] text-highlight-cyan font-orbitron font-bold uppercase mb-2">
            [ CATALOG: PROJECTS_DATABASE_ARCHIVE ]
          </h2>
          <h3 className="text-3xl md:text-5xl font-orbitron font-black text-white uppercase tracking-wider">
            PROJECT LIBRARY
          </h3>
          <p className="text-xs text-gray-500 tracking-widest mt-2 uppercase">
            DISPLAYING {sorted.length} CLASSIFIED MISSIONS IN DYNAMICS ARCHIVE
          </p>
        </div>

        {/* Filters & Search HUD */}
        <div className="border border-color glass-panel p-6 rounded-sm mb-12 flex flex-col lg:flex-row gap-6 justify-between items-stretch">
          
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-3 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search by mission name or tech stack keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-black/40 border border-white/10 focus:border-highlight-cyan focus:outline-none pl-11 pr-4 py-2.5 text-xs tracking-wider text-white font-mono rounded-sm"
            />
          </div>

          {/* Filters tabs and sort */}
          <div className="flex flex-wrap gap-4 items-center">
            
            {/* Category selection */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFilterCat(cat.id as any)}
                  className={`px-3 py-1.5 text-[10px] font-orbitron font-bold tracking-widest uppercase transition-all duration-300 border cursor-pointer rounded-sm ${
                    filterCat === cat.id
                      ? "border-highlight-cyan bg-highlight-cyan/10 text-highlight-cyan shadow-[0_0_10px_rgba(0,240,255,0.2)]"
                      : "border-white/10 text-gray-400 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Sort options */}
            <div className="flex items-center space-x-2 border border-white/10 bg-black/20 px-3 py-1.5 rounded-sm">
              <SlidersHorizontal className="h-3.5 w-3.5 text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent border-none text-[10px] tracking-widest text-gray-300 font-orbitron font-bold uppercase focus:outline-none cursor-pointer"
              >
                <option value="newest" className="bg-zinc-950">NEWEST LOGS</option>
                <option value="name" className="bg-zinc-950">SORT BY NAME</option>
              </select>
            </div>

          </div>

        </div>

        {/* Dynamic Project Grid */}
        {sorted.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sorted.map((project, idx) => (
              <div
                key={project.slug}
                className="border border-white/[0.08] glass-panel rounded-sm relative flex flex-col justify-between overflow-hidden group hover:border-highlight-cyan/30 hover:shadow-[0_12px_40px_rgba(0,0,0,0.8),_0_0_20px_rgba(0,82,255,0.15)] transition-all"
              >
                <div>
                  <div className="h-44 bg-gradient-to-br from-black to-zinc-950 border-b border-white/[0.08] flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid-backdrop opacity-10" />
                    <Terminal className="w-10 h-10 text-white/5 group-hover:text-highlight-cyan/20 group-hover:scale-110 transition-all duration-500" />
                    <div className={`absolute top-4 left-4 border px-2 py-0.5 rounded-sm text-[8px] tracking-widest font-orbitron font-bold uppercase ${
                      project.category === "game" ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/5" :
                      project.category === "vr" ? "border-purple-500/30 text-purple-400 bg-purple-500/5" :
                      project.category === "ai" ? "border-cyan-500/30 text-cyan-400 bg-cyan-500/5" :
                      "border-amber-500/30 text-amber-400 bg-amber-500/5"
                    }`}>
                      {project.category}
                    </div>
                  </div>

                  <div className="p-6 space-y-4 text-left">
                    <div>
                      <h4 className="font-orbitron font-bold text-lg text-white group-hover:text-highlight-cyan transition-colors">
                        {project.title}
                      </h4>
                      <p className="text-[10px] text-accent-blue font-semibold tracking-wider uppercase mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-xs text-gray-400 leading-relaxed tracking-wider h-16 overflow-hidden">
                      {project.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-1">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[9px] tracking-wider font-mono px-2 py-0.5 border border-white/[0.04] bg-white/[0.02] text-gray-500 rounded-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-white/[0.04] flex items-center justify-between">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-xs font-orbitron font-bold tracking-widest text-highlight-cyan hover:text-white flex items-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <span>LAUNCH REPORT</span>
                  </Link>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-gray-500 hover:text-white"
                    >
                      GITHUB
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-color border-dashed p-12 text-center text-gray-500 tracking-widest uppercase text-xs rounded">
            No missions found matching the diagnostic criteria.
          </div>
        )}

      </div>

      <Footer />
    </div>
  );
}
