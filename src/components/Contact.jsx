import React from "react";
import { motion } from "framer-motion";

function Contact() {
  return (
    // ഹോം പേജിന് മാച്ചായി പ്യുവർ ബ്ലാക്ക് ബാക്ക്ഗ്രൗണ്ടിലേക്ക് (#020204) മാറ്റി, font-mono ചേർത്തു
    <div className="relative w-full min-h-screen flex flex-col justify-center items-center px-6 py-24 bg-[#020204] overflow-hidden font-mono">
      
      {/* --- UNIQUE BACKGROUND EFFECTS (Neon Green റഡാർ പൾസ്) --- */}
      {/* Concentric Animated Radar Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#00ff41]/5 rounded-full pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-emerald-500/10 rounded-full animate-ping pointer-events-none duration-1000"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-[#00ff41]/10 rounded-full pointer-events-none"></div>

      {/* ഡെവലപ്പർ ഗ്രിഡ് ലൈനുകൾ (ഹോം പേജിലെ അതേ പാറ്റേൺ) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ff4105_1px,transparent_1px),linear-gradient(to_bottom,#00ff4105_1px,transparent_1px)] bg-[size:35px_35px]"></div>

      {/* Deep Background Neon Glow */}
      <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-t from-green-500/5 to-transparent blur-[120px] pointer-events-none"></div>

      {/* --- SECTION TITLE --- */}
      <div className="relative z-10 mb-16 text-center">
        <span className="text-xs font-mono tracking-[0.3em] text-[#00ff41] uppercase block mb-2">
          // Let's Connect
        </span>
        <h2 className="text-4xl md:text-5xl font-black tracking-wider text-white font-sans">
          Stay In <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-[#00ff41] to-emerald-400">Touch</span>
        </h2>
        <div className="w-16 h-[3px] bg-gradient-to-r from-green-500 to-[#00ff41] mx-auto mt-4 rounded-full shadow-[0_0_10px_rgba(0,255,65,0.5)]"></div>
      </div>

      {/* --- MAIN CONTACT CONTAINER --- */}
      <motion.section
        id="contact"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="
          relative 
          z-10 
          w-full 
          max-w-2xl 
          p-8 md:p-12 
          rounded-3xl 
          bg-slate-950/80 
          backdrop-blur-2xl 
          border border-[#00ff41]/10 
          shadow-[0_30px_100px_rgba(0,0,0,0.6)]
          overflow-hidden
          group
          hover:border-[#00ff41]/20
          transition-all
          duration-500
        "
      >
        {/* Top Tech Border Accent - Changed to Green Gradient */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#00ff41]/30 to-transparent"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Left Side: Call to Action Text */}
          <div className="text-center md:text-left space-y-4 font-sans">
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Have an exciting project in mind?
            </h3>
            <p className="text-slate-400 text-sm font-light leading-relaxed">
              I am currently open to new opportunities, internships, and freelance projects. Let's build something extraordinary together!
            </p>
            <div className="pt-2 hidden md:block">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00ff41]/5 border border-[#00ff41]/20 text-[#00ff41] font-mono text-[10px] uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-pulse"></span>
                Fast Response Active
              </span>
            </div>
          </div>

          {/* Right Side: Interactive Communication Channels */}
          <div className="flex flex-col gap-4">
            
            {/* Email Channel */}
            <motion.a
              href="mailto:sreethuajeesh98@gmail.com"
              whileHover={{ scale: 1.03, x: 5 }}
              className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.01] border border-[#00ff41]/10 hover:border-[#00ff41]/40 hover:bg-[#00ff41]/5 transition-all duration-300 group/item"
            >
              <div className="w-10 h-10 rounded-lg bg-[#00ff41]/5 border border-[#00ff41]/20 flex items-center justify-center text-[#00ff41] group-hover/item:bg-[#00ff41] group-hover/item:text-black font-bold transition-all duration-300">
                ✉️
              </div>
              <div className="text-left overflow-hidden">
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Email Me</p>
                <p className="text-slate-200 text-sm font-medium truncate">sreethuajeesh98@gmail.com</p>
              </div>
            </motion.a>

            {/* Phone Channel */}
            <motion.a
              href="tel:8590956761"
              whileHover={{ scale: 1.03, x: 5 }}
              className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.01] border border-[#00ff41]/10 hover:border-[#00ff41]/40 hover:bg-[#00ff41]/5 transition-all duration-300 group/item"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-500/5 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover/item:bg-emerald-500 group-hover/item:text-black font-bold transition-all duration-300">
                📞
              </div>
              <div className="text-left">
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Call Me</p>
                <p className="text-slate-200 text-sm font-medium">+91 8590956761</p>
              </div>
            </motion.a>

          </div>

        </div>

        {/* Footer Brand Line inside the Card */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-slate-500 gap-2">
          <span>DESIGNED & CODED BY SREETHU</span>
          <span>© 2026 ALL RIGHTS RESERVED</span>
        </div>

      </motion.section>

    </div>
  );
}

export default Contact;