import React, { useState, useEffect } from "react";
import Navbar from "./Navabar"; // Navbar ഇവിടെ ഇമ്പോർട്ട് ചെയ്തു
import Footer from "./Footer";

function Home() {
  const fullText = "Hey! I am Sreethu";
  const [displayedText, setDisplayedText] = useState("");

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
    // id="home" ഇവിടെ നൽകിയിട്ടുണ്ട്
    <div id="home" className="relative flex flex-col md:flex-row justify-center items-center min-h-screen overflow-hidden bg-[#030712] font-sans pb-20 md:pb-0">
      
      {/* --- NAVBAR COMPONENT --- */}
      <Navbar />

      {/* --- BACKGROUND EFFECTS --- */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-cyan-500 to-emerald-500 opacity-20 blur-[130px] animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-indigo-600 to-violet-500 opacity-25 blur-[140px]"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      {/* --- MAIN CONTENT CONTAINER --- */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center max-w-6xl w-full px-8 gap-12 md:gap-6 text-center md:text-left mt-16 md:mt-0">
        
        {/* Left Side: Text Content */}
        <div className="flex-1 max-w-xl">
          <span className="text-xs md:text-sm font-semibold tracking-widest text-cyan-400 uppercase bg-cyan-400/10 px-4 py-1.5 rounded-full border border-cyan-400/20">
            Welcome to my portfolio
          </span>
          
          <h1 className="text-4xl md:text-6xl font-black text-white mt-6 mb-4 tracking-tight min-h-[70px]">
            {displayedText}
            <span className="animate-ping text-cyan-400">|</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed">
            Passionate about creating <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 font-medium">beautiful web experiences</span> and turning complex problems into elegant designs.
          </p>
        </div>

        {/* Right Side: Image */}
        <div className="flex-1 flex justify-center items-center relative">
          <div className="absolute w-[380px] h-[380px] rounded-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-500 opacity-20 blur-3xl animate-pulse"></div>
          <div className="absolute w-[340px] h-[340px] rounded-full border-4 border-transparent border-t-cyan-400 border-b-emerald-400 animate-[spin_10s_linear_infinite]"></div>
          <div className="absolute w-[360px] h-[360px] rounded-full border border-dashed border-slate-700/40 animate-[spin_15s_linear_infinite_reverse]"></div>
          <div className="absolute w-[300px] h-[300px] rounded-full bg-slate-950/50 backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"></div>

          <img
            src="/image/sreethu.jpeg"
            alt="sreethu"
            className="relative z-10 w-64 h-64 md:w-72 md:h-72 object-cover rounded-full border-4 border-white/20 shadow-2xl 
            hover:scale-105 hover:border-cyan-400/50 transition-all duration-500"
          />
        </div>

      </div>
    </div>
  );
}

export default Home;