import React, { useEffect } from 'react';
import CosmicIntro from './components/CosmicIntro';
import Hero from './components/Hero';
import InfoPage from './components/InfoPage';
import Education from './components/Education';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import FluidCursor from './components/FluidCursor';
import { motion, useScroll, useSpring } from 'framer-motion';

function App() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <main className="bg-[#000205] text-white selection:bg-blue-500/30">
            <FluidCursor />

            {/* Interactive Progress Bar */}
            <motion.div id="scroll-progress" style={{ scaleX }} />

            {/* Hero Section / Cosmic Intro */}
            <section id="intro">
                <CosmicIntro />
            </section>

            {/* Main Hero & Profile */}
            <section id="home">
                <Hero />
            </section>

            {/* About / Info */}
            <section id="about">
                <InfoPage />
            </section>

            {/* Education */}
            <section id="education">
                <Education />
            </section>

            {/* Certifications */}
            <section id="certifications" className="bg-zinc-900/10">
                <Certifications />
            </section>

            {/* Projects */}
            <section id="projects">
                <Projects />
            </section>

            {/* Footer */}
            <footer className="py-20 border-t border-white/5 text-center text-zinc-500 text-sm">
                <div className="flex justify-center gap-8 mb-8">
                    <a href="https://github.com/shoaib39011" target="_blank" className="hover:text-blue-400 transition-colors">GitHub</a>
                    <a href="http://www.linkedin.com/in/shoaib-aslam-syed" target="_blank" className="hover:text-blue-400 transition-colors">LinkedIn</a>
                    <a href="mailto:syedshoaibaslam@gmail.com" className="hover:text-blue-400 transition-colors">Email</a>
                </div>
                <p>&copy; 2026 Syed Shoaib Aslam. Built with Cosmic Energy & Code.</p>
            </footer>
        </main>
    );
}

export default App;
