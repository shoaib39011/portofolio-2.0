import React, { useState } from 'react';
import MovieIntro from './components/MovieIntro';
import CosmicIntro from './components/CosmicIntro';
import Hero from './components/Hero';
import InfoPage from './components/InfoPage';
import CodeTransition from './components/CodeTransition';
import Education from './components/Education';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import FluidCursor from './components/FluidCursor';
import SignatureAnimation from './components/SignatureAnimation';
import { motion, useScroll, useSpring } from 'framer-motion';

function App() {
    const [showIntro, setShowIntro] = useState(true);
    const [introComplete, setIntroComplete] = useState(false);
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const handleIntroComplete = () => {
        setShowIntro(false);
        setIntroComplete(true);
    };

    return (
        <>
            {showIntro && <MovieIntro onComplete={handleIntroComplete} />}

            <main className="bg-[#000205] text-white selection:bg-blue-500/30">
                <FluidCursor />

                {/* Interactive Progress Bar */}
                <motion.div id="scroll-progress" style={{ scaleX }} />

                {/* Hero Section / Cosmic Intro */}
                <section id="intro">
                    <CosmicIntro startAnimation={introComplete} />
                </section>

                {/* Main Hero & Profile */}
                <section id="home">
                    <Hero />
                </section>

                {/* About / Info */}
                <section id="about">
                    <InfoPage />
                </section>

                {/* Code Journey Transition */}
                <CodeTransition />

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
                <footer className="relative py-20 border-t border-white/5 text-center text-zinc-500 text-sm overflow-hidden">
                    {/* Signature Animation */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="flex justify-center mb-12"
                    >
                        <svg
                            width="200"
                            height="120"
                            viewBox="0 0 300 200"
                            className="relative z-10"
                        >
                            {/* Main signature path - hand-drawn style */}
                            <motion.path
                                d="M 80 100 Q 85 70, 90 90 Q 92 105, 88 115 Q 85 125, 90 130 L 95 135"
                                stroke="url(#glitterGradient)"
                                strokeWidth="2.5"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                initial={{ pathLength: 0, opacity: 0 }}
                                whileInView={{ pathLength: 1, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, ease: "easeInOut", delay: 0.3 }}
                                filter="url(#glow)"
                            />

                            {/* Second stroke */}
                            <motion.path
                                d="M 100 100 L 105 70 L 110 130"
                                stroke="url(#glitterGradient)"
                                strokeWidth="2.5"
                                fill="none"
                                strokeLinecap="round"
                                initial={{ pathLength: 0, opacity: 0 }}
                                whileInView={{ pathLength: 1, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.6, ease: "easeInOut" }}
                                filter="url(#glow)"
                            />

                            {/* Third stroke */}
                            <motion.path
                                d="M 120 100 Q 125 90, 130 100 Q 132 110, 128 115"
                                stroke="url(#glitterGradient)"
                                strokeWidth="2.5"
                                fill="none"
                                strokeLinecap="round"
                                initial={{ pathLength: 0, opacity: 0 }}
                                whileInView={{ pathLength: 1, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: 0.9, ease: "easeInOut" }}
                                filter="url(#glow)"
                            />

                            {/* Underline with arrow */}
                            <motion.path
                                d="M 70 140 L 220 140 L 210 135 M 220 140 L 210 145"
                                stroke="url(#glitterGradient)"
                                strokeWidth="2.5"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                initial={{ pathLength: 0, opacity: 0 }}
                                whileInView={{ pathLength: 1, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2, delay: 1.2, ease: "easeInOut" }}
                                filter="url(#glow)"
                            />

                            {/* Glitter gradient definition */}
                            <defs>
                                <linearGradient id="glitterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#60a5fa" stopOpacity="1" />
                                    <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.9" />
                                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="1" />
                                </linearGradient>

                                {/* Glow filter */}
                                <filter id="glow">
                                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                                    <feMerge>
                                        <feMergeNode in="coloredBlur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>
                        </svg>
                    </motion.div>

                    <div className="flex justify-center gap-8 mb-8">
                        <a href="https://github.com/shoaib39011" target="_blank" className="hover:text-blue-400 transition-colors">GitHub</a>
                        <a href="http://www.linkedin.com/in/shoaib-aslam-syed" target="_blank" className="hover:text-blue-400 transition-colors">LinkedIn</a>
                        <a href="mailto:syedshoaibaslam@gmail.com" className="hover:text-blue-400 transition-colors">Email</a>
                    </div>
                    <p>&copy; 2026 Syed Shoaib Aslam. Built with Cosmic Energy & Code.</p>
                </footer>
            </main>
        </>
    );
}

export default App;
