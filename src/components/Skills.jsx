import React from "react";
import { motion } from "framer-motion";

function Skills() {
  // ഓരോ സ്കില്ലിനും അതിന്റെ തനത് കളറുകളും പ്രോഗ്രസ്സും സെറ്റ് ചെയ്യുന്നു
  const skillList = [
    { name: "HTML", level: "90%", color: "from-orange-500 to-red-500", glow: "shadow-orange-500/20" },
    { name: "CSS", level: "85%", color: "from-blue-500 to-cyan-500", glow: "shadow-blue-500/20" },
    { name: "JavaScript", level: "80%", color: "from-yellow-400 to-amber-500", glow: "shadow-yellow-500/20" },
    { name: "React", level: "85%", color: "from-cyan-400 to-indigo-500", glow: "shadow-cyan-500/20" },
    { name: "Python", level: "75%", color: "from-blue-600 to-yellow-500", glow: "shadow-blue-600/20" },
  ];

  return (
    <div className="relative w-full flex flex-col justify-center items-center px-6 py-24 bg-[#0a051b] overflow-hidden">
      
      {/* --- BACKGROUND GLOW EFFECTS --- */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-pink-600/10 blur-[120px] pointer-events-none"></div>

      {/* --- SECTION TITLE --- */}
      <div className="relative z-10 mb-16 text-center">
        <span className="text-xs font-mono tracking-[0.3em] text-pink-500 uppercase block mb-2">
          // Tech Stack
        </span>
        <h2 className="text-4xl md:text-5xl font-black tracking-wider text-white">
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-sky-400">Skills</span>
        </h2>
        <div className="w-12 h-[3px] bg-pink-500 mx-auto mt-4 rounded-full"></div>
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
            className={`relative p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-xl shadow-xl hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300 group ${skill.glow} hover:shadow-2xl`}
          >
            {/* Tech Corner Accent */}
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${skill.color} opacity-5 blur-2xl rounded-tr-2xl group-hover:opacity-20 transition-opacity duration-500`}></div>

            {/* Header: Name & Percentage */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300">
                {skill.name}
              </h3>
              <span className={`text-sm font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r ${skill.color}`}>
                {skill.level}
              </span>
            </div>

            {/* --- VISUAL PROGRESS BAR (ആരും കാണാത്ത പ്രൊഫഷണൽ രീതി) --- */}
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
                <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.3)_50%,transparent_100%)] animate-[shimmer_2s_infinite] bg-[length:200%_100%]"></div>
              </motion.div>
            </div>

            {/* Footer Tag */}
            <div className="mt-4 flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span>STATUS // VERIFIED</span>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-slate-400">READY</span>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
}

export default Skills;