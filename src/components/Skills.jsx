import React from "react";
import { motion } from "framer-motion";

function Skills() {
  // നിങ്ങളുടെ പുതിയ തീമിന് അനുയോജ്യമായ രീതിയിൽ എല്ലാ സ്കില്ലുകളുടെയും പ്രോഗ്രസ്സ് ബാർ കളറുകളും ഗ്ലോയും മാറ്റി
  const skillList = [
    { name: "HTML", level: "90%", color: "from-green-500 to-[#00ff41]", glow: "shadow-green-500/5" },
    { name: "CSS", level: "85%", color: "from-green-400 to-emerald-500", glow: "shadow-emerald-500/5" },
    { name: "JavaScript", level: "80%", color: "from-emerald-400 to-[#00ff41]", glow: "shadow-green-500/5" },
    { name: "React", level: "85%", color: "from-[#00ff41] to-emerald-600", glow: "shadow-emerald-500/5" },
    { name: "Python", level: "75%", color: "from-green-600 to-emerald-400", glow: "shadow-green-600/5" },
  ];

  return (
    // ഹോം പേജിന് മാച്ചായി പ്യുവർ ബ്ലാക്ക് ബാക്ക്ഗ്രൗണ്ടിലേക്ക് (#020204) മാറ്റി, font-mono ചേർത്തു
    <div className="relative w-full flex flex-col justify-center items-center px-6 py-24 bg-[#020204] overflow-hidden font-mono">
      
      {/* --- BACKGROUND GLOW EFFECTS (Neon Green & Emerald ഗ്ലോ) --- */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#00ff41]/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none"></div>

      {/* ഡെവലപ്പർ ഗ്രിഡ് ലൈനുകൾ (ഹോം പേജിലെ അതേ പാറ്റേൺ) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ff4105_1px,transparent_1px),linear-gradient(to_bottom,#00ff4105_1px,transparent_1px)] bg-[size:35px_35px]"></div>

      {/* --- SECTION TITLE --- */}
      <div className="relative z-10 mb-16 text-center">
        <span className="text-xs font-mono tracking-[0.3em] text-[#00ff41] uppercase block mb-2">
          // Tech Stack
        </span>
        <h2 className="text-4xl md:text-5xl font-black tracking-wider text-white font-sans">
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-[#00ff41] to-emerald-400">Skills</span>
        </h2>
        <div className="w-12 h-[3px] bg-gradient-to-r from-green-500 to-[#00ff41] mx-auto mt-4 rounded-full shadow-[0_0_10px_#00ff41]"></div>
      </div>

      {/* --- SKILLS GRID CONTAINER --- */}
      <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillList.map((skill, index) => (
          <motion.div
            key={skill.name}
            id="skills"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className={`relative p-6 rounded-2xl bg-slate-950/80 border border-[#00ff41]/10 backdrop-blur-xl shadow-xl hover:border-[#00ff41]/30 hover:bg-slate-950/90 transition-all duration-300 group ${skill.glow} hover:shadow-2xl`}
          >
            {/* Tech Corner Accent */}
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${skill.color} opacity-5 blur-2xl rounded-tr-2xl group-hover:opacity-15 transition-opacity duration-500`}></div>

            {/* Header: Name & Percentage */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white tracking-wide font-sans group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-green-300">
                {skill.name}
              </h3>
              <span className={`text-sm font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r ${skill.color}`}>
                {skill.level}
              </span>
            </div>

            {/* --- VISUAL PROGRESS BAR --- */}
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden relative border border-white/5">
              {/* Animated Inner Fill */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: skill.level }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
              >
                {/* Light reflection effect inside the bar */}
                <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.2)_50%,transparent_100%)] animate-[shimmer_2s_infinite] bg-[length:200%_100%]"></div>
              </motion.div>
            </div>

            {/* Footer Tag */}
            <div className="mt-4 flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span>STATUS // VERIFIED</span>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#00ff41]/80 font-medium">READY</span>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
}

export default Skills;