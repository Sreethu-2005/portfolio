import React from "react";
import { motion } from "framer-motion";
import "./App.css";
import Home from "./components/Home.jsx";
import About from "./components/About.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Skills from "./components/Skills.jsx";
import Navbar from "./components/Navabar.jsx";
import Footer from "./components/Footer.jsx"

function App(){
  return(
    <>
    <Home/>
    <About/>
    <Education/>
    <Contact/>
    <Skills/> 
    <Navbar/>
    <Footer/>
    </>
  );
}
export default App 
