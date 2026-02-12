import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, X, ZoomIn } from 'lucide-react';

const certs = [
    {
        title: "Software Engineering Job Simulation",
        issuer: "JPMorgan Chase & Co.",
        date: "Jan 2026",
        id: "jpmorgan",
        image: "/JPMC.png.png"
    },
    {
        title: "Certified Essentials RPA Professional",
        issuer: "Automation Anywhere",
        date: "2023",
        id: "automation-anywhere",
        image: "/automation.png.png"
    },
    {
        title: "Oracle Cloud Infrastructure Architect",
        issuer: "Oracle",
        date: "2025",
        id: "oracle",
        image: "/oracle.png"
    }
];

export default function Certifications() {
    const [selectedCert, setSelectedCert] = useState(null);

    return (
        <section className="py-24 px-4 relative overflow-hidden">
            {/* Floating particles background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.2, 0.5, 0.2],
                            scale: [1, 1.5, 1],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h2 className="text-4xl font-bold mb-4">Certifications</h2>
                        <p className="text-zinc-500 max-w-md">Professional validations of my technical expertise and commitment to continuous learning.</p>
                    </motion.div>
                    <motion.div
                        className="flex gap-2"
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        {[1, 2, 3].map(i => (
                            <motion.div
                                key={i}
                                className="w-2 h-2 rounded-full bg-blue-600/50"
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.5, 1, 0.5],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    delay: i * 0.2,
                                }}
                            />
                        ))}
                    </motion.div>
                </motion.div>

                <div className="flex flex-wrap gap-6 justify-center">
                    {certs.map((cert, index) => (
                        <motion.button
                            key={cert.id}
                            initial={{
                                opacity: 0,
                                y: 80,
                                rotateX: 45,
                                scale: 0.8
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                                rotateX: 0,
                                scale: 1
                            }}
                            transition={{
                                duration: 0.7,
                                delay: index * 0.15,
                                ease: [0.25, 0.46, 0.45, 0.94]
                            }}
                            viewport={{ once: true, margin: "-50px" }}
                            whileHover={{
                                scale: 1.05,
                                y: -10,
                                rotateY: 5,
                                rotateX: -5,
                                transition: { duration: 0.3 }
                            }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedCert(cert)}
                            className="glass-panel p-6 flex items-center gap-6 text-left group transition-all"
                            style={{
                                perspective: "1000px",
                                transformStyle: "preserve-3d"
                            }}
                        >
                            <motion.div
                                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-0.5 shadow-lg group-hover:shadow-blue-500/20 relative overflow-hidden"
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.6 }}
                            >
                                {/* Shimmer effect */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                    animate={{
                                        x: ["-100%", "100%"],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        delay: index * 0.3,
                                    }}
                                />
                                <div className="w-full h-full bg-zinc-900 rounded-[14px] flex items-center justify-center relative z-10">
                                    <motion.div
                                        animate={{
                                            scale: [1, 1.1, 1],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            delay: index * 0.2,
                                        }}
                                    >
                                        <Award className="text-white" size={28} />
                                    </motion.div>
                                </div>
                            </motion.div>

                            <div>
                                <motion.h4
                                    className="font-bold text-white group-hover:text-blue-300 transition-colors uppercase tracking-tight"
                                    initial={{ x: -20, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ delay: index * 0.15 + 0.2 }}
                                >
                                    {cert.title}
                                </motion.h4>
                                <motion.div
                                    className="flex items-center gap-2 mt-1"
                                    initial={{ x: -20, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ delay: index * 0.15 + 0.3 }}
                                >
                                    <span className="text-xs text-zinc-400 font-medium">{cert.issuer}</span>
                                    <div className="w-1 h-1 rounded-full bg-zinc-700" />
                                    <span className="text-xs text-zinc-500">{cert.date}</span>
                                </motion.div>
                            </div>

                            <motion.div
                                className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity"
                                animate={{
                                    rotate: [0, 10, -10, 0],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                }}
                            >
                                <ZoomIn size={16} className="text-blue-400" />
                            </motion.div>
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedCert && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
                        onClick={() => setSelectedCert(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.5, y: 100, rotateX: -45, rotateY: -45 }}
                            animate={{ scale: 1, y: 0, rotateX: 0, rotateY: 0 }}
                            exit={{ scale: 0.5, y: 100, rotateX: 45, rotateY: 45 }}
                            transition={{
                                type: "spring",
                                damping: 25,
                                stiffness: 300
                            }}
                            className="relative max-w-4xl w-full bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl metal-glass border border-white/10"
                            onClick={e => e.stopPropagation()}
                            style={{ perspective: "1000px" }}
                        >
                            <motion.button
                                className="absolute top-6 right-6 p-2 bg-black/50 text-white rounded-full hover:bg-white/10 transition-all z-10"
                                onClick={() => setSelectedCert(null)}
                                whileHover={{ scale: 1.1, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ delay: 0.3, type: "spring" }}
                            >
                                <X size={24} />
                            </motion.button>

                            <motion.div
                                className="aspect-[16/11] overflow-hidden bg-white"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <motion.img
                                    src={selectedCert.image}
                                    alt={selectedCert.title}
                                    className="w-full h-full object-contain"
                                    initial={{ scale: 1.2, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.3, duration: 0.5 }}
                                />
                            </motion.div>

                            <motion.div
                                className="p-8 border-t border-white/5 bg-zinc-900/80 backdrop-blur-xl"
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.4 }}
                            >
                                <h3 className="text-2xl font-bold text-white mb-2">{selectedCert.title}</h3>
                                <p className="text-zinc-400">Issued by {selectedCert.issuer} • Validated on {selectedCert.date}</p>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
