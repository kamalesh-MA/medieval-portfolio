"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowDown, ShieldAlert, Cpu } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const roles = [
    "AAA Gameplay Programmer",
    "Deep Reinforcement Learning Dev",
    "VR Simulation Architect",
    "Unity & Blender Technical Creator"
  ];

  // Typing typewriter logic
  useEffect(() => {
    const activeRole = roles[roleIndex];
    let timer: NodeJS.Timeout;

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedRole(prev => prev.slice(0, -1));
      }, 35);
    } else {
      timer = setTimeout(() => {
        setTypedRole(activeRole.slice(0, typedRole.length + 1));
      }, 70);
    }

    if (!isDeleting && typedRole === activeRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000); // Wait 2s before delete
    } else if (isDeleting && typedRole === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [typedRole, isDeleting, roleIndex]);

  const handleScrollDown = () => {
    const el = document.querySelector("#about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="system"
      className="relative min-h-screen flex flex-col justify-center items-center px-6 overflow-hidden font-rajdhani pt-16"
    >
      {/* Background glowing gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 ambient-glow-blue -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 ambient-glow-purple -z-10" />

      {/* Hero Content HUD panel */}
      <div className="w-full max-w-5xl text-center space-y-8 z-10 select-none">
        
        {/* Diagnostic alert chip */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-2 px-3 py-1 border border-highlight-cyan/30 bg-highlight-cyan/5 rounded text-[11px] tracking-widest text-highlight-cyan font-orbitron font-bold uppercase shadow-[0_0_8px_rgba(0,240,255,0.15)] animate-pulse"
        >
          <Cpu className="w-3 h-3" />
          <span>LINK SECURE // SYSTEM ONLINE</span>
        </motion.div>

        {/* Master Logo / Title */}
        <div className="space-y-3">
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-6xl md:text-8xl tracking-[0.15em] font-orbitron font-black text-white uppercase relative"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-500">
              KAMALESH G
            </span>
          </motion.h1>

          {/* Subtitle / Typed Roles */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="h-8 flex justify-center items-center space-x-2"
          >
            <span className="text-gray-500 uppercase tracking-widest text-xs md:text-sm font-semibold">
              ROLE:
            </span>
            <span className="text-highlight-cyan tracking-widest font-orbitron text-sm md:text-lg font-bold">
              {typedRole}
            </span>
            <span className="w-1 h-4 bg-highlight-cyan animate-pulse" />
          </motion.div>
        </div>

        {/* Short mission profile readouts */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.8 }}
          className="max-w-2xl mx-auto text-gray-400 text-sm md:text-base leading-relaxed tracking-wider font-light"
        >
          Engineering robust game architectures, training autonomous reinforcement learning models, and scripting immersive VR simulations. Merging systems programming with technical visual art.
        </motion.p>

        {/* Interactive CTA Game buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          {/* Main button: view projects */}
          <button
            onClick={() => {
              const el = document.querySelector("#projects");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-accent-blue to-accent-purple text-white font-orbitron text-xs font-bold tracking-widest uppercase border border-highlight-cyan/20 hover:border-highlight-cyan/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all duration-300 cursor-pointer rounded-sm"
          >
            LAUNCH PROJECT_DATABASE
          </button>
          
          {/* Secondary button: resume */}
          <button
            onClick={() => {
              const el = document.querySelector("#resume");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full sm:w-auto px-8 py-3.5 bg-white/[0.03] hover:bg-white/[0.08] text-gray-300 hover:text-white font-orbitron text-xs font-bold tracking-widest uppercase border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer rounded-sm"
          >
            EXTRACT RESUME_LOG
          </button>
        </motion.div>

      </div>

      {/* Floating HUD Side Socials */}
      <div className="absolute left-6 bottom-12 hidden md:flex flex-col space-y-6 z-20">
        <a
          href="https://github.com/kamaleshG-coop"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-highlight-cyan hover:scale-110 transition-all duration-300"
          title="Git Repository"
        >
          <GithubIcon className="w-5 h-5" />
        </a>
        <a
          href="https://www.linkedin.com/in/kamalesh-g-341175271?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-500 hover:text-highlight-cyan hover:scale-110 transition-all duration-300"
          title="LinkedIn Profile"
        >
          <LinkedinIcon className="w-5 h-5" />
        </a>
        <a
          href="mailto:prgam2105@gmail.com"
          className="text-gray-500 hover:text-highlight-cyan hover:scale-110 transition-all duration-300"
          title="Direct Comms"
        >
          <Mail className="w-5 h-5" />
        </a>
        <div className="w-[1px] h-12 bg-white/10 mx-auto" />
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, delay: 1.2 }}
        onClick={handleScrollDown}
        className="absolute bottom-8 flex flex-col items-center space-y-2 text-gray-500 hover:text-highlight-cyan transition-colors cursor-pointer"
      >
        <span className="text-[10px] tracking-widest font-mono uppercase">SCROLL ENGINE</span>
        <ArrowDown className="w-4 h-4 animate-bounce text-highlight-cyan" />
      </motion.button>


    </section>
  );
}
