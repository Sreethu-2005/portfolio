import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    // ഹോം പേജിന് മാച്ചായി പ്യുവർ ബ്ലാക്ക് ബാക്ക്ഗ്രൗണ്ടിലേക്ക് (#020204) മാറ്റി, font-mono ചേർത്തു
    <div className="relative w-full min-h-screen flex flex-col justify-center items-center px-6 py-24 bg-[#020204] overflow-hidden font-mono">
      
      {/* --- UNIQUE BACKGROUND EFFECTS (Neon Green & Emerald ഗ്ലോ) --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-green-500/10 via-emerald-500/10 to-transparent blur-[130px] animate-pulse"></div>
      
      {/* ഡെവലപ്പർ ഗ്രിഡ് ലൈനുകൾ (ഹോം പേജിലെ അതേ പാറ്റേൺ) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ff4105_1px,transparent_1px),linear-gradient(to_bottom,#00ff4105_1px,transparent_1px)] bg-[size:35px_35px]"></div>

      {/* --- MAIN LAYOUT CONTAINER --- */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col md:flex-row gap-12 items-center justify-between">
        
        {/* LEFT SIDE: Dynamic Interactive Badge Stack (Neon Green തീമിൽ) */}
        <div className="w-full md:w-2/5 flex flex-col gap-4 relative">
          
          {/* Card 1: Current Status */}
          <motion.div 
            whileHover={{ scale: 1.05, rotate: -1 }}
            className="p-5 rounded-2xl bg-slate-950/40 backdrop-blur-xl border border-[#00ff41]/10 shadow-xl flex items-center gap-4 hover:border-[#00ff41]/30 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-[#00ff41]/5 border border-[#00ff41]/20 flex items-center justify-center text-[#00ff41] font-bold text-xl">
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
            className="p-5 rounded-2xl bg-slate-950/40 backdrop-blur-xl border border-[#00ff41]/10 shadow-xl flex items-center gap-4 md:translate-x-6 hover:border-[#00ff41]/30 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/5 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xl">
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
            className="p-5 rounded-2xl bg-slate-950/40 backdrop-blur-xl border border-[#00ff41]/10 shadow-xl flex items-center gap-4 hover:border-[#00ff41]/30 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-green-500/5 border border-green-500/20 flex items-center justify-center text-green-400 font-bold text-xl">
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
            bg-slate-950/80
            border border-[#00ff41]/10
            backdrop-blur-2xl
            shadow-[0_20px_50px_rgba(0,0,0,0.5)]
            overflow-hidden
            group
            hover:border-[#00ff41]/20
            transition-all
            duration-500
          "
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Inside Tech Highlight Corner (Green Glow) */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-b from-[#00ff41]/5 to-transparent blur-xl pointer-events-none"></div>
          
          {/* Cyber decoration lines */}
          <div className="absolute top-4 left-6 flex gap-1">
            <span className="w-2 h-2 rounded-full bg-[#00ff41]/40"></span>
            <span className="w-2 h-2 rounded-full bg-emerald-500/40"></span>
            <span className="w-2 h-2 rounded-full bg-green-600/40"></span>
          </div>

          <span className="text-xs font-mono tracking-[0.3em] text-[#00ff41] uppercase block mb-3 mt-2">
            // WHO AM I
          </span>

          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight font-sans">
            Crafting Digital <br />
            {/* ഹോം പേജിലെ അതേ ഗ്രീൻ ഗ്രാഡിയന്റ് ടെക്സ്റ്റ് ഇഫക്റ്റ് */}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-[#00ff41] to-emerald-400">
              Realities with Code.
            </span>
          </h2>

          <p className="text-slate-400 text-base md:text-lg font-light leading-relaxed space-y-4 font-sans">
            I am a tech enthusiast currently pursuing my diploma in 
            <span className="text-[#00ff41] font-mono font-medium bg-[#00ff41]/5 px-1.5 py-0.5 rounded border border-[#00ff41]/10 mx-1"> Computer Engineering </span> 
            at Women's Polytechnic College, Kaimanam. 
            <br /><br />
            My true passion lies in building interactive, highly visual web ecosystems. I bridge the gap between complex logic and beautiful design, ensuring every digital experience I create feels seamless, fast, and unique.
          </p>

          {/* Subtle signature footer */}
          <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-500">
            <span>SREETHU // PORTFOLIO</span>
            {/* ബ്ലിങ്ക് ചെയ്യുന്ന ഗ്രീൻ ലൈറ്റ് ഇൻഡിക്കേറ്റർ */}
            <span className="text-[#00ff41]/80 font-medium flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-pulse"></span>
              AVAILABLE FOR PROJECTS
            </span>
          </div>

        </motion.section>

      </div>
    </div>
  );
}

export default About;