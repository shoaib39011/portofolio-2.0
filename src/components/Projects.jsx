import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Database, Zap, Layout, Smartphone, X } from 'lucide-react';

const projects = [
    {
        title: "Student Grievance System",
        description: "A specialized university portal for students to lodge grievances securely, tracking resolution status in real-time with automated notifications.",
        tech: ["MERN Stack", "Auth0", "Node.js"],
        category: "Full Stack",
        link: "https://student-grievance-system-xi.vercel.app/",
        icon: <Database className="text-cyan-400" />,
        isExternal: true
    },
    {
        title: "Feedback Management",
        description: "Comprehensive feedback collection platform featuring real-time analytics and user sentiment tracking.",
        tech: ["React", "Express", "Tailwind"],
        category: "SaaS",
        link: "https://feedback-management-system-one.vercel.app/",
        icon: <Zap className="text-yellow-400" />,
        isExternal: true
    },
    {
        title: "Portfolio v1",
        description: "Personal portfolio showcasing UI/UX experiments and highlighting core engineering concepts.",
        tech: ["Next.js", "Framer Motion", "GSAP"],
        category: "Portfolio",
        link: "https://shoaib39011.github.io/portfolio/",
        icon: <Layout className="text-emerald-400" />,
        isExternal: true
    },
    {
        title: "GOT u",
        description: "Mobile task tracking application integrated with a dynamic calendar system for optimized productivity.",
        tech: ["React Native", "Firebase", "Calendar API"],
        category: "Mobile App",
        link: "/GOT u.png",
        icon: <Smartphone className="text-purple-400" />,
        isExternal: false,
        isQRCode: true
    }
];

export default function Projects() {
    const [showQRModal, setShowQRModal] = useState(false);
    const [qrImage, setQrImage] = useState(null);

    const handleProjectClick = (e, project) => {
        if (project.isQRCode) {
            e.preventDefault();
            setQrImage(project.link);
            setShowQRModal(true);
        }
    };

    return (
        <section className="py-24 px-4 bg-[#00040a]" data-debug="SHOAIB_UNIQUE_STRING_12345">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Work</h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card p-1 rounded-3xl group"
                        >
                            <div className="bg-zinc-900/50 rounded-[22px] p-8 h-full flex flex-col justify-between overflow-hidden relative">
                                <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-600/10 blur-2xl rounded-full group-hover:bg-blue-600/20 transition-all" />

                                <div>
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="p-3 bg-zinc-800/50 rounded-2xl">
                                            {project.icon}
                                        </div>
                                        <span className="text-xs font-bold tracking-widest uppercase text-zinc-500 bg-zinc-800/30 px-3 py-1 rounded-full">
                                            {project.category}
                                        </span>
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-zinc-400 leading-relaxed mb-6">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.tech.map(t => (
                                        <span key={t} className="text-[10px] font-bold uppercase tracking-wider text-blue-300/60 border border-blue-500/20 px-2 py-1 rounded-md">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-4">
                                    <a
                                        href={project.link}
                                        target={project.isExternal ? "_blank" : undefined}
                                        rel={project.isExternal ? "noopener noreferrer" : undefined}
                                        onClick={(e) => handleProjectClick(e, project)}
                                        className="flex-1 py-3 rounded-xl glass-panel hover:bg-white/10 text-white font-medium flex items-center justify-center gap-2 transition-all border border-white/10 cursor-pointer"
                                    >
                                        <ExternalLink size={18} /> {project.isQRCode ? "Download App" : "View Project"}
                                    </a>
                                    <button className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all border border-white/5">
                                        <Github size={20} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* QR Code Modal */}
            <AnimatePresence>
                {showQRModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
                        onClick={() => setShowQRModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.5, y: 100 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.5, y: 100 }}
                            className="relative max-w-2xl w-full bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl metal-glass border border-white/10"
                            onClick={e => e.stopPropagation()}
                        >
                            <button
                                className="absolute top-6 right-6 p-2 bg-black/50 text-white rounded-full hover:bg-white/10 transition-all z-10"
                                onClick={() => setShowQRModal(false)}
                            >
                                <X size={24} />
                            </button>

                            <div className="aspect-square overflow-hidden bg-white p-8">
                                <img
                                    src={qrImage}
                                    alt="GOT u QR Code"
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            <div className="p-8 border-t border-white/5 bg-zinc-900/80 backdrop-blur-xl">
                                <h3 className="text-2xl font-bold text-white mb-2">Download GOT u</h3>
                                <p className="text-zinc-400">Scan the QR code to download the mobile app</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
