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
    // Developer വൈബ് കിട്ടാൻ background പ്യുവർ ബ്ലാക്കിലേക്ക് (#020204) മാറ്റി
    <div id="home" className="relative flex flex-col md:flex-row justify-center items-center min-h-screen overflow-hidden bg-[#020204] font-mono pb-20 md:pb-0">
      
      {/* --- NAVBAR COMPONENT --- */}
      <Navbar />

      {/* --- BACKGROUND EFFECTS --- */}
      {/* കമ്പ്യൂട്ടർ സ്ക്രീൻ ലുക്ക് നൽകുന്ന അൾട്രാ മോഡേൺ Neon Green, Emerald ഗ്ലോ ഇഫക്റ്റുകൾ */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-green-500/10 to-emerald-500/20 blur-[130px] animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-green-600/10 to-cyan-500/15 blur-[140px]"></div>
      
      {/* ഡെവലപ്പർ ഗ്രിഡ് ലൈനുകൾ കൂടുതൽ വ്യക്തമാക്കി */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ff4105_1px,transparent_1px),linear-gradient(to_bottom,#00ff4105_1px,transparent_1px)] bg-[size:35px_35px]"></div>

      {/* --- MAIN CONTENT CONTAINER --- */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center max-w-6xl w-full px-8 gap-12 md:gap-6 text-center md:text-left mt-16 md:mt-0">
        
        {/* Left Side: Text Content */}
        <div className="flex-1 max-w-xl">
          {/* ടെർമിനൽ കമാൻഡ് ലുക്ക് ഉള്ള ബാഡ്ജ് */}
          <span className="text-xs md:text-sm font-semibold tracking-widest text-[#00ff41] uppercase bg-[#00ff41]/5 px-4 py-1.5 rounded-md border border-[#00ff41]/20 backdrop-blur-sm">
            $ root ./welcome_portfolio.sh
          </span>
          
          {/* Hacker Green ടെക്സ്റ്റ് ഇഫക്റ്റ് */}
          <h1 className="text-4xl md:text-6xl font-black text-white mt-6 mb-4 tracking-tight min-h-[70px]">
            {displayedText}
            {/* ബ്ലിങ്ക് ചെയ്യുന്ന ഗ്രീൻ ടെർമിനൽ കേർസർ */}
            <span className="animate-pulse text-[#00ff41] font-normal">_</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed font-sans">
            Passionate about creating <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-[#00ff41] to-emerald-400 font-medium">beautiful web experiences</span> and turning complex problems into elegant designs.
          </p>
        </div>

        {/* Right Side: Image */}
        <div className="flex-1 flex justify-center items-center relative">
          {/* ഫോട്ടോയ്ക്ക് പിന്നിൽ ഡെവലപ്പർ മാട്രിക്സ് ഗ്രീൻ ഗ്ലോ */}
          <div className="absolute w-[380px] h-[380px] rounded-full bg-gradient-to-r from-green-500/20 via-emerald-500/10 to-transparent blur-3xl animate-pulse"></div>
          
          {/* കറങ്ങുന്ന സൈബർ സർക്കിളുകൾ പുതിയ കളറിൽ */}
          <div className="absolute w-[340px] h-[340px] rounded-full border-4 border-transparent border-t-[#00ff41]/40 border-b-emerald-500/40 animate-[spin_10s_linear_infinite]"></div>
          <div className="absolute w-[360px] h-[360px] rounded-full border border-dashed border-[#00ff41]/10 animate-[spin_15s_linear_infinite_reverse]"></div>
          <div className="absolute w-[300px] h-[300px] rounded-full bg-slate-950/80 backdrop-blur-xl border border-[#00ff41]/10 shadow-[0_0_50px_rgba(0,ff,65,0.05)]"></div>

          <img
            src="/image/sreethu.jpeg"
            alt="sreethu"
            
            className="relative z-10 w-64 h-64 md:w-72 md:h-72 object-cover rounded-full border-2 border-[#00ff41]/30 shadow-[0_0_30px_rgba(0,ff,65,0.1)] 
            hover:scale-105 hover:border-[#00ff41] hover:shadow-[0_0_40px_rgba(0,ff,65,0.3)] transition-all duration-500"
          />
        </div>

      </div>
    </div>
  );
}

export default Home;