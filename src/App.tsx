import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Terminal, Shield, Cpu, Network, TrendingUp, ChevronRight, Lock, CheckCircle2, Zap, Activity, Database, Server, Globe2, Phone, Mail } from 'lucide-react';

const LiquidGlassPanel = ({ children, className = '', glow = 'cyan' }: { children: React.ReactNode, className?: string, glow?: 'cyan' | 'blue' | 'indigo' | 'purple' }) => {
  const glowColors = {
    cyan: 'hover:shadow-[0_0_40px_rgba(6,182,212,0.2)] hover:border-cyan-500/30',
    blue: 'hover:shadow-[0_0_40px_rgba(37,99,235,0.2)] hover:border-blue-500/30',
    indigo: 'hover:shadow-[0_0_40px_rgba(79,70,229,0.2)] hover:border-indigo-500/30',
    purple: 'hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] hover:border-purple-500/30',
  };

  return (
    <div className={`relative group bg-slate-900/40 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden transition-all duration-500 ${glowColors[glow]} ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

const SectionReveal = ({ children, className = '', delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [accessCode, setAccessCode] = useState('');
  const [error, setError] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const handleAuthenticate = () => {
    if (accessCode === '6769143670') {
      window.location.href = 'https://cs67.my.canva.site';
    } else {
      setError(true);
      setTimeout(() => setError(false), 500); // Quick shake reset
    }
  };

  useEffect(() => {
    const lines = [
      "[SYS] Initializing AP Talent Grid Protocol...",
      "[SYS] Establishing secure connection to Ministry Hub...",
      "[SYS] Handshake successful. Encrypted tunnel open.",
      "[SYS] Supabase Active... 42ms Latency (Zero-Drop)",
      "[AI] Cortex Engine Online. Processing 300,000+ nodes.",
      "[NET] Geo-routing established for Vizag sector.",
      "[NET] Zero-latency synchronization confirmed.",
      "[SYS] Deployment Ready. Awaiting executive command."
    ];

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < lines.length) {
        setTerminalLines(prev => [...prev, lines[currentIndex]]);
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 600);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 origin-left z-50" style={{ scaleX }} />

      {/* Dynamic Grid Background */}
      <div className="fixed inset-0 z-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      {/* SECTION 1: The Command Center (Hero) */}
      <section className="relative min-h-screen flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden z-10 pt-20">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} 
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-600/20 rounded-full blur-[150px] pointer-events-none" 
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }} 
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-700/20 rounded-full blur-[150px] pointer-events-none" 
        />

        <SectionReveal className="w-full max-w-7xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-10 px-6 py-2.5 rounded-full bg-slate-900/60 border border-cyan-500/40 backdrop-blur-md flex items-center gap-3 shadow-[0_0_30px_rgba(6,182,212,0.25)] relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            <span className="flex h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,1)] animate-pulse" />
            <span className="text-xs font-bold tracking-[0.25em] text-cyan-300 uppercase">
              STATUS: DEPLOYMENT READY | TARGET: VIZAG PILOT | DEADLINE: JUNE 15, 2026
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="text-6xl md:text-7xl lg:text-8xl font-black text-center tracking-tighter mb-8 leading-[1.1]"
          >
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 drop-shadow-[0_0_30px_rgba(37,99,235,0.3)]">Visakhapatnam</span><br />
            <span className="relative inline-block mt-2">
              Talent Grid.
              <motion.div className="absolute -bottom-2 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1, duration: 1 }} />
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
            className="text-xl md:text-2xl text-slate-400 text-center max-w-3xl mb-16 leading-relaxed font-light"
          >
            An autonomous, zero-latency cognitive workspace engineered to route <strong className="text-white font-semibold">300,000+</strong> AP engineering youth to global enterprise demand.
          </motion.p>

          <LiquidGlassPanel className="w-full max-w-3xl p-6 mb-16 font-mono text-sm border-white/20">
            <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <Terminal className="w-5 h-5 text-cyan-400" />
                <span className="text-cyan-400 font-bold tracking-widest">LIVE TERMINAL</span>
              </div>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
            </div>
            <div className="space-y-2.5 h-48 overflow-hidden flex flex-col justify-end relative">
              <div className="absolute inset-0 bg-gradient-to-t from-transparent to-slate-900/90 z-10 pointer-events-none h-10" />
              <AnimatePresence>
                {terminalLines.map((line, i) => {
                  if (!line) return null;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20, filter: 'blur(5px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      className="flex gap-3"
                    >
                      <span className="text-slate-600 select-none">{`>_`}</span>
                      <span className={line.includes('[SYS]') ? 'text-cyan-200' : line.includes('[AI]') ? 'text-indigo-300' : 'text-blue-300'}>
                        {line}
                      </span>
                    </motion.div>
                  );
                })}
                {terminalLines.length >= 8 && (
                  <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1 }} className="flex gap-3 mt-2">
                    <span className="text-cyan-400">█</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </LiquidGlassPanel>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="group relative px-8 py-5 bg-gradient-to-r from-slate-800 to-slate-900 border border-cyan-500/30 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.15)] hover:shadow-[0_0_60px_rgba(6,182,212,0.3)] transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-45deg] group-hover:left-[200%] transition-all duration-700 ease-out" />
            <span className="relative flex items-center gap-3 font-bold tracking-widest text-white text-lg">
              <Lock className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
              REQUEST EXECUTIVE ACCESS
              <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform text-cyan-400" />
            </span>
          </motion.button>
        </SectionReveal>
      </section>

      {/* SECTION 2: The Core Architecture (Infrastructure Flex) */}
      <section className="py-32 px-6 md:px-12 relative z-10 bg-slate-950/80 backdrop-blur-3xl border-y border-white/5">
        <SectionReveal className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Activity className="w-6 h-6 text-cyan-400" />
              <span className="text-cyan-400 font-bold tracking-widest uppercase text-sm">System Architecture</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight leading-tight">Zero-Latency<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">State Infrastructure.</span></h2>
            <p className="text-xl text-slate-400 leading-relaxed mb-8">
              Built on a dual-core architecture balancing a high-performance React 'Liquid Glass' UI with a Supabase real-time backend. Engineered to prevent system crashes during state-level, concurrent user loads.
            </p>
            <ul className="space-y-4">
              {['100k+ Concurrent Socket Connections', 'PostgreSQL Edge Caching', 'Sub-50ms React Hydration'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-cyan-500" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative h-[500px] flex items-center justify-center perspective-[1000px]">
            {/* 3-Layer Glass Stack in 3D */}
            <motion.div
              animate={{ rotateX: [20, 25, 20], rotateY: [-15, -10, -15], y: [-10, 10, -10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-full max-w-md aspect-video bg-slate-900/60 backdrop-blur-xl border border-slate-700 rounded-3xl shadow-2xl flex items-center justify-center translate-y-16 translate-z-[-100px]"
            >
              <div className="flex flex-col items-center gap-2">
                <Database className="w-8 h-8 text-slate-500" />
                <span className="font-mono text-slate-400 tracking-widest text-sm font-bold">DATA LAYER (Postgres)</span>
              </div>
            </motion.div>
            
            <motion.div
              animate={{ rotateX: [20, 25, 20], rotateY: [-15, -10, -15], y: [10, -10, 10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-full max-w-md aspect-video bg-blue-900/40 backdrop-blur-xl border border-blue-500/30 rounded-3xl shadow-[0_0_50px_rgba(37,99,235,0.2)] flex items-center justify-center translate-z-0"
            >
              <div className="flex flex-col items-center gap-2">
                <Server className="w-8 h-8 text-blue-400" />
                <span className="font-mono text-blue-300 tracking-widest text-sm font-bold">REALTIME BUS (Supabase)</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ rotateX: [20, 25, 20], rotateY: [-15, -10, -15], y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-full max-w-md aspect-video bg-cyan-900/30 backdrop-blur-2xl border border-cyan-400/50 rounded-3xl shadow-[0_0_50px_rgba(6,182,212,0.3)] flex items-center justify-center -translate-y-16 translate-z-[100px]"
            >
               <div className="flex flex-col items-center gap-2">
                <Globe2 className="w-8 h-8 text-cyan-300" />
                <span className="font-mono text-cyan-200 tracking-widest text-sm font-bold text-center">
                  LIQUID GLASS UI<br />(React + Framer)
                </span>
              </div>
            </motion.div>
          </div>
        </SectionReveal>
      </section>

      {/* SECTION 3: The Cognitive Engine (AI Integration) */}
      <section className="py-32 px-6 md:px-12 relative z-10">
        <SectionReveal className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">The Cognitive Engine.</h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">Deep AI integration transforming raw potential into enterprise readiness.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <LiquidGlassPanel glow="cyan" className="p-10">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.1)]">
                <Network className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-wide text-white">Autonomous Matching</h3>
              <p className="text-slate-400 leading-relaxed text-lg">
                Gemini AI parses student portfolios against job requirements in milliseconds, creating perfect market alignment without human bias.
              </p>
            </LiquidGlassPanel>

            <LiquidGlassPanel glow="blue" className="p-10">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.1)]">
                <TrendingUp className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-wide text-white">94% Accuracy</h3>
              <p className="text-slate-400 leading-relaxed text-lg">
                Live talent scoring and routing ensures enterprises only interview candidates pre-vetted for their specific corporate tech stack.
              </p>
            </LiquidGlassPanel>

            <LiquidGlassPanel glow="indigo" className="p-10">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-indigo-500/20 transition-all duration-300 shadow-[0_0_20px_rgba(79,70,229,0.1)]">
                <Cpu className="w-8 h-8 text-indigo-400" />
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-wide text-white">Active Co-Pilot</h3>
              <p className="text-slate-400 leading-relaxed text-lg">
                AI embedded directly into the workspace—assisting students with code logic, architecture patterns, and professional communication.
              </p>
            </LiquidGlassPanel>
          </div>
        </SectionReveal>
      </section>

      {/* SECTION 4: Self-Sustaining Unit Economics */}
      <section className="py-32 px-6 md:px-12 relative z-10 bg-slate-950/80 backdrop-blur-3xl border-y border-white/5">
        <SectionReveal className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tight">Financially Sustainable Scaling.</h2>
          <p className="text-xl text-slate-400 max-w-4xl mx-auto mb-20 leading-relaxed">
            Leveraging Product-Led Growth (PLG) loops to drive student Customer Acquisition Cost (CAC) under <strong className="text-cyan-400">$50</strong>. A robust B2B monetization model ensuring zero massive financial drain on state resources.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch h-auto md:h-24">
            {[
              { label: "40% Infrastructure", color: "from-cyan-400 to-blue-500", width: "md:w-[40%]" },
              { label: "30% B2B Sales", color: "from-blue-500 to-indigo-500", width: "md:w-[30%]" },
              { label: "20% PLG Loops", color: "from-indigo-500 to-purple-500", width: "md:w-[20%]" },
              { label: "10% Partner", color: "from-purple-500 to-pink-500", width: "md:w-[10%]" }
            ].map((pill, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`${pill.width} w-full relative overflow-hidden rounded-2xl flex items-center justify-center p-6 group cursor-pointer border border-white/10`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${pill.color} opacity-20 group-hover:opacity-40 transition-opacity duration-300`} />
                <div className={`absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r ${pill.color}`} />
                <span className="relative font-bold tracking-wider text-sm md:text-base whitespace-nowrap text-white drop-shadow-md z-10">{pill.label}</span>
              </motion.div>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* SECTION 5: The 45-Day Vizag Sprint (Roadmap) */}
      <section className="py-32 px-6 md:px-12 relative z-10 pb-48">
        <SectionReveal className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black mb-24 tracking-tight text-center">The 45-Day Vizag Sprint.</h2>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-[31px] md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-cyan-500 before:via-blue-600 before:to-transparent before:rounded-full">
            {[
              { date: "May 10", title: "Infrastructure Lock & PLG Engine Live", desc: "Core database and auth layers finalized. Initial viral loops activated.", status: "complete" },
              { date: "May 25", title: "Vizag Student Onboarding begins", desc: "First cohort of 5,000 engineering students granted system access.", status: "active" },
              { date: "June 5", title: "Enterprise B2B 'Expand' Motion", desc: "Opening employer portals for localized Vizag startups and MNCs.", status: "pending" },
              { date: "June 15", title: "APIS Pilot Handover (Version 1.0 Ready)", desc: "Full executive review and operational handover to Ministry officials.", status: "pending" }
            ].map((node, i) => (
              <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className={`flex items-center justify-center w-16 h-16 rounded-full border-4 ${node.status === 'active' ? 'border-blue-500 bg-slate-900 shadow-[0_0_30px_rgba(59,130,246,0.5)]' : 'border-slate-800 bg-slate-950'} shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10 transition-all duration-300`}>
                  {node.status === 'complete' ? <CheckCircle2 className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" /> :
                    node.status === 'active' ? <Zap className="w-8 h-8 text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.8)] animate-pulse" /> :
                      <div className="w-4 h-4 rounded-full bg-slate-700" />}
                </div>

                <LiquidGlassPanel glow={node.status === 'active' ? 'blue' : 'cyan'} className={`w-[calc(100%-5rem)] md:w-[calc(50%-4rem)] p-8 transition-all duration-500 ${node.status === 'active' ? 'border-blue-500/50 shadow-[0_0_40px_rgba(59,130,246,0.2)] scale-[1.02]' : 'opacity-80 hover:opacity-100'}`}>
                  <span className={`font-mono text-sm tracking-widest block mb-3 font-bold ${node.status === 'active' ? 'text-blue-400' : 'text-cyan-500'}`}>{node.date}</span>
                  <h4 className="text-2xl font-bold mb-3 text-white">{node.title}</h4>
                  <p className="text-slate-400 leading-relaxed">{node.desc}</p>
                </LiquidGlassPanel>
              </div>
            ))}
          </div>

          <div className="mt-40 text-center flex justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsModalOpen(true)}
              className="group relative px-12 py-6 bg-slate-900/80 backdrop-blur-2xl border border-white/20 rounded-[2rem] hover:border-cyan-500/50 transition-all duration-500 shadow-2xl hover:shadow-[0_0_60px_rgba(6,182,212,0.4)] overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-indigo-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <span className="relative flex items-center gap-4 text-xl md:text-2xl font-black tracking-widest uppercase text-white drop-shadow-lg">
                <Shield className="w-8 h-8 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                Access Ministry Walled Garden
              </span>
            </motion.button>
          </div>
        </SectionReveal>
      </section>

      {/* SECTION 6: Contact & Connectivity */}
      <section className="py-24 px-6 md:px-12 relative z-10 border-t border-white/5 bg-[#020617]">
        <SectionReveal className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">Direct Connectivity.</h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">Establish direct communication with the core operating team.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <LiquidGlassPanel glow="cyan" className="p-8 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-6">
                <Phone className="w-6 h-6 text-cyan-400" />
              </div>
              <span className="text-cyan-400 text-xs font-bold tracking-widest uppercase mb-2 block">Primary Line</span>
              <a href="tel:8374049737" className="text-xl font-bold text-white hover:text-cyan-300 transition-colors">8374049737</a>
            </LiquidGlassPanel>

            <LiquidGlassPanel glow="blue" className="p-8 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6">
                <Phone className="w-6 h-6 text-blue-400" />
              </div>
              <span className="text-blue-400 text-xs font-bold tracking-widest uppercase mb-2 block">Secondary Line</span>
              <a href="tel:9063575708" className="text-xl font-bold text-white hover:text-blue-300 transition-colors">9063575708</a>
            </LiquidGlassPanel>

            <LiquidGlassPanel glow="indigo" className="p-8 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6">
                <Mail className="w-6 h-6 text-indigo-400" />
              </div>
              <span className="text-indigo-400 text-xs font-bold tracking-widest uppercase mb-2 block">Email Address</span>
              <a href="mailto:collabsphere" className="text-xl font-bold text-white hover:text-indigo-300 transition-colors">collabsphere</a>
            </LiquidGlassPanel>

            <LiquidGlassPanel glow="purple" className="p-8 flex flex-col items-center text-center group cursor-pointer" onClick={() => window.open('https://x.com/Collabsphere56', '_blank')}>
              <div className="w-14 h-14 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-purple-400 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.005 4.005H5.059z" />
                </svg>
              </div>
              <span className="text-purple-400 text-xs font-bold tracking-widest uppercase mb-2 block">Social Network</span>
              <span className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors flex items-center justify-center gap-1">
                @Collabsphere56 <ChevronRight className="w-4 h-4" />
              </span>
            </LiquidGlassPanel>
          </div>
        </SectionReveal>
      </section>

      {/* Ministry Access Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020617]/90 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, rotateX: 20 }}
              animate={{ 
                scale: 1, 
                y: 0, 
                rotateX: 0,
                x: error ? [-10, 10, -10, 10, 0] : 0 
              }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ 
                duration: 0.4, 
                x: { duration: 0.4 } 
              }}
              className="w-full max-w-lg perspective-[1000px]"
            >
              <LiquidGlassPanel className={`p-10 ${error ? 'border-red-500/50 shadow-[0_0_40px_rgba(239,68,68,0.2)]' : 'border-cyan-500/50 shadow-[0_0_50px_rgba(6,182,212,0.2)]'}`}>
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-3">
                    <Lock className={`w-6 h-6 ${error ? 'text-red-400' : 'text-cyan-400'}`} />
                    <h3 className="text-3xl font-black tracking-tight text-white">Executive Access</h3>
                  </div>
                  <button onClick={() => { setIsModalOpen(false); setError(false); setAccessCode(''); }} className="text-slate-500 hover:text-white transition-colors">
                    <div className="rotate-45 text-4xl leading-none font-light">+</div>
                  </button>
                </div>
                
                <p className="text-slate-400 mb-8 text-base leading-relaxed">
                  You are accessing a secure node. Please enter the cryptographic clearance code provided by the AP IT Ministry.
                </p>
                
                <div className="relative mb-6">
                  <input
                    type="password"
                    value={accessCode}
                    onChange={(e) => setAccessCode(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAuthenticate();
                    }}
                    placeholder="ENTER CLEARANCE CODE"
                    className={`w-full bg-slate-950/80 border-2 rounded-2xl px-6 py-5 focus:outline-none text-center tracking-[0.5em] font-mono transition-all duration-300 text-lg shadow-inner ${
                      error ? 'border-red-500/50 text-red-400 focus:border-red-500/80 focus:shadow-[0_0_20px_rgba(239,68,68,0.2)]' : 'border-white/10 focus:border-cyan-500/50 text-cyan-400 focus:shadow-[0_0_20px_rgba(6,182,212,0.2)]'
                    }`}
                  />
                  {error && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="absolute -bottom-8 left-0 right-0 text-red-400 text-sm font-bold text-center flex items-center justify-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                      ACCESS DENIED: INVALID CLEARANCE
                    </motion.div>
                  )}
                </div>

                <button 
                  onClick={handleAuthenticate}
                  className={`w-full py-5 rounded-2xl font-black tracking-[0.2em] uppercase transition-all duration-300 text-white shadow-lg overflow-hidden relative group mt-8 ${
                    error ? 'bg-gradient-to-r from-red-600 to-red-800 hover:shadow-[0_0_30px_rgba(239,68,68,0.4)]' : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-[0_0_40px_rgba(6,182,212,0.5)] hover:scale-[1.02]'
                  }`}
                >
                  <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Authenticate Identity
                </button>
              </LiquidGlassPanel>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
