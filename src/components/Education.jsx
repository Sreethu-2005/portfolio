import React from "react";

function Education() {
  return (
    // Home, About പേജുകൾക്ക് മാച്ചായി പ്യുവർ ബ്ലാക്ക് ബാക്ക്ഗ്രൗണ്ടിലേക്ക് (#020204) മാറ്റി
    <div className="relative w-full flex flex-col justify-center items-center px-6 py-24 bg-[#020204] overflow-hidden font-mono">
      
      {/* --- EXTRA UNIQUE BACKGROUND EFFECTS --- */}
      {/* 1. Developer Grid Lines (ഹോം പേജിലെ അതേ ഗ്രിഡ് പാറ്റേൺ) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ff4105_1px,transparent_1px),linear-gradient(to_bottom,#00ff4105_1px,transparent_1px)] bg-[size:35px_35px]"></div>
      
      {/* 2. Cyberpunk Laser Light Lines across the background (Green Tint) */}
      <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#00ff41]/20 to-transparent blur-sm"></div>
      <div className="absolute top-1/2 left-1/4 w-[2px] h-64 bg-gradient-to-b from-transparent via-emerald-500/20 to-transparent blur-sm"></div>

      {/* 3. Deep Neon Glow Orbs (Green & Emerald) */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 rounded-full bg-[#00ff41]/5 blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full bg-emerald-500/5 blur-[100px]"></div>

      {/* --- TITLE WITH MATRIX GLOW --- */}
      <div className="relative z-10 mb-16 text-center">
        <span className="text-xs font-mono tracking-[0.3em] text-[#00ff41] uppercase block mb-2">
          // EDUCATION_HISTORY
        </span>
        <h2 className="text-4xl md:text-5xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-[#00ff41] to-emerald-400 uppercase font-sans">
          My Journey
        </h2>
        <div className="w-24 h-[3px] bg-gradient-to-r from-green-500 to-[#00ff41] mx-auto mt-4 rounded-full shadow-[0_0_10px_#00ff41]"></div>
      </div>

      {/* --- MAIN CARD --- */}
      <section
        id="education"
        className="
          relative
          z-10
          w-full
          max-w-xl
          p-8 md:p-12
          rounded-3xl
          bg-slate-950/80
          backdrop-blur-2xl
          border border-[#00ff41]/10
          shadow-[0_0_50px_rgba(0,255,65,0.02)]
          overflow-hidden
          transition-all duration-700 ease-out
          hover:-translate-y-4
          hover:rotate-1
          hover:border-[#00ff41]/30
          hover:shadow-[0_20px_80px_rgba(0,255,65,0.15)]
          group
        "
      >
        {/* Inside Animated Glow Corner (Green Glow) */}
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-gradient-to-br from-green-500 to-emerald-600 opacity-10 blur-2xl rounded-full group-hover:scale-150 transition-all duration-700"></div>

        {/* Futuristic Card Header Element */}
        <div className="absolute top-0 left-12 px-6 py-1 bg-gradient-to-r from-green-500 to-emerald-600 text-[10px] font-mono uppercase tracking-widest text-white rounded-b-xl shadow-md">
          Academic Qualification
        </div>

        {/* Card Content Layout */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mt-4">
          
          {/* Tech Icon Placeholder (Green Theme) */}
          <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-[#00ff41]/5 border border-[#00ff41]/20 flex items-center justify-center shadow-inner group-hover:border-[#00ff41] group-hover:rotate-12 group-hover:bg-[#00ff41]/10 transition-all duration-500">
            <svg className="w-8 h-8 text-[#00ff41]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l9-5-9-5-9 5 9 5z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
            </svg>
          </div>

          {/* Texts */}
          <div className="flex-1 text-center md:text-left space-y-3">
            <span className="text-xs font-mono tracking-widest text-[#00ff41] uppercase bg-[#00ff41]/5 px-3 py-1 rounded-md border border-[#00ff41]/20">
              Diploma
            </span>

            <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mt-2 font-sans group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-green-300 transition-all duration-300">
              Computer Engineering
            </h3>

            <p className="text-slate-400 text-lg font-light flex items-center justify-center md:justify-start gap-2 font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-pulse"></span>
              Women's Polytechnic College
            </p>

            <div className="pt-2">
              <span className="inline-block px-4 py-1.5 rounded-lg bg-white/[0.02] text-green-400 border border-[#00ff41]/10 font-mono text-sm tracking-wider shadow-sm group-hover:border-[#00ff41]/30 group-hover:text-white group-hover:bg-[#00ff41]/5 transition-all duration-300">
                2024 - 2027
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Decorative Cyber Bar */}
        <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-gradient-to-r from-green-400 via-[#00ff41] to-emerald-500 group-hover:w-full transition-all duration-700"></div>
      </section>

    </div>
  );
}

export default Education;