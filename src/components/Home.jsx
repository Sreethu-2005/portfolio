import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import Navbar from "./Navabar";

// നമ്പറുകൾ തനിയെ കൗണ്ട് ചെയ്യാൻ സഹായിക്കുന്ന കോംപോണന്റ്
function Counter({ from, to, duration = 2 }) {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [displayValue, setDisplayValue] = useState(from);

  useEffect(() => {
    const controls = animate(count, to, { duration });
    return rounded.onChange((v) => setDisplayValue(v));
  }, [count, to, duration, rounded]);

  return <span>{displayValue}</span>;
}

function Home() {
  const fullText = "Hey! I am Sreethu";
  const [displayedText, setDisplayedText] = useState("");
  const canvasRef = useRef(null);
  
  // --- VARIETY: ടെർമിനൽ ലൈൻ മാറ്റങ്ങൾക്കുള്ള സ്റ്റേറ്റ് ---
  const [terminalLine, setTerminalLine] = useState("Initializing core_system.sys...");

  // ടെർമിനൽ ലോഗ് റൺ ചെയ്യാനുള്ള ലോജിക്
  useEffect(() => {
    const logs = [
      "Initializing core_system.sys...",
      "Loading developer profile Assets... DONE",
      "Establishing secure connection... OK",
      "Status: SECURE // Portfolio Active",
      "Database: CONNECTED TO PORT 3000",
      "Welcome, guest! Feel free to explore."
    ];
    let logIndex = 0;
    const logInterval = setInterval(() => {
      logIndex = (logIndex + 1) % logs.length;
      setTerminalLine(logs[logIndex]);
    }, 4000); // ഓരോ 4 സെക്കൻഡിലും ലോഗ് മാറും

    return () => clearInterval(logInterval);
  }, []);

  // MATRIX DIGITAL RAIN BACKGROUND EFFECT
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const katakana = "010101ABCDEFGHIJKLMNOPQRSTUVWXYZ$+-*<>_";
    const alphabet = katakana.split("");

    const fontSize = 14;
    const columns = canvas.width / fontSize;

    const rainDrops = [];
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = 1;
    }

    const draw = () => {
      ctx.fillStyle = "rgba(2, 2, 4, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00ff41"; 
      ctx.font = fontSize + "px monospace";

      for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet[Math.floor(Math.random() * alphabet.length)];
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
    };

    const interval = setInterval(draw, 30);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // ടൈപ്പിംഗ് ഇഫക്റ്റ്
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText(fullText.slice(0, index + 1));
      index++;
      if (index === fullText.length) clearInterval(interval);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="home" className="relative flex flex-col justify-center items-center min-h-screen overflow-hidden bg-[#020204] font-mono pb-20 md:pb-0">
      
      <Navbar />

      {/* THE MATRIX CANVAS BACKGROUND */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none opacity-[0.12]" />

      {/* BACKGROUND GLOWS */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-green-500/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[140px] pointer-events-none"></div>

      {/* FLOATING SOCIAL LINKS (SIDEBAR) */}
      <div className="hidden lg:flex flex-col gap-6 absolute left-8 bottom-12 z-20">
        <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-[#00ff41] transition-colors text-xl hover:-translate-y-1 transform duration-300">
          <i className="fab fa-github"></i>
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-[#00ff41] transition-colors text-xl hover:-translate-y-1 transform duration-300">
          <i className="fab fa-linkedin"></i>
        </a>
        <div className="w-[1px] h-24 bg-[#00ff41]/20 mx-auto"></div>
      </div>

      {/* --- MAIN CONTENT CONTAINER --- */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center max-w-6xl w-full px-8 gap-12 md:gap-6 text-center md:text-left mt-24 md:mt-0">
        
        {/* Left Side: Text Content */}
        <div className="flex-1 max-w-xl">
          <span className="inline-block text-xs md:text-sm font-semibold tracking-widest text-[#00ff41] uppercase bg-[#00ff41]/5 px-4 py-1.5 rounded-md border border-[#00ff41]/20 backdrop-blur-sm">
            $ root ./welcome_portfolio.sh
          </span>
          
          <h1 className="text-4xl md:text-6xl font-black text-white mt-6 mb-4 tracking-tight min-h-[70px]">
            {displayedText}
            <span className="animate-ping text-[#00ff41] font-normal absolute ml-1">|</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed font-sans mb-6">
            Passionate about creating <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-[#00ff41] to-emerald-400 font-medium">beautiful web experiences</span> and turning complex problems into elegant designs.
          </p>

          {/* LIVE TERMINAL COUNTER STATS */}
          <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto md:mx-0 mb-6 p-4 rounded-xl bg-slate-950/60 border border-[#00ff41]/10 backdrop-blur-md">
            <div className="text-center md:text-left">
              <p className="text-xl md:text-2xl font-bold text-[#00ff41]">
                <Counter from={0} to={10} />+
              </p>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">Projects</p>
            </div>
            <div className="text-center md:text-left border-x border-white/5 px-2">
              <p className="text-xl md:text-2xl font-bold text-[#00ff41]">
                <Counter from={0} to={5} />+
              </p>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">Tech Stack</p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-xl md:text-2xl font-bold text-[#00ff41]">
                <Counter from={0} to={100} />%
              </p>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">Commitment</p>
            </div>
          </div>

          {/* --- ULTRA-VARIETY: LIVE COMMAND TERMINAL WIDGET (ലൈവ് സിസ്റ്റം ലോഗുകൾ) --- */}
          <div className="w-full max-w-sm mx-auto md:mx-0 mb-8 p-3 bg-black/80 rounded-lg border border-emerald-500/20 shadow-inner flex items-center gap-3 text-[11px] font-mono text-emerald-400/80">
            <div className="flex gap-1.5 pl-1">
              <span className="w-2 h-2 rounded-full bg-red-500/70"></span>
              <span className="w-2 h-2 rounded-full bg-yellow-500/70"></span>
              <span className="w-2 h-2 rounded-full bg-green-500/70"></span>
            </div>
            <span className="text-slate-600">|</span>
            <motion.p 
              key={terminalLine}
              initial={{ opacity: 0, x: 5 }}
              animate={{ opacity: 1, x: 0 }}
              className="truncate"
            >
              $ {terminalLine}
            </motion.p>
          </div>

          {/* INTERACTIVE CTA BUTTONS */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 font-sans">
            <motion.a 
              href="#contact" 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-black font-semibold shadow-[0_0_20px_rgba(0,255,65,0.2)] hover:shadow-[0_0_30px_rgba(0,255,65,0.5)] transition-all duration-300"
            >
              Contact Me
            </motion.a>
            <motion.a 
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-lg bg-slate-950/80 text-white border border-[#00ff41]/20 hover:border-[#00ff41]/60 hover:bg-[#00ff41]/5 transition-all duration-300"
            >
              Download CV <i className="fas fa-download ml-2 text-[#00ff41]"></i>
            </motion.a>
          </div>
        </div>

        {/* Right Side: Image with Floating & Cyber Box Frame */}
        <div className="flex-1 flex justify-center items-center relative">
          <div className="absolute w-[380px] h-[380px] rounded-full bg-gradient-to-r from-green-500/10 via-emerald-500/5 to-transparent blur-3xl animate-pulse"></div>
          
          {/* കറങ്ങുന്ന ഔട്ടർ ബോക്സ് ഫ്രെയിം */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
            className="absolute w-[330px] h-[330px] rounded-2xl border border-[#00ff41]/20 shadow-[0_0_25px_rgba(0,255,65,0.05)]"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="absolute w-[350px] h-[350px] rounded-full border border-dashed border-emerald-500/30"
          />
          
          {/* ഫോട്ടോയുടെ കൃത്യമായ ബോക്സ് ബാക്ക്ഗ്രൗണ്ട് */}
          <div className="absolute w-[290px] h-[290px] rounded-2xl bg-slate-950/90 border border-[#00ff41]/10"></div>

          {/* Floating Image Component */}
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 1,
              y: [0, -12, 0] 
            }}
            transition={{ 
              opacity: { delay: 0.3, duration: 0.6 },
              scale: { delay: 0.3, duration: 0.6 },
              y: { repeat: Infinity, duration: 4, ease: "easeInOut" } 
            }}
            src="/image/sreethu.jpeg"
            alt="sreethu"
            className="relative z-10 w-64 h-64 md:w-72 md:h-72 object-cover rounded-xl border border-[#00ff41]/30 shadow-[0_0_30px_rgba(0,ff,65,0.1)] 
            hover:scale-105 hover:border-[#00ff41] hover:shadow-[0_0_45px_rgba(0,ff,65,0.4)] transition-all duration-500 cursor-pointer"
          />
        </div>

      </div>

      {/* ANIMATED SCROLL DOWN MOUSE */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 opacity-40 hover:opacity-100 transition-opacity">
        <div className="w-5 h-8 rounded-full border-2 border-slate-500 flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 bg-[#00ff41] rounded-full"
          />
        </div>
        <span className="text-[10px] tracking-widest text-slate-500">SCROLL</span>
      </div>

    </div>
  );
}

export default Home;