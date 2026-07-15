"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [percent, setPercent] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [isBooted, setIsBooted] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const bootLogs = [
    "LOG: BOOTSTRAPPING AAA_CORE_SHELL v2.4.9...",
    "LOG: CONFIGURING RENDER PIPELINE (HDRP/URP)...",
    "LOG: COMPILING VERTEX/FRAGMENT SHADERS...",
    "LOG: CONNECTING NEURAL REINFORCEMENT LEARNING WEIGHTS...",
    "LOG: DEPLOYING MONOCULAR DEPTH ESTIMATION PERCEPTION...",
    "LOG: PARSING BLENDER ASSETS & 3D GEOMETRY...",
    "LOG: INJECTING CONTROLS FOR PORTFOLIO INTERFACE...",
    "SUCCESS: ALL SYSTEMS NOMINAL. STANDBY FOR LINK..."
  ];

  // Diagnostic logs typing effect
  useEffect(() => {
    let currentLogIndex = 0;
    const logInterval = setInterval(() => {
      if (currentLogIndex < bootLogs.length) {
        const nextLog = bootLogs[currentLogIndex];
        setLogs(prev => [...prev, nextLog]);
        currentLogIndex++;
      } else {
        clearInterval(logInterval);
      }
    }, 450);

    return () => clearInterval(logInterval);
  }, []);

  // Progress bar percentage ticker
  useEffect(() => {
    const duration = 3500; // 3.5 seconds
    const intervalTime = 30;
    const increment = 100 / (duration / intervalTime);

    const ticker = setInterval(() => {
      setPercent(prev => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(ticker);
          setIsBooted(true);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(ticker);
  }, []);

  const playSynthBeep = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      // High-tech beep sound: pitch sweep up
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(220, ctx.currentTime); // Low A
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3); // High A
      
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    } catch (e) {
      console.warn("Audio Context blocked or unsupported:", e);
    }
  };

  const handleEnter = () => {
    playSynthBeep();
    setIsDismissed(true);
    setTimeout(() => {
      onComplete();
    }, 800); // Wait for AnimatePresence slide out
  };

  return (
    <AnimatePresence>
      {!isDismissed && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -100, filter: "blur(20px)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[99999] bg-[#050505] flex flex-col items-center justify-center p-6 select-none font-rajdhani overflow-hidden"
        >
          {/* Scanline Effect Overlay inside preloader */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,82,255,0.05)_0%,transparent_100%)] pointer-events-none" />
          <div className="absolute inset-0 bg-grid-backdrop opacity-10 pointer-events-none" />

          {/* Matrix HUD Framing */}
          <div className="w-full max-w-2xl border border-color glass-panel p-6 relative cyber-corners">
            {/* Header readouts */}
            <div className="flex justify-between items-center mb-6 border-b border-color pb-3 text-xs tracking-widest text-accent-blue font-orbitron font-semibold">
              <span>SYSTEM: ONLINE</span>
              <span>PORTFOLIO BOOT CONFIG</span>
              <span>LATENCY: 12ms</span>
            </div>

            {/* Diagnostic Logs Screen */}
            <div className="h-44 overflow-y-auto mb-6 text-left font-mono text-[11px] leading-relaxed text-gray-400 space-y-1.5 scrollbar-none pr-2">
              {logs.map((log, index) => (
                <div key={index} className={log?.startsWith("SUCCESS") ? "text-highlight-cyan font-semibold" : ""}>
                  {log}
                </div>
              ))}
              {!isBooted && (
                <span className="inline-block w-1.5 h-3 bg-highlight-cyan animate-pulse ml-1" />
              )}
            </div>

            {/* Progress metrics */}
            <div className="mb-6">
              <div className="flex justify-between text-xs tracking-widest text-gray-400 font-orbitron font-bold mb-2">
                <span>LOADING ASSETS</span>
                <span className="text-highlight-cyan">{Math.floor(percent)}%</span>
              </div>
              <div className="h-2 w-full bg-gray-900 border border-gray-800 rounded-full overflow-hidden p-[1px]">
                <motion.div
                  className="h-full bg-gradient-to-r from-accent-blue to-highlight-cyan rounded-full shadow-[0_0_8px_rgba(0,240,255,0.5)]"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>

            {/* Unlock Launcher Trigger */}
            <div className="h-16 flex items-center justify-center">
              {isBooted ? (
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleEnter}
                  className="px-8 py-3 bg-gradient-to-r from-accent-blue to-accent-purple text-white font-orbitron text-sm font-bold tracking-widest uppercase border border-highlight-cyan/40 shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_0_25px_rgba(0,240,255,0.6)] transition-all cursor-pointer rounded-sm"
                >
                  INITIALIZE LINK
                </motion.button>
              ) : (
                <span className="text-xs text-gray-500 tracking-widest animate-pulse uppercase">
                  System compilation in progress...
                </span>
              )}
            </div>
          </div>

          {/* Footer details */}
          <div className="absolute bottom-6 flex justify-between w-full max-w-2xl px-6 text-[10px] tracking-widest text-gray-600 font-mono">
            <span>CORE SPEC: CORE_12 / THREAD_24</span>
            <span>© 2026 KAMALESH G PORTFOLIO</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
