import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const scale = useTransform(scrollYProgress, [0, 0.3], [0.85, 1.1]);
    const rotateX = useTransform(scrollYProgress, [0, 0.3], [30, 0]);
    const opacity = useTransform(scrollYProgress, [0, 0.15, 0.3], [0, 0.7, 1]);

    return (
        <section ref={containerRef} className="h-[120vh] relative flex flex-col items-center justify-start pt-20">
            <div className="sticky top-[15vh] flex flex-col items-center gap-12 w-full max-w-4xl px-4">

                <div className="perspective-1000">
                    <motion.div
                        style={{ scale, rotateX, opacity }}
                        className="w-48 h-48 md:w-64 md:h-64 rounded-2xl metal-glass overflow-hidden border-2 border-white/20 p-2"
                    >
                        <div className="w-full h-full rounded-xl overflow-hidden bg-zinc-900 border border-white/10">
                            <img
                                src="/profile.png.jpg"
                                alt="Syed Shoaib Aslam"
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.target.src = "https://ui-avatars.com/api/?name=Syed+Shoaib&background=0D8ABC&color=fff&size=512";
                                }}
                            />
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="text-center space-y-6"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-4">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Available for new projects
                    </div>

                    <h2 className="text-6xl md:text-8xl font-extrabold text-white tracking-tighter">
                        Syed Shoaib Aslam
                    </h2>

                    <p className="text-xl md:text-2xl text-zinc-400 font-light max-w-3xl mx-auto leading-relaxed">
                        <span className="text-white font-medium">MERN Stack Developer</span> & <span className="text-blue-400 font-medium">Vibe Coder</span>.
                        CSE Specialist in AI for Computational Intelligence with a focus on GANs.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 pt-4">
                        {["CGPA 9.14", "GANs Research", "UI/UX Design", "Cloud Infrastructure"].map((skill, i) => (
                            <span key={skill} className="px-5 py-2.5 rounded-full glass-panel text-sm font-semibold border border-white/10 text-blue-200">
                                {skill}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>

            <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
        </section>
    );
}
