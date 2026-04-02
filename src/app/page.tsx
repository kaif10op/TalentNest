"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { Search, MapPin, Zap, Brain, UploadCloud, Crosshair, Fingerprint, Activity } from "lucide-react";
import { motion, useMotionValue, useSpring, Variants, useScroll, useTransform } from "framer-motion";
import { Magnetic } from "@/components/ui/magnetic";
import { TiltCard } from "@/components/ui/tilt-card";

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const maskEnter: Variants = {
  hidden: { y: "150%" },
  show: { y: "0%", transition: { type: "tween", ease: [0.76, 0, 0.24, 1], duration: 1.2 } },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 40, damping: 20 } },
};

function AnimatedCounter({ from, to }: { from: number; to: number }) {
  const [count, setCount] = useState(from);
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (count < to) {
      timeout = setTimeout(() => {
        const step = Math.max(1, Math.floor((to - count) / 5));
        setCount(count + step);
      }, 50);
    }
    return () => clearTimeout(timeout);
  }, [count, to]);

  return <span className="font-mono tabular-nums">{count}%</span>;
}

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Spotlight Cursor Math
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 20, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 20, damping: 30 });
  
  const handlePointerMove = ({ currentTarget, clientX, clientY }: React.PointerEvent) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  // 3D Parallax Scroll Math
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 800], [0, 300]);
  const scaleHero = useTransform(scrollY, [0, 400], [1, 0.85]);
  const opacityHero = useTransform(scrollY, [0, 500], [1, 0]);

  const yBento = useTransform(scrollY, [0, 1000], [150, 0]);

  const headlineLines = [
    { text: "Recruitment is broken.", highlight: "" },
    { text: "We fixed it with", highlight: "AI." }
  ];

  return (
    <div 
      className="relative flex flex-col items-center bg-slate-50 dark:bg-[#070707] min-h-screen text-slate-900 dark:text-white overflow-hidden selection:bg-blue-500/30 w-full transition-colors duration-500"
      onPointerMove={handlePointerMove}
      ref={containerRef}
    >
      <motion.div 
         style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
         className="pointer-events-none absolute size-[1000px] bg-blue-600/20 dark:bg-blue-600/10 rounded-full blur-[150px] z-0 mix-blend-multiply dark:mix-blend-screen transition-colors duration-500"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3333331a_1px,transparent_1px),linear-gradient(to_bottom,#3333331a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Hero Section */}
      <motion.section 
         style={{ y: yHero, scale: scaleHero, opacity: opacityHero }}
         className="w-full relative flex flex-col items-center pt-8 pb-32 px-4 z-10 will-change-transform"
      >
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="w-full max-w-5xl flex flex-col items-center">
          
          <motion.div variants={fadeInUp} className="group relative mb-6">
            <div className="absolute inset-0 bg-blue-500 rounded-full blur-md opacity-20 group-hover:opacity-60 transition duration-700"></div>
            <div className="relative px-6 py-2 bg-white dark:bg-[#111] backdrop-blur-xl border border-black/5 dark:border-white/5 rounded-full text-xs font-bold text-blue-700 dark:text-blue-200 tracking-widest uppercase flex items-center space-x-3 transition-colors duration-500">
              <Crosshair className="w-4 h-4 text-blue-500 dark:text-blue-400" />
              <span>Contextual Intelligence Engine</span>
            </div>
          </motion.div>
          
          <div className="flex flex-col items-center text-center space-y-2 mb-8">
             {headlineLines.map((line, i) => (
                <div key={i} className="overflow-hidden">
                   <motion.h1 
                     variants={maskEnter}
                     className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 dark:text-white/90 leading-[1.1]"
                   >
                     {line.text} <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-600">{line.highlight}</span>
                   </motion.h1>
                </div>
             ))}
          </div>

          <motion.p variants={fadeInUp} className="text-lg md:text-2xl text-slate-600 dark:text-zinc-400/80 max-w-2xl mx-auto font-medium leading-relaxed mb-28 text-center relative z-10">
            Drop your resume. Our dense vector engine intercepts and matches billions of data points in milliseconds to find your perfect fit.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="w-full max-w-2xl flex flex-col items-center relative z-20 pb-12">
             <Magnetic strength={0.3}>
                <Link href="/jobs" className="group relative inline-flex items-center justify-center">
                  <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2rem] blur-xl opacity-20 dark:opacity-30 group-hover:opacity-80 dark:group-hover:opacity-100 transition-all duration-700" />
                  
                  {/* Floating Circular SVG Text */}
                  <motion.div 
                    animate={{ rotate: 360 }} 
                    transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
                    className="absolute w-[360px] h-[360px] opacity-20 dark:opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
                  >
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                       <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                       <text className="text-[9px] font-black uppercase tracking-widest fill-black dark:fill-white transition-colors duration-500">
                          <textPath href="#circlePath" startOffset="0%">
                             INITIATE VECTOR MATCH SCAN • INITIATE VECTOR MATCH SCAN •
                          </textPath>
                       </text>
                    </svg>
                  </motion.div>

                  <div className="relative h-20 w-80 bg-slate-900 text-white dark:bg-white dark:text-black font-extrabold text-2xl rounded-[2rem] flex items-center justify-center transition-all group-active:scale-95 shadow-[0_0_0_1px_rgba(0,0,0,0.1)_inset] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1)_inset]">
                     Initiate Scan <Zap className="w-6 h-6 ml-3 text-white dark:text-blue-600 group-hover:text-amber-300 dark:group-hover:fill-blue-600 transition-all" />
                  </div>
                </Link>
             </Magnetic>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Hyper-Kinetic Marquee Wall */}
      <section className="w-full py-8 overflow-hidden relative z-0 opacity-80 mix-blend-multiply dark:mix-blend-screen bg-slate-200/50 dark:bg-black/40 border-y border-black/5 dark:border-white/5 transition-colors duration-500">
         <motion.div 
           animate={{ x: [0, -2000] }} 
           transition={{ ease: "linear", duration: 25, repeat: Infinity }}
           className="whitespace-nowrap flex font-black text-6xl md:text-[6rem] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-slate-900/20 to-transparent dark:from-white/10 dark:to-transparent"
         >
           {[...Array(3)].map((_, i) => (
             <span key={i} className="mx-6 uppercase">
               ⚡ Automated Job Discovery • Strict AI Matching • Find Your Perfect Role • Instant Contextual Search
             </span>
           ))}
         </motion.div>
      </section>

      {/* 3D Bento Grid Section */}
      <motion.section 
         style={{ y: yBento }}
         className="w-full max-w-7xl mx-auto px-4 py-32 relative z-10 will-change-transform"
      >
         <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[340px]"
         >
            {/* Bento Box 1 */}
            <TiltCard className="md:col-span-2 overflow-hidden group">
               <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 group-hover:bg-blue-500/20 dark:group-hover:bg-blue-500/30 transition-all duration-1000 -z-10" />
               <div className="flex flex-col h-full justify-between relative z-10">
                  <div className="w-14 h-14 bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-2xl flex items-center justify-center shadow-sm dark:shadow-inner transition-colors duration-500">
                     <Brain className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white transition-colors duration-500">Mathematical Vector Search</h3>
                    <p className="text-slate-600 dark:text-zinc-400 font-medium text-lg max-w-lg transition-colors duration-500">We don't match keywords. We use multi-dimensional pgvector text embedding matching to find jobs requiring your specific contextual skills.</p>
                  </div>
               </div>
               
               <div className="absolute right-10 bottom-10 z-0">
                  <div className="text-8xl md:text-[8rem] font-black tracking-tighter text-slate-900/5 hover:text-slate-900/20 dark:text-white/5 dark:hover:text-white/20 transition-all duration-700 cursor-default">
                     <AnimatedCounter from={0} to={99} />
                  </div>
               </div>
            </TiltCard>

            {/* Bento Box 2 */}
            <TiltCard className="overflow-hidden group">
               <div className="flex flex-col h-full justify-between relative z-10">
                  <div className="w-14 h-14 bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-2xl flex items-center justify-center shadow-sm dark:shadow-inner transition-colors duration-500">
                     <Fingerprint className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white transition-colors duration-500">Local Parsing Engine</h3>
                    <p className="text-slate-600 dark:text-zinc-400 font-medium text-base transition-colors duration-500">Your PDF never trains third-party models. It parses securely locally.</p>
                  </div>
               </div>

               <div className="absolute inset-x-8 bottom-0 h-32 bg-slate-900/5 dark:bg-white/5 rounded-t-xl overflow-hidden border border-black/5 dark:border-white/10 border-b-0 opacity-50 group-hover:opacity-100 transition-opacity z-0">
                  <motion.div 
                     animate={{ y: [0, 128, 0] }}
                     transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                     className="w-full h-1 bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.5)] dark:shadow-[0_0_20px_rgba(99,102,241,1)]"
                  />
                  <div className="w-full h-full bg-repeating-linear-gradient(to_bottom,transparent,transparent_8px,rgba(0,0,0,0.02)_8px,rgba(0,0,0,0.02)_9px) dark:bg-repeating-linear-gradient(to_bottom,transparent,transparent_8px,rgba(255,255,255,0.05)_8px,rgba(255,255,255,0.05)_9px)" />
               </div>
            </TiltCard>

            {/* Bento Box 3 */}
            <TiltCard className="overflow-hidden group">
               <div className="flex flex-col h-full justify-between relative z-10">
                  <div className="w-14 h-14 bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-2xl flex items-center justify-center shadow-sm dark:shadow-inner transition-colors duration-500">
                     <Activity className="w-6 h-6 text-emerald-500 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white transition-colors duration-500">Real-time Markdown Sync</h3>
                    <p className="text-slate-600 dark:text-zinc-400 font-medium text-base transition-colors duration-500">Paste a greenhouse URL, firecrawl instantly structures the raw data.</p>
                  </div>
               </div>
            </TiltCard>

            {/* Bento Box 4 */}
            <TiltCard className="md:col-span-2 overflow-hidden group">
               <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[80px] -translate-y-1/2 -translate-x-1/4 group-hover:bg-purple-500/20 transition-all duration-1000 -z-10" />
               <div className="flex flex-col md:flex-row items-center justify-between h-full relative z-10">
                  <div className="max-w-md">
                    <h3 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white transition-colors duration-500">Own your pipeline.</h3>
                    <p className="text-slate-600 dark:text-zinc-400 font-medium text-lg transition-colors duration-500">Save bookmarks instantly to local storage. Export mass-matched positions to CSV spreadsheets flawlessly.</p>
                  </div>
                  <Magnetic strength={0.2}>
                     <div className="mt-8 md:mt-0 px-8 py-4 bg-white shadow-sm dark:shadow-none dark:bg-white/10 backdrop-blur-md rounded-2xl border border-black/5 dark:border-white/20 font-bold tracking-wide hover:bg-slate-50 dark:hover:bg-white/20 transition-colors cursor-pointer flex items-center space-x-2 text-slate-900 dark:text-white">
                       <span>Try the Sandbox</span> <Zap className="w-4 h-4 ml-2" />
                     </div>
                  </Magnetic>
               </div>
            </TiltCard>

         </motion.div>
      </motion.section>
      
    </div>
  );
}
