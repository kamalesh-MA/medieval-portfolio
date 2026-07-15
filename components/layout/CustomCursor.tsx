"use client";

import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  const [isClicking, setIsClicking] = useState(false);
  const trailRef = useRef({ x: -100, y: -100 });
  const requestRef = useRef<number | null>(null);

  useEffect(() => {
    // Check if device supports hover (not mobile)
    const isMobile = window.matchMedia("(max-width: 1024px)").matches;
    if (isMobile) return;

    // Enable custom cursor layout helper class on body
    document.body.classList.add("custom-cursor-active");

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsHidden(false);
    };

    const onMouseLeave = () => {
      setIsHidden(true);
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    // Set up smooth trailing lag for the outer ring using lerp
    const updateTrail = () => {
      const ease = 0.15; // Speed of outer ring lag
      const diffX = position.x - trailRef.current.x;
      const diffY = position.y - trailRef.current.y;
      
      trailRef.current.x += diffX * ease;
      trailRef.current.y += diffY * ease;
      
      setTrail({ x: trailRef.current.x, y: trailRef.current.y });
      requestRef.current = requestAnimationFrame(updateTrail);
    };

    requestRef.current = requestAnimationFrame(updateTrail);

    // Hover detection for interactive items
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const isInteractive = 
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.closest("button") || 
        target.closest("a") || 
        target.classList.contains("interactive") ||
        window.getComputedStyle(target).cursor === "pointer";

      setIsHovered(!!isInteractive);
    };

    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", handleMouseOver);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [position.x, position.y]);

  // Don't render on server or if hidden
  if (isHidden) return null;

  return (
    <>
      {/* Central target dot */}
      <div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[99999] mix-blend-difference -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          backgroundColor: isHovered ? "var(--highlight-cyan)" : "var(--accent-blue)",
          transform: `translate(-50%, -50%) scale(${isClicking ? 0.7 : 1})`,
        }}
      />
      {/* Outer tracking ring */}
      <div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[99998] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-300"
        style={{
          left: `${trail.x}px`,
          top: `${trail.y}px`,
          width: isHovered ? "48px" : "32px",
          height: isHovered ? "48px" : "32px",
          border: `1.5px ${isHovered ? "dashed" : "solid"} ${
            isHovered ? "var(--highlight-cyan)" : "rgba(0, 82, 255, 0.4)"
          }`,
          boxShadow: isHovered 
            ? "0 0 12px rgba(0, 240, 255, 0.4), inset 0 0 8px rgba(0, 240, 255, 0.2)" 
            : "0 0 8px rgba(0, 82, 255, 0.15)",
          transform: `translate(-50%, -50%) rotate(${isHovered ? "90deg" : "0deg"}) scale(${
            isClicking ? 0.8 : 1
          })`,
        }}
      >
        {/* Tiny crosshairs when hovering */}
        {isHovered && (
          <div className="absolute w-[120%] h-[120%] flex items-center justify-center">
            <div className="absolute top-0 w-[1.5px] h-1.5 bg-highlight-cyan" />
            <div className="absolute bottom-0 w-[1.5px] h-1.5 bg-highlight-cyan" />
            <div className="absolute left-0 w-1.5 h-[1.5px] bg-highlight-cyan" />
            <div className="absolute right-0 w-1.5 h-[1.5px] bg-highlight-cyan" />
          </div>
        )}
      </div>
    </>
  );
}
