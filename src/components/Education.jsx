import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const education = [
    {
        degree: "B.Tech in Computer Science & Engineering",
        institution: "Koneru Lakshmaiah University",
        location: "Vijayawada",
        year: "2024 - 2027",
        score: "9.14 CGPA",
        status: "Pursuing",
        icon: <GraduationCap className="text-blue-400" size={24} />
    },
    {
        degree: "Diploma in Computer Engineering",
        institution: "Geethanjali Institute of Science and Engineering",
        location: "Nellore",
        year: "2021 - 2024",
        score: "82.62%",
        status: "Completed",
        icon: <BookOpen className="text-purple-400" size={24} />
    },
    {
        degree: "SSC (10th Grade)",
        institution: "Sri Chaitanya School",
        location: "Nellore, AP",
        year: "2021",
        score: "10 CGPA",
        status: "Completed",
        icon: <Award className="text-emerald-400" size={24} />
    }
];

export default function Education() {
    return (
        <section className="py-24 px-4 relative overflow-hidden bg-zinc-950">
            {/* Animated background gradient */}
            <motion.div
                animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className="absolute inset-0 opacity-10"
                style={{
                    background: "linear-gradient(45deg, #1e40af, #7c3aed, #1e40af)",
                    backgroundSize: "400% 400%"
                }}
            />

            <div className="max-w-4xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50, rotateX: -20 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 mb-12"
                    style={{ perspective: "1000px" }}
                >
                    <motion.div
                        className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                    >
                        <BookOpen className="text-blue-400" size={32} />
                    </motion.div>
                    <motion.h2
                        className="text-4xl font-bold text-white"
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        Education
                    </motion.h2>
                </motion.div>

                <div className="space-y-8">
                    {education.map((edu, index) => (
                        <motion.div
                            key={edu.degree}
                            initial={{
                                opacity: 0,
                                x: index % 2 === 0 ? -100 : 100,
                                rotateY: index % 2 === 0 ? -30 : 30,
                                scale: 0.8
                            }}
                            whileInView={{
                                opacity: 1,
                                x: 0,
                                rotateY: 0,
                                scale: 1
                            }}
                            transition={{
                                duration: 0.8,
                                delay: index * 0.2,
                                ease: [0.25, 0.46, 0.45, 0.94]
                            }}
                            viewport={{ once: true, margin: "-50px" }}
                            whileHover={{
                                scale: 1.02,
                                rotateY: index % 2 === 0 ? 3 : -3,
                                z: 30,
                                transition: { duration: 0.3 }
                            }}
                            className="glass-panel p-1 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer"
                            style={{
                                perspective: "1000px",
                                transformStyle: "preserve-3d"
                            }}
                        >
                            <motion.div
                                className="bg-zinc-900/40 rounded-xl p-8 border border-white/5 relative overflow-hidden"
                                style={{ transformStyle: "preserve-3d" }}
                            >
                                {/* Animated glow effect */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0"
                                    animate={{
                                        x: ["-100%", "100%"],
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        delay: index * 0.5,
                                        ease: "linear"
                                    }}
                                />

                                <motion.div
                                    className="absolute top-0 right-0 p-4 opacity-50"
                                    initial={{ scale: 0, rotate: -180 }}
                                    whileInView={{ scale: 1, rotate: 0 }}
                                    transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
                                >
                                    <span className="text-xs font-mono px-3 py-1 rounded-full border border-white/10 bg-black/30 text-zinc-400">
                                        {edu.year}
                                    </span>
                                </motion.div>

                                <div className="flex flex-col md:flex-row gap-6 relative z-10">
                                    <motion.div
                                        className="flex-shrink-0 mt-1"
                                        initial={{ scale: 0, rotate: -180 }}
                                        whileInView={{ scale: 1, rotate: 0 }}
                                        transition={{
                                            delay: index * 0.2 + 0.2,
                                            type: "spring",
                                            stiffness: 200
                                        }}
                                        whileHover={{
                                            rotate: 360,
                                            scale: 1.2
                                        }}
                                    >
                                        <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center border border-white/10">
                                            {edu.icon}
                                        </div>
                                    </motion.div>

                                    <div className="flex-1">
                                        <motion.h3
                                            className="text-xl font-bold text-white mb-2"
                                            initial={{ y: 20, opacity: 0 }}
                                            whileInView={{ y: 0, opacity: 1 }}
                                            transition={{ delay: index * 0.2 + 0.4 }}
                                        >
                                            {edu.degree}
                                        </motion.h3>
                                        <motion.p
                                            className="text-blue-400 font-medium mb-1"
                                            initial={{ y: 20, opacity: 0 }}
                                            whileInView={{ y: 0, opacity: 1 }}
                                            transition={{ delay: index * 0.2 + 0.5 }}
                                        >
                                            {edu.institution}
                                        </motion.p>

                                        <motion.div
                                            className="flex items-center gap-4 text-sm text-zinc-500 mt-4 flex-wrap"
                                            initial={{ y: 20, opacity: 0 }}
                                            whileInView={{ y: 0, opacity: 1 }}
                                            transition={{ delay: index * 0.2 + 0.6 }}
                                        >
                                            <span>{edu.location}</span>
                                            <div className="w-1 h-1 rounded-full bg-zinc-700" />
                                            <motion.span
                                                className="text-white font-semibold"
                                                whileHover={{ scale: 1.1, color: "#3b82f6" }}
                                            >
                                                {edu.score}
                                            </motion.span>
                                            {edu.status === "Pursuing" && (
                                                <motion.span
                                                    className="ml-auto px-2 py-0.5 rounded text-[10px] bg-blue-500/20 text-blue-300 border border-blue-500/20 uppercase tracking-widest font-bold"
                                                    initial={{ scale: 0, opacity: 0 }}
                                                    whileInView={{ scale: 1, opacity: 1 }}
                                                    transition={{
                                                        delay: index * 0.2 + 0.7,
                                                        type: "spring"
                                                    }}
                                                    animate={{
                                                        boxShadow: [
                                                            "0 0 0 0 rgba(59, 130, 246, 0.4)",
                                                            "0 0 0 10px rgba(59, 130, 246, 0)",
                                                        ],
                                                    }}
                                                >
                                                    Pursuing
                                                </motion.span>
                                            )}
                                        </motion.div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
