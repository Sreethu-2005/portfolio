import React from "react";

function Education() {
  return (
    <div className="relative w-full flex flex-col justify-center items-center px-6 py-24 bg-[#0a051b] overflow-hidden">
      
      {/* --- EXTRA UNIQUE BACKGROUND EFFECTS (ആരും കാണാത്ത രീതിയിൽ) --- */}
      {/* 1. Futuristic Tech Grid for Education Section */}
      <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px] opacity-10"></div>
      
      {/* 2. Cyberpunk Laser Light Lines across the background */}
      <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-sky-500/40 to-transparent blur-sm"></div>
      <div className="absolute top-1/2 left-1/4 w-[2px] h-64 bg-gradient-to-b from-transparent via-purple-500/30 to-transparent blur-sm"></div>

      {/* 3. Deep Neon Glow Orbs */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 rounded-full bg-sky-500/10 blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full bg-purple-500/10 blur-[100px]"></div>

      {/* --- TITLE WITH METALLIC GLOW --- */}
      <div className="relative z-10 mb-16 text-center">
        <h2 className="text-4xl md:text-5xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-purple-400 to-pink-400 uppercase">
          My Journey
        </h2>
        <div className="w-24 h-[3px] bg-gradient-to-r from-sky-500 to-purple-500 mx-auto mt-4 rounded-full shadow-[0_0_10px_#38bdf8]"></div>
      </div>

      {/* --- MAIN CARD (WITH 3D FLOATING & GLOW EFFECT) --- */}
      <section
        id="education"
        className="
          relative
          z-10
          w-full
          max-w-xl
          p-8 md:p-12
          rounded-3xl
          bg-slate-950/40
          backdrop-blur-2xl
          border border-white/10
          shadow-[0_0_50px_rgba(56,189,248,0.1)]
          overflow-hidden
          transition-all duration-700 ease-out
          hover:-translate-y-4
          hover:rotate-1
          hover:border-sky-400/40
          hover:shadow-[0_20px_80px_rgba(56,189,248,0.25)]
          group
        "
      >
        {/* Inside Animated Glow Corner */}
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-gradient-to-br from-sky-500 to-purple-600 opacity-20 blur-2xl rounded-full group-hover:scale-150 transition-all duration-700"></div>

        {/* Futuristic Card Header Element */}
        <div className="absolute top-0 left-12 px-6 py-1 bg-gradient-to-r from-sky-500 to-purple-500 text-[10px] font-mono uppercase tracking-widest text-white rounded-b-xl shadow-md">
          Academic Qualification
        </div>

        {/* Card Content Layout */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mt-4">
          
          {/* Tech Icon Placeholder (Unique Circle) */}
          <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500/10 to-purple-500/10 border border-sky-400/30 flex items-center justify-center shadow-inner group-hover:border-sky-400 group-hover:rotate-12 transition-all duration-500">
            <svg className="w-8 h-8 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l9-5-9-5-9 5 9 5z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
            </svg>
          </div>

          {/* Texts */}
          <div className="flex-1 text-center md:text-left space-y-3">
            <span className="text-xs font-mono tracking-widest text-sky-400 uppercase bg-sky-400/10 px-3 py-1 rounded-md border border-sky-400/20">
              Diploma
            </span>

            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mt-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-sky-300 transition-all duration-300">
              Computer Engineering
            </h3>

            <p className="text-slate-400 text-lg font-light flex items-center justify-center md:justify-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
              Women's Polytechnic College
            </p>

            <div className="pt-2">
              <span className="inline-block px-4 py-1.5 rounded-lg bg-white/[0.03] text-purple-300 border border-white/10 font-mono text-sm tracking-wider shadow-sm group-hover:border-purple-500/40 group-hover:text-white transition-all duration-300">
                2024 - 2027
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Decorative Cyber Bar */}
        <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-gradient-to-r from-sky-400 via-purple-500 to-pink-500 group-hover:w-full transition-all duration-700"></div>
      </section>

    </div>
  );
}

export default Education;