import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <div className="relative w-full min-h-screen flex flex-col justify-center items-center px-6 py-24 bg-[#0a051b] overflow-hidden">
      
      {/* --- UNIQUE BACKGROUND EFFECTS (അറോറ ഗ്ലോ) --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-pink-600/10 via-purple-600/10 to-indigo-600/5 blur-[150px] animate-pulse"></div>
      
      {/* Subtle Binary Grid Pattern Background */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(139,92,246,0.05)_1px,transparent_1px)] [background-size:32px_32px]"></div>

      {/* --- MAIN LAYOUT CONTAINER --- */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col md:flex-row gap-12 items-center justify-between">
        
        {/* LEFT SIDE: Dynamic Interactive Badge Stack (ആരും കാണാത്ത ഡിസൈൻ) */}
        <div className="w-full md:w-2/5 flex flex-col gap-4 relative">
          
          {/* Card 1: Current Status */}
          <motion.div 
            whileHover={{ scale: 1.05, rotate: -1 }}
            className="p-5 rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/5 shadow-xl flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 font-bold text-xl">
              🚀
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">Current Status</p>
              <p className="text-white font-medium text-sm md:text-base">Aspiring Engineer</p>
            </div>
          </motion.div>

          {/* Card 2: Location */}
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="p-5 rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/5 shadow-xl flex items-center gap-4 md:translate-x-6"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-xl">
              📍
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">Based In</p>
              <p className="text-white font-medium text-sm md:text-base">Kaimanam, Trivandrum</p>
            </div>
          </motion.div>

          {/* Card 3: Core Focus */}
          <motion.div 
            whileHover={{ scale: 1.05, rotate: -1 }}
            className="p-5 rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/5 shadow-xl flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-400/20 flex items-center justify-center text-sky-400 font-bold text-xl">
              💻
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">Core Focus</p>
              <p className="text-white font-medium text-sm md:text-base">Frontend & UI Experiences</p>
            </div>
          </motion.div>

        </div>

        {/* RIGHT SIDE: Premium Asymmetric Text Block */}
        <motion.section
          id="about"
          className="
            relative 
            w-full 
            md:w-3/5 
            p-8 md:p-12 
            rounded-3xl 
            bg-gradient-to-br from-slate-950/60 to-purple-950/20
            border border-purple-500/20
            backdrop-blur-2xl
            shadow-[0_20px_50px_rgba(0,0,0,0.3)]
            overflow-hidden
            group
          "
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Inside Tech Highlight Corner */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-b from-purple-500/10 to-transparent blur-xl pointer-events-none"></div>
          
          {/* Cyber decoration lines */}
          <div className="absolute top-4 left-6 flex gap-1">
            <span className="w-2 h-2 rounded-full bg-pink-500/40"></span>
            <span className="w-2 h-2 rounded-full bg-purple-500/40"></span>
            <span className="w-2 h-2 rounded-full bg-sky-500/40"></span>
          </div>

          <span className="text-xs font-mono tracking-[0.3em] text-purple-400 uppercase block mb-3 mt-2">
            // WHO AM I
          </span>

          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Crafting Digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-sky-400">
              Realities with Code.
            </span>
          </h2>

          <p className="text-slate-300 text-base md:text-lg font-light leading-relaxed space-y-4">
            I am a tech enthusiast currently pursuing my diploma in 
            <span className="text-white font-medium"> Computer Engineering </span> 
            at Women's Polytechnic College, Kaimanam. 
            <br /><br />
            My true passion lies in building interactive, highly visual web ecosystems. I bridge the gap between complex logic and beautiful design, ensuring every digital experience I create feels seamless, fast, and unique.
          </p>

          {/* Subtle signature footer */}
          <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-500">
            <span>SREETHU // PORTFOLIO</span>
            <span className="text-pink-500/60 animate-pulse">● AVAILABLE FOR PROJECTS</span>
          </div>

        </motion.section>

      </div>
    </div>
  );
}

export default About;