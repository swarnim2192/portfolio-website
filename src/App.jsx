import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    // reducedMotion="user" turns off framer-motion animations for visitors who ask their OS for less motion
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Navbar />

        {/* Hero section - full width for aurora effect */}
        <section id="home"><Hero /></section>

        {/* Rest of the sections - constrained width */}
        <main className="max-w-6xl mx-auto px-4">
          <section id="about" className="pt-24 scroll-mt-28"><About /></section>
          <section id="experience" className="pt-24 scroll-mt-28"><Experience /></section>
          <section id="education" className="pt-24 scroll-mt-28"><Education /></section>
          <section id="skills" className="pt-24 scroll-mt-28"><Skills /></section>
          <section id="projects" className="pt-24 scroll-mt-28"><Projects /></section>
          <section id="contact" className="pt-24 scroll-mt-28"><Contact /></section>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
