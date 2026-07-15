"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

// Static section imports
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Research from "@/sections/Research";
import Resume from "@/sections/Resume";
import Contact from "@/sections/Contact";
import Preloader from "@/components/layout/Preloader";

// Dynamic imports for browser/window dependent elements (SSR-safe)
const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), { ssr: false });
const CustomCursor = dynamic(() => import("@/components/layout/CustomCursor"), { ssr: false });
const LenisScroll = dynamic(() => import("@/components/layout/LenisScroll"), { ssr: false });

export default function Home() {
  const [isBooted, setIsBooted] = useState(false);

  return (
    <>
      {/* 1. Loading Screen */}
      <Preloader onComplete={() => setIsBooted(true)} />

      {/* Renders main app shell only after loader finishes */}
      {isBooted && (
        <div className="relative min-h-screen text-white selection:bg-highlight-cyan selection:text-black">
          
          {/* Custom Scroll & Custom HUD tracking cursor */}
          <LenisScroll />
          <CustomCursor />

          {/* Retro-futuristic scanline filter */}
          <div className="scanlines" />

          {/* Interactive 3D particle background nebula */}
          <HeroCanvas />

          {/* Navigation link panels */}
          <Navbar />

          {/* Main Dashboard Sections */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Research />
            <Resume />
            <Contact />
          </main>

          {/* Footer system diagnostics */}
          <Footer />

        </div>
      )}
    </>
  );
}
