"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { projectsData, Project } from "@/data/projects";
import { ExternalLink, Eye, Sparkles } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export default function Projects() {
  const featured = projectsData.slice(0, 3); // Highlight top 3 as featured

  return (
    <section
      id="projects"
      className="relative min-h-screen py-24 px-6 max-w-7xl mx-auto flex flex-col justify-center font-rajdhani border-b border-white/[0.04]"
    >
      <div className="absolute top-1/4 left-1/3 w-96 h-96 ambient-glow-blue -z-10 opacity-25" />

      {/* Section Title */}
      <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between">
        <div>
          <h2 className="text-sm tracking-[0.3em] text-accent-blue font-orbitron font-bold uppercase mb-2">
            [ SEGMENT: 03_PROJECT_LAUNCHER ]
          </h2>
          <h3 className="text-3xl md:text-5xl font-orbitron font-black text-white uppercase tracking-wider">
            FEATURED MISSIONS
          </h3>
          <div className="w-12 h-1 bg-highlight-cyan mt-3" />
        </div>
        
        {/* Link to all projects */}
        <Link
          href="/projects"
          className="mt-6 md:mt-0 inline-flex items-center space-x-2 px-6 py-2.5 border border-highlight-cyan/20 bg-highlight-cyan/5 text-highlight-cyan font-orbitron text-xs font-bold tracking-widest uppercase hover:bg-highlight-cyan/15 hover:shadow-[0_0_15px_rgba(0,240,255,0.25)] transition-all cursor-pointer rounded-sm"
        >
          <span>VIEW FULL ARCHIVE GALLERY</span>
          <Eye className="w-4 h-4" />
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featured.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

// Interactive Project Card with mouse move light hover & 3D tilt simulation
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [lightPos, setLightPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative coordinates
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Map coordinates to percentage (for ambient card light positioning)
    const lightX = (mouseX / width) * 100;
    const lightY = (mouseY / height) * 100;
    setLightPos({ x: lightX, y: lightY });

    // Rotate bounds (-8 to 8 degrees)
    const rotateY = ((mouseX - width / 2) / (width / 2)) * 8;
    const rotateX = -((mouseY - height / 2) / (height / 2)) * 8;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setLightPos({ x: 50, y: 50 });
  };

  const categoryColor = {
    game: "border-emerald-500/30 text-emerald-400 bg-emerald-500/5",
    vr: "border-purple-500/30 text-purple-400 bg-purple-500/5",
    ai: "border-cyan-500/30 text-cyan-400 bg-cyan-500/5",
    art: "border-amber-500/30 text-amber-400 bg-amber-500/5"
  }[project.category];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: "transform 0.1s ease-out, box-shadow 0.3s ease",
      }}
      className="border border-white/[0.08] glass-panel rounded-sm relative flex flex-col justify-between overflow-hidden group hover:border-highlight-cyan/30 hover:shadow-[0_12px_40px_rgba(0,0,0,0.8),_0_0_20px_rgba(0,82,255,0.15)]"
    >
      
      {/* Light Overlay reactive to mouse */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${lightPos.x}% ${lightPos.y}%, rgba(0, 240, 255, 0.12) 0%, transparent 60%)`,
        }}
      />

      <div>
        {/* Top Graphic Panel - CSS styling wrapper */}
        <div className="h-44 bg-gradient-to-br from-black to-zinc-950 border-b border-white/[0.08] flex items-center justify-center relative overflow-hidden group-hover:from-zinc-950 group-hover:to-black transition-all">
          <div className="absolute inset-0 bg-grid-backdrop opacity-15" />
          
          {/* Neon Grid overlay for volumetric 3D look */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[110%] h-[110%] border border-accent-blue/10 rounded-full scale-75 group-hover:scale-90 transition-transform duration-700" />
            <div className="w-[90%] h-[90%] border border-accent-purple/10 rounded-full scale-75 group-hover:scale-95 transition-transform duration-700" />
            <div className="absolute bottom-2 left-3 font-mono text-[9px] text-gray-600 tracking-wider">
              ASSET_ID: KG_{project.slug.slice(0, 5).toUpperCase()}
            </div>
            <Sparkles className="w-8 h-8 text-white/10 group-hover:text-highlight-cyan/30 group-hover:scale-125 transition-all duration-500" />
          </div>
          
          {/* Category Chip */}
          <div className={`absolute top-4 left-4 border px-2.5 py-0.5 rounded-sm text-[9px] tracking-widest font-orbitron font-bold uppercase ${categoryColor}`}>
            {project.category}
          </div>
        </div>

        {/* Content details */}
        <div className="p-6 space-y-4">
          <div>
            <h4 className="font-orbitron font-bold text-lg text-white group-hover:text-highlight-cyan transition-colors tracking-wide">
              {project.title}
            </h4>
            <p className="text-[10px] text-accent-blue font-semibold tracking-wider mt-0.5 uppercase">
              {project.subtitle}
            </p>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed tracking-wider h-16 overflow-hidden">
            {project.shortDescription}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[9px] tracking-wider font-mono px-2 py-0.5 border border-white/[0.04] bg-white/[0.02] text-gray-500 rounded-sm"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="text-[9px] font-mono px-2 py-0.5 text-gray-600 font-bold">
                +{project.techStack.length - 4} MORE
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Launch Actions */}
      <div className="px-6 py-4 border-t border-white/[0.04] flex items-center justify-between">
        
        {/* Deep dive report link */}
        <Link
          href={`/projects/${project.slug}`}
          className="text-xs font-orbitron font-bold tracking-widest text-highlight-cyan hover:text-white flex items-center space-x-1.5 transition-colors cursor-pointer"
        >
          <span>LAUNCH REPORT</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>

        {/* Code assets link */}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 text-gray-500 hover:text-white border border-transparent hover:border-white/10 hover:bg-white/[0.02] rounded transition-all"
            title="Launch GitHub Repository"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
        )}
      </div>

    </motion.div>
  );
}
