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
        <section className="py-24 px-4 relative overflow-hidden bg-black/50">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-4 mb-12"
                >
                    <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20">
                        <BookOpen className="text-blue-400" size={32} />
                    </div>
                    <h2 className="text-4xl font-bold text-white">Education</h2>
                </motion.div>

                <div className="space-y-8">
                    {education.map((edu, index) => (
                        <motion.div
                            key={edu.degree}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-panel p-1 rounded-2xl hover:bg-white/5 transition-colors"
                        >
                            <div className="bg-zinc-900/40 rounded-xl p-8 border border-white/5 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-50">
                                    <span className="text-xs font-mono px-3 py-1 rounded-full border border-white/10 bg-black/30 text-zinc-400">
                                        {edu.year}
                                    </span>
                                </div>

                                <div className="flex flex-col md:flex-row gap-6">
                                    <div className="flex-shrink-0 mt-1">
                                        <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center border border-white/10">
                                            {edu.icon}
                                        </div>
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-2">{edu.degree}</h3>
                                        <p className="text-blue-400 font-medium mb-1">{edu.institution}</p>

                                        <div className="flex items-center gap-4 text-sm text-zinc-500 mt-4">
                                            <span>{edu.location}</span>
                                            <div className="w-1 h-1 rounded-full bg-zinc-700" />
                                            <span className="text-white font-semibold">{edu.score}</span>
                                            {edu.status === "Pursuing" && (
                                                <span className="ml-auto px-2 py-0.5 rounded text-[10px] bg-blue-500/20 text-blue-300 border border-blue-500/20 uppercase tracking-widest font-bold">
                                                    Pursuing
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
