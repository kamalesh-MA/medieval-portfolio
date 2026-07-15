import Link from "next/link";
import { notFound } from "next/navigation";
import { projectsData } from "@/data/projects";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowLeft, Terminal, Cpu, ShieldCheck, Download, Code, Play } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Pre-render pages statically at compile time for maximum speed
export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const catColor = {
    game: "text-emerald-400 bg-emerald-500/5 border-emerald-500/20",
    vr: "text-purple-400 bg-purple-500/5 border-purple-500/20",
    ai: "text-cyan-400 bg-cyan-500/5 border-cyan-500/20",
    art: "text-amber-400 bg-amber-500/5 border-amber-500/20"
  }[project.category];

  return (
    <div className="relative min-h-screen text-white bg-[#050505] selection:bg-highlight-cyan selection:text-black font-rajdhani pt-24 pb-12">
      {/* Visual cybernetic screen overlay */}
      <div className="scanlines" />
      <Navbar />

      {/* Background glow grids */}
      <div className="absolute top-24 left-24 w-96 h-96 ambient-glow-blue -z-10 opacity-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-8 flex justify-between items-center">
          <Link
            href="/projects"
            className="inline-flex items-center space-x-2 text-xs font-orbitron font-bold tracking-widest text-accent-blue hover:text-highlight-cyan transition-colors"
          >
            <ArrowLeft className="w-4.5 h-4.5" />
            <span>BACK TO PROJECTS_DATABASE</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-2 border border-white/[0.08] px-3 py-1 rounded bg-black/40 text-[9px] font-mono text-gray-500 uppercase">
            <span>MISSION_LOG: ID_{project.slug.toUpperCase()}</span>
          </div>
        </div>

        {/* Title Header Block */}
        <div className="mb-12 border border-color glass-panel p-8 relative cyber-corners rounded-sm">
          <div className="flex justify-between items-start flex-wrap gap-4 mb-4">
            <span className={`px-3 py-0.5 border rounded-sm text-[10px] font-orbitron font-bold tracking-widest uppercase ${catColor}`}>
              {project.category.toUpperCase()} // SYSTEM
            </span>
            <div className="text-right text-[10px] text-gray-500 font-mono tracking-widest uppercase">
              <div>DURATION: {project.duration}</div>
              <div>ROLE: {project.role}</div>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-orbitron font-black text-white uppercase tracking-wider mb-2">
            {project.title}
          </h1>
          <p className="text-xs md:text-sm text-highlight-cyan tracking-wider font-semibold uppercase">
            {project.subtitle}
          </p>
        </div>

        {/* Content Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Main Column: Detailed reports */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Overview */}
            <div className="border border-color glass-panel p-6 rounded-sm space-y-4">
              <h3 className="font-orbitron font-bold text-sm text-white tracking-widest uppercase flex items-center">
                <Terminal className="w-4 h-4 mr-2 text-highlight-cyan" />
                MISSION_OVERVIEW
              </h3>
              <p className="text-xs md:text-sm text-gray-300 leading-relaxed tracking-wider">
                {project.longDescription}
              </p>
            </div>

            {/* Architecture Section */}
            <div className="border border-color glass-panel p-6 rounded-sm space-y-4">
              <h3 className="font-orbitron font-bold text-sm text-white tracking-widest uppercase flex items-center">
                <Cpu className="w-4 h-4 mr-2 text-highlight-cyan" />
                SYSTEM_ARCHITECTURE
              </h3>
              <p className="text-xs md:text-sm text-gray-300 leading-relaxed tracking-wider">
                {project.architecture}
              </p>
            </div>

            {/* Optimization details */}
            <div className="border border-color glass-panel p-6 rounded-sm space-y-4">
              <h3 className="font-orbitron font-bold text-sm text-white tracking-widest uppercase flex items-center">
                <ShieldCheck className="w-4 h-4 mr-2 text-highlight-cyan" />
                OPTIMIZATION_LOGS
              </h3>
              <p className="text-xs md:text-sm text-gray-300 leading-relaxed tracking-wider">
                {project.optimization}
              </p>
            </div>

          </div>

          {/* Right Sidebar Column: Challenges, Tech Specs, Downloads */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Action launcher links (github, download, demo) */}
            <div className="border border-color glass-panel p-6 rounded-sm space-y-4">
              <h3 className="font-orbitron font-bold text-xs tracking-widest text-accent-blue uppercase border-b border-white/5 pb-2">
                DEPLOY_LAUNCHERS
              </h3>
              <div className="space-y-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-between px-4 py-3 border border-white/10 hover:border-white/30 bg-white/[0.01] hover:bg-white/[0.04] text-xs font-orbitron font-bold tracking-widest text-white transition-all rounded-sm"
                  >
                    <span>SOURCE_CODE</span>
                    <Code className="w-4 h-4 text-highlight-cyan" />
                  </a>
                )}
                {project.download && (
                  <a
                    href={project.download}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-between px-4 py-3 border border-highlight-cyan/20 bg-highlight-cyan/5 hover:bg-highlight-cyan/15 text-xs font-orbitron font-bold tracking-widest text-highlight-cyan transition-all rounded-sm shadow-[0_0_10px_rgba(0,240,255,0.1)]"
                  >
                    <span>EXTRACT_BUILD</span>
                    <Download className="w-4 h-4" />
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-between px-4 py-3 border border-white/10 hover:border-white/30 bg-white/[0.01] hover:bg-white/[0.04] text-xs font-orbitron font-bold tracking-widest text-white transition-all rounded-sm"
                  >
                    <span>PLAY_SIMULATOR</span>
                    <Play className="w-4 h-4 text-accent-purple" />
                  </a>
                )}
              </div>
            </div>

            {/* Spec parameters */}
            <div className="border border-color glass-panel p-6 rounded-sm space-y-4">
              <h3 className="font-orbitron font-bold text-xs tracking-widest text-accent-blue uppercase border-b border-white/5 pb-2">
                MISSION_KEY_FEATURES
              </h3>
              <ul className="text-xs text-gray-400 space-y-3 leading-relaxed tracking-wider">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-highlight-cyan mr-2 font-bold font-mono">[{index + 1}]</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenges & Lessons */}
            <div className="border border-color glass-panel p-6 rounded-sm space-y-4">
              <h3 className="font-orbitron font-bold text-xs tracking-widest text-accent-blue uppercase border-b border-white/5 pb-2">
                CRITICAL_DIAGNOSTICS
              </h3>
              <div className="space-y-4 text-xs tracking-wider leading-relaxed">
                <div>
                  <span className="text-red-400 font-bold block uppercase mb-1">Bottleneck_Challenge:</span>
                  <p className="text-gray-400">{project.challenges}</p>
                </div>
                <div>
                  <span className="text-emerald-400 font-bold block uppercase mb-1">Lessons_Learned:</span>
                  <p className="text-gray-400">{project.lessons}</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      <Footer />
    </div>
  );
}
