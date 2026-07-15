"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Terminal, Loader2, Sparkles, CheckCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import confetti from "canvas-confetti";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const playBeep = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.15);
      
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    } catch (e) {}
  };

  const triggerConfetti = () => {
    // Blast glowing cyber-colored confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#0052ff", "#8b5cf6", "#00f0ff"]
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      // Mock mode: no key configured, run successful simulation
      setTimeout(() => {
        setStatus("success");
        playBeep();
        triggerConfetti();
        setFormData({ name: "", email: "", subject: "", message: "" });
      }, 1500);
      return;
    }

    try {
      if (formRef.current) {
        await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
        setStatus("success");
        playBeep();
        triggerConfetti();
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch (err: any) {
      console.error("EmailJS Error:", err);
      setStatus("error");
      setErrorMessage(err.text || "Transmission failed to dispatch.");
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen py-24 px-6 max-w-7xl mx-auto flex flex-col justify-center font-rajdhani border-b border-white/[0.04]"
    >
      <div className="absolute bottom-10 left-10 w-96 h-96 ambient-glow-blue -z-10 opacity-20" />

      {/* Section Title */}
      <div className="mb-16">
        <h2 className="text-sm tracking-[0.3em] text-accent-blue font-orbitron font-bold uppercase mb-2">
          [ SEGMENT: 06_COMMS_UPLINK ]
        </h2>
        <h3 className="text-3xl md:text-5xl font-orbitron font-black text-white uppercase tracking-wider">
          ESTABLISH CONNECTION
        </h3>
        <div className="w-12 h-1 bg-highlight-cyan mt-3" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Transmitter Diagnostics */}
        <div className="lg:col-span-5 border border-color glass-panel p-8 relative cyber-corners rounded-sm">
          <div className="flex items-center space-x-2 text-highlight-cyan font-orbitron text-sm font-bold tracking-widest uppercase mb-6">
            <Terminal className="w-4 h-4" />
            <span>TRANSMITTER_DIAGNOSTICS</span>
          </div>

          <div className="space-y-4 text-xs font-mono text-gray-400">
            <div>
              <span className="text-gray-600 block">[ STATUS ]</span>
              <span className="text-emerald-400 font-bold uppercase">UPLINK_READY_FOR_DATA</span>
            </div>
            <div>
              <span className="text-gray-600 block">[ TRANS_METHOD ]</span>
              <span className="text-white">EMAILJS_CLIENT_ENCRYPTED</span>
            </div>
            <div>
              <span className="text-gray-600 block">[ COMPRESSION ]</span>
              <span className="text-white">GZIP_LZMA / WEBSOCKET</span>
            </div>
            <div>
              <span className="text-gray-600 block">[ LATITUDE ]</span>
              <span className="text-highlight-cyan font-bold">12.9716° N / 77.5946° E (Bengaluru, IN)</span>
            </div>
          </div>

          <div className="mt-8 p-4 border border-dashed border-white/5 bg-white/[0.01] text-xs text-gray-500 leading-relaxed tracking-wider rounded">
            Use this panel to trigger standard messages. Recruiters, collaborators, or other game architects can open communications channels directly. Incoming telemetry compiles on dispatch.
          </div>
        </div>

        {/* Right Column: Holographic Transmission Form */}
        <div className="lg:col-span-7 border border-color glass-panel p-8 relative rounded-sm">
          
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center justify-center py-12 text-center space-y-4"
              >
                <CheckCircle className="w-16 h-16 text-highlight-cyan animate-pulse" />
                <h4 className="font-orbitron font-black text-2xl text-white tracking-widest uppercase">
                  TRANSMISSION DISPATCHED
                </h4>
                <p className="text-xs text-gray-400 max-w-sm tracking-wider">
                  The signal has successfully reached Kamalesh G. The comms link will synthesize a response shortly.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="px-6 py-2.5 mt-4 bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] hover:border-white/20 text-white font-orbitron text-xs font-bold tracking-widest uppercase rounded-sm cursor-pointer"
                >
                  TRANSMIT AGAIN
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="contact-form"
                ref={formRef}
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-left"
              >
                {/* Inputs Row 1: Name & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-widest text-accent-blue font-orbitron font-bold uppercase block">
                      Name: ID_SENDER
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Hideo Kojima"
                      className="w-full bg-black/40 border border-white/10 focus:border-highlight-cyan focus:outline-none px-4 py-3 text-xs tracking-wider text-white font-mono rounded-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-widest text-accent-blue font-orbitron font-bold uppercase block">
                      Email: ROUTE_ADDRESS
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. kojima@kojimaproductions.co.jp"
                      className="w-full bg-black/40 border border-white/10 focus:border-highlight-cyan focus:outline-none px-4 py-3 text-xs tracking-wider text-white font-mono rounded-sm"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label className="text-[10px] tracking-widest text-accent-blue font-orbitron font-bold uppercase block">
                    Subject: HEADER_TAG
                  </label>
                  <input
                    required
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Partnership Request for AAA Gameplay Module"
                    className="w-full bg-black/40 border border-white/10 focus:border-highlight-cyan focus:outline-none px-4 py-3 text-xs tracking-wider text-white font-mono rounded-sm"
                  />
                </div>

                {/* Message Body */}
                <div className="space-y-2">
                  <label className="text-[10px] tracking-widest text-accent-blue font-orbitron font-bold uppercase block">
                    Message: PAYLOAD_CORE
                  </label>
                  <textarea
                    required
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write transmission parameters here..."
                    className="w-full bg-black/40 border border-white/10 focus:border-highlight-cyan focus:outline-none px-4 py-3 text-xs tracking-wider text-white font-mono rounded-sm resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full md:w-auto px-8 py-3.5 bg-gradient-to-r from-accent-blue to-accent-purple text-white font-orbitron text-xs font-bold tracking-widest uppercase border border-highlight-cyan/20 hover:border-highlight-cyan/50 hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 transition-all duration-300 cursor-pointer rounded-sm flex items-center justify-center space-x-2"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-highlight-cyan" />
                      <span>DISPATCHING TELEMETRY...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>DISPATCH TRANSMISSION</span>
                    </>
                  )}
                </button>

                {status === "error" && (
                  <div className="text-xs text-red-500 font-mono tracking-widest mt-2 uppercase">
                    Error: {errorMessage}
                  </div>
                )}
              </motion.form>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
