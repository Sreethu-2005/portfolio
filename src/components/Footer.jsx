import React from "react";

function Footer() {
  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    // 💡 ഇവിടെ പ്രൊഫഷണൽ Deep Charcoal കളർ സെറ്റ് ചെയ്തിരിക്കുന്നു
    <footer className="relative w-full bg-[#090d16] border-t border-white/[0.06] py-12 mt-auto overflow-hidden">
      
      {/* --- BACKGROUND GLOW EFFECT --- */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[120px] bg-gradient-to-r from-cyan-500/5 via-indigo-500/5 to-transparent blur-3xl pointer-events-none rounded-full"></div>

      <div className="max-w-6xl mx-auto px-8 relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* LEFT SIDE: Brand & Copyright */}
        <div className="text-center md:text-left group">
          <div className="font-black text-2xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 tracking-widest mb-2 transition-all duration-300 group-hover:tracking-[0.15em]">
            SREETHU.
          </div>
          <p className="text-xs text-slate-500 font-light tracking-wide">
            &copy; {new Date().getFullYear()} • Built with passion. All rights reserved.
          </p>
        </div>

        {/* CENTER: Quick Links */}
        <div className="flex gap-8 text-xs uppercase tracking-widest font-medium text-slate-400">
          <a href="#home" onClick={(e) => handleScroll(e, "home")} className="hover:text-cyan-400 transition-colors duration-300">Home</a>
          <a href="#about" onClick={(e) => handleScroll(e, "about")} className="hover:text-cyan-400 transition-colors duration-300">About</a>
          <a href="#education" onClick={(e) => handleScroll(e, "education")} className="hover:text-emerald-400 transition-colors duration-300">Education</a>
          <a href="#skills" onClick={(e) => handleScroll(e, "skills")} className="hover:text-indigo-400 transition-colors duration-300">Skills</a>
        </div>

        {/* RIGHT SIDE: Glowing Social Links & Scroll-to-top */}
        <div className="flex gap-6 text-slate-400 text-sm font-medium">
          <a 
            href="https://github.com/your-github-username" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-cyan-400 transition-all duration-300 hover:-translate-y-1 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
          >
            GitHub
          </a>
          <a 
            href="https://linkedin.com/in/your-linkedin-username" 
            target="_blank" 
            rel="noreferrer" 
            className="hover:text-emerald-400 transition-all duration-300 hover:-translate-y-1 hover:drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]"
          >
            LinkedIn
          </a>
          <a 
            href="mailto:sreethuajeesh@gmail.com" 
            className="hover:text-violet-400 transition-all duration-300 hover:-translate-y-1 hover:drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]"
          >
            Email
          </a>

          {/* SCROLL TO TOP ARROW BUTTON */}
          <button 
            onClick={(e) => handleScroll(e, "home")}
            className="ml-4 p-2 rounded-full border border-white/5 bg-white/[0.02] hover:bg-white/10 text-slate-400 hover:text-white hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-1"
            title="Scroll to Top"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
            </svg>
          </button>
        </div>

      </div>
    </footer>
  );
}

export default Footer;