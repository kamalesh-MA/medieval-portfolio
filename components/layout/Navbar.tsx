"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Volume2, VolumeX, Terminal } from "lucide-react";

export default function Navbar() {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [ping, setPing] = useState(14);
  const [activeHash, setActiveHash] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  // Web Audio refs for the procedural ambient drone
  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Smooth scroll links mapping
  const navLinks = [
    { name: "SYSTEM", id: "#system" },
    { name: "BIOMETRIC", id: "#about" },
    { name: "SKILLS", id: "#skills" },
    { name: "PROJECTS", id: "#projects" },
    { name: "RESEARCH", id: "#research" },
    { name: "ARCHIVE", id: "#resume" },
    { name: "COMMS", id: "#contact" }
  ];

  // Dynamic ping simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setPing(prev => {
        const offset = Math.floor(Math.random() * 5) - 2;
        const next = prev + offset;
        return next < 8 ? 8 : next > 25 ? 25 : next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Update active navigation item based on scroll position
  useEffect(() => {
    if (pathname !== "/") return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      
      for (const link of navLinks) {
        const element = document.querySelector(link.id);
        if (element) {
          const top = (element as HTMLElement).offsetTop;
          const height = (element as HTMLElement).offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveHash(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const startAmbientSynth = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      // Master gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 2.0); // Fade in over 2s
      gainNodeRef.current = masterGain;

      // Resonant Lowpass Filter
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(450, ctx.currentTime);
      filter.Q.setValueAtTime(6, ctx.currentTime);
      filterRef.current = filter;

      // Shimmering chord frequencies (A minor 9th: A2, E3, A3, C4, E4)
      const freqs = [110.0, 164.8, 220.0, 261.6, 329.6];
      const oscs: any[] = [];

      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? "triangle" : "sine";
        // Detune each frequency slightly to create a rich chorus effect
        osc.frequency.setValueAtTime(f + (idx * 0.3 - 0.6), ctx.currentTime);

        const oscGain = ctx.createGain();
        const baseVol = 0.04 / (idx + 1); // Higher frequencies are quieter
        oscGain.gain.setValueAtTime(baseVol, ctx.currentTime);

        // Slow Volume LFOs at different rates to create a breathing, evolving space pad
        const volLfo = ctx.createOscillator();
        const volLfoGain = ctx.createGain();
        volLfo.type = "sine";
        volLfo.frequency.setValueAtTime(0.04 + idx * 0.015, ctx.currentTime); // Very slow speed (0.04Hz, 0.055Hz...)
        volLfoGain.gain.setValueAtTime(baseVol * 0.5, ctx.currentTime); // Modulate up to 50% depth

        volLfo.connect(volLfoGain);
        volLfoGain.connect(oscGain.gain);

        osc.connect(oscGain);
        oscGain.connect(filter);

        osc.start();
        volLfo.start();

        oscs.push(osc);
        oscs.push(volLfo);
      });

      // Filter LFO (slow sweep of the cutoff to emulate space winds)
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.05, ctx.currentTime);
      lfoGain.gain.setValueAtTime(150, ctx.currentTime); // Sweep cutoff by +-150Hz

      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      // Store oscillators on the audioCtxRef object to stop them cleanly
      (audioCtxRef.current as any).oscillators = oscs;
      (audioCtxRef.current as any).filterLfo = lfo;

      setIsPlayingAudio(true);
    } catch (e) {
      console.error("Ambient audio drone initialization failed:", e);
    }
  };

  const stopAmbientSynth = () => {
    const ctx = audioCtxRef.current;
    const gain = gainNodeRef.current;
    if (ctx && gain) {
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.0, ctx.currentTime + 0.6);

      setTimeout(() => {
        try {
          const oscs = (ctx as any).oscillators || [];
          oscs.forEach((osc: any) => {
            try { osc.stop(); } catch (err) {}
          });
          const filterLfo = (ctx as any).filterLfo;
          if (filterLfo) {
            try { filterLfo.stop(); } catch (err) {}
          }
          ctx.close();
        } catch (err) {}
        audioCtxRef.current = null;
        setIsPlayingAudio(false);
      }, 650);
    }
  };

  const toggleAudio = () => {
    if (isPlayingAudio) {
      stopAmbientSynth();
    } else {
      startAmbientSynth();
    }
  };

  const playClickBeep = () => {
    try {
      const ctx = audioCtxRef.current || new (window.AudioContext || (window as any).webkitAudioContext)();
      
      const playChirp = (time: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = "sine";
        osc.frequency.setValueAtTime(950, time);
        osc.frequency.exponentialRampToValueAtTime(1900, time + 0.035);
        
        gain.gain.setValueAtTime(0.02, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.035);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(time);
        osc.stop(time + 0.04);
      };

      const now = ctx.currentTime;
      playChirp(now);
      playChirp(now + 0.065); // Cyber double-tap chirp!
    } catch (e) {}
  };

  const handleLinkClick = (id: string) => {
    playClickBeep();
    if (pathname !== "/") {
      router.push("/" + id);
    } else {
      const element = document.querySelector(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 border-b border-white/[0.06] bg-black/60 backdrop-blur-md font-rajdhani select-none">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Core Link Brand */}
        <Link href="/" className="flex items-center space-x-2 text-white font-orbitron tracking-widest font-black text-lg select-none group">
          <Terminal className="w-5 h-5 text-highlight-cyan group-hover:rotate-90 transition-transform duration-300" />
          <span className="text-white">KG</span>
          <span className="text-highlight-cyan font-light">//</span>
          <span className="text-gray-400 group-hover:text-highlight-cyan transition-colors">LINK_</span>
        </Link>

        {/* Console Nav Items */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = activeHash === link.id && pathname === "/";
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`relative px-1 py-1 text-sm tracking-widest font-bold uppercase transition-all duration-300 cursor-pointer ${
                  isActive ? "text-highlight-cyan font-black" : "text-gray-400 hover:text-white"
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-accent-blue to-highlight-cyan shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
                )}
              </button>
            );
          })}
          {pathname !== "/" && (
            <Link
              href="/"
              className="text-gray-400 hover:text-white text-sm tracking-widest font-bold uppercase"
            >
              [ DASHBOARD ]
            </Link>
          )}
        </nav>

        {/* System Diagnostics & Sound Controllers */}
        <div className="flex items-center space-x-6">
          {/* Latency meter */}
          <div className="hidden sm:flex items-center space-x-2 border border-white/[0.08] px-3 py-1 rounded bg-black/40">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-[10px] tracking-widest text-emerald-400 uppercase font-mono font-semibold">
              SYS_OK: {ping}ms
            </span>
          </div>

          {/* Synth Audio Drone Switch */}
          <button
            onClick={toggleAudio}
            className={`flex items-center space-x-2 px-3 py-1.5 border rounded transition-all duration-300 cursor-pointer ${
              isPlayingAudio
                ? "border-highlight-cyan text-highlight-cyan bg-highlight-cyan/5 shadow-[0_0_10px_rgba(0,240,255,0.2)]"
                : "border-white/10 text-gray-400 hover:text-white hover:border-white/20"
            }`}
            title="Toggle Ambient Soundtrack"
          >
            {isPlayingAudio ? (
              <>
                <Volume2 className="w-4 h-4 animate-bounce" />
                <span className="text-[10px] tracking-widest font-orbitron font-bold">AMBIENT ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4" />
                <span className="text-[10px] tracking-widest font-orbitron font-bold">AMBIENT OFF</span>
              </>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
