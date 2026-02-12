import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin } from 'lucide-react';
import Core3D from './Core3D';

export default function InfoPage() {
    return (
        <section className="min-h-screen relative py-32 px-4 overflow-hidden">
            {/* Fluid Background Effect */}
            <div className="absolute inset-0 z-0 opacity-40">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/30 rounded-full mix-blend-screen filter blur-[120px] animate-pulse" />
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-pulse [animation-delay:2s]" />
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* 3D Visual Column */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        className="hidden lg:block h-[500px] relative"
                    >
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Core3D />
                        </div>
                    </motion.div>

                    {/* About Me Card */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            rotateY: -90,
                            rotateX: 30,
                            scale: 0.8,
                            z: -200
                        }}
                        whileInView={{
                            opacity: 1,
                            rotateY: 0,
                            rotateX: 0,
                            scale: 1,
                            z: 0
                        }}
                        transition={{
                            duration: 1.2,
                            ease: [0.25, 0.46, 0.45, 0.94],
                            delay: 0.2
                        }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="glass-panel p-8 md:p-12 space-y-8"
                        style={{
                            perspective: "1000px",
                            transformStyle: "preserve-3d"
                        }}
                    >
                        <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500">
                            The Journey
                        </h3>
                        <p className="text-zinc-300 leading-relaxed text-lg">
                            Passionate Computer Science student specializing in AI for Computational Intelligence. My work bridges the gap between complex neural architectures (GANs) and seamless user experiences as a <span className="text-white font-bold">MERN Stack Developer</span>.
                        </p>

                        <div className="space-y-6">
                            <h4 className="text-xl font-semibold text-blue-400">Core Expertise</h4>
                            <ul className="grid grid-cols-2 gap-4">
                                {[
                                    "Generative Adversarial Networks",
                                    "MERN Stack Development",
                                    "AI/ML Research",
                                    "Cloud Architecture",
                                    "Full Stack Engineering",
                                    "Dataset Preprocessing"
                                ].map((item) => (
                                    <li key={item} className="flex items-center gap-2 text-zinc-400 text-sm">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        className="glass-panel p-8 flex flex-col justify-center items-center text-center space-y-4"
                    >
                        <div className="text-5xl font-bold text-white mb-2">9.14</div>
                        <div className="text-blue-400 tracking-widest uppercase text-sm font-bold">Current CGPA</div>
                        <div className="text-zinc-400 italic text-xs">Excellence in Academics</div>
                    </motion.div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="glass-panel p-8 flex flex-col justify-center items-center text-center space-y-4"
                    >
                        <div className="text-5xl font-bold text-white mb-2">CSE</div>
                        <div className="text-purple-400 tracking-widest uppercase text-sm font-bold">Specialization</div>
                        <div className="text-zinc-400 italic text-xs">AI for Computational Intelligence</div>
                    </motion.div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="glass-panel p-8 flex flex-col gap-6 col-span-1"
                    >
                        <h4 className="text-lg font-semibold text-white">Contact</h4>
                        <div className="flex flex-col gap-3">
                            <a href="mailto:syedshoaibaslam@gmail.com" className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors group text-sm">
                                <Mail size={16} />
                                <span>Email Me</span>
                            </a>
                            <a href="https://github.com/shoaib39011" target="_blank" className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors group text-sm">
                                <Linkedin size={16} />
                                <span>LinkedIn</span>
                            </a>
                            <a href="https://github.com/shoaib39011" target="_blank" className="flex items-center gap-3 text-zinc-400 hover:text-white transition-colors group text-sm">
                                <Github size={16} />
                                <span>GitHub</span>
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
