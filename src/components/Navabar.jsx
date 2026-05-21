import React from "react";

function Navbar() {
  // --- VARIETY SCROLL ANIMATION FUNCTION ---
  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth", // സിനിമാറ്റിക് സ്മൂത്ത് ആനിമേഷൻ
        block: "start",     // സെക്ഷന്റെ തുടക്കത്തിലേക്ക് കൃത്യമായി നിർത്തുന്നു
      });
    }
  };

  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md md:top-6 md:bottom-auto md:max-w-2xl transition-all duration-300">
      <div className="flex justify-space-between items-center bg-white/[0.02] backdrop-blur-xl border border-white/5 px-3 py-2.5 md:px-8 md:py-4 rounded-2xl md:rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.7)]">
        
        {/* Logo / Name */}
        <div className="hidden md:block font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 text-lg tracking-wider mr-auto">
          SREETHU.
        </div>

        {/* Navigation Links */}
        <div className="flex justify-around items-center w-full md:w-auto md:gap-8 text-sm font-medium">
          <a 
            href="#home" 
            onClick={(e) => handleScroll(e, "home")}
            className="text-gray-400 hover:text-cyan-400 px-3 py-1.5 rounded-full transition-all duration-300 relative group"
          >
            Home
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-4"></span>
          </a>
          <a 
            href="#about" 
            onClick={(e) => handleScroll(e, "about")}
            className="text-gray-400 hover:text-cyan-400 px-3 py-1.5 rounded-full transition-all duration-300 relative group"
          >
            About
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-4"></span>
          </a>
          <a 
            href="#education" 
            onClick={(e) => handleScroll(e, "education")}
            className="text-gray-400 hover:text-emerald-400 px-3 py-1.5 rounded-full transition-all duration-300 relative group"
          >
            Education
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-emerald-400 transition-all duration-300 group-hover:w-4"></span>
          </a>
          <a 
            href="#skills" 
            onClick={(e) => handleScroll(e, "skills")}
            className="text-gray-400 hover:text-indigo-400 px-3 py-1.5 rounded-full transition-all duration-300 relative group"
          >
            Skills
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-indigo-400 transition-all duration-300 group-hover:w-4"></span>
          </a>
          <a 
            href="#contact" 
            onClick={(e) => handleScroll(e, "contact")}
            className="text-gray-400 hover:text-violet-400 px-3 py-1.5 rounded-full transition-all duration-300 relative group"
          >
            Contact
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-violet-400 transition-all duration-300 group-hover:w-4"></span>
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;