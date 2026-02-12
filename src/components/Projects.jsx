import React, { useState, useRef } from 'react';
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

function ProjectCard({ project, index }) {
    const cardRef = useRef(null);
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotX = (y - centerY) / 15;
        const rotY = (centerX - x) / 15;

        setRotateX(rotX);
        setRotateY(rotY);
    };

    const handleMouseLeave = () => {
        setRotateX(0);
        setRotateY(0);
    };

    return (
        <motion.div
            ref={cardRef}
            initial={{
                opacity: 0,
                y: 100,
                rotateY: index % 2 === 0 ? -25 : 25,
                rotateX: 15
            }}
            whileInView={{
                opacity: 1,
                y: 0,
                rotateY: 0,
                rotateX: 0
            }}
            exit={{
                opacity: 0,
                y: -100,
                rotateY: index % 2 === 0 ? 25 : -25,
                rotateX: -15
            }}
            transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: [0.25, 0.46, 0.45, 0.94]
            }}
            viewport={{ once: false, margin: "-50px", amount: 0.3 }}
            animate={{
                rotateY: rotateY,
                rotateX: rotateX,
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="glass-card p-1 rounded-3xl group cursor-pointer"
            style={{
                perspective: "1000px",
                transformStyle: "preserve-3d",
                transition: "transform 0.1s ease-out"
            }}
        >
            <motion.div
                className="bg-zinc-900/50 rounded-[22px] p-8 h-full flex flex-col justify-between overflow-hidden relative"
                style={{ transformStyle: "preserve-3d" }}
            >
                <motion.div
                    className="absolute -right-4 -top-4 w-24 h-24 bg-blue-600/10 blur-2xl rounded-full group-hover:bg-blue-600/20 transition-all"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.1, 0.3, 0.1]
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.5
                    }}
                />

                <div>
                    <motion.div
                        className="flex items-center justify-between mb-6"
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.15 + 0.3 }}
                    >
                        <motion.div
                            className="p-3 bg-zinc-800/50 rounded-2xl"
                            whileHover={{
                                rotate: 360,
                                scale: 1.1
                            }}
                            transition={{ duration: 0.6 }}
                        >
                            {project.icon}
                        </motion.div>
                        <span className="text-xs font-bold tracking-widest uppercase text-zinc-500 bg-zinc-800/30 px-3 py-1 rounded-full">
                            {project.category}
                        </span>
                    </motion.div>

                    <motion.h3
                        className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors"
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: index * 0.15 + 0.4 }}
                    >
                        {project.title}
                    </motion.h3>
                    <motion.p
                        className="text-zinc-400 leading-relaxed mb-6"
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: index * 0.15 + 0.5 }}
                    >
                        {project.description}
                    </motion.p>
                </div>

                <div>
                    <motion.div
                        className="flex flex-wrap gap-2 mb-8"
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: index * 0.15 + 0.6 }}
                    >
                        {project.tech.map((t, i) => (
                            <motion.span
                                key={t}
                                className="text-[10px] font-bold uppercase tracking-wider text-blue-300/60 border border-blue-500/20 px-2 py-1 rounded-md"
                                initial={{ scale: 0, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                transition={{ delay: index * 0.15 + 0.7 + (i * 0.05) }}
                                whileHover={{ scale: 1.1, backgroundColor: "rgba(59, 130, 246, 0.1)" }}
                            >
                                {t}
                            </motion.span>
                        ))}
                    </motion.div>

                    <motion.div
                        className="flex gap-4"
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: index * 0.15 + 0.8 }}
                    >
                        <motion.a
                            href={project.link}
                            target={project.isExternal ? "_blank" : undefined}
                            rel={project.isExternal ? "noopener noreferrer" : undefined}
                            className="flex-1 py-3 rounded-xl glass-panel hover:bg-white/10 text-white font-medium flex items-center justify-center gap-2 transition-all border border-white/10 cursor-pointer"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <ExternalLink size={18} /> {project.isQRCode ? "Download App" : "View Project"}
                        </motion.a>
                        <motion.button
                            className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all border border-white/5"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <Github size={20} />
                        </motion.button>
                    </motion.div>
                </div>
            </motion.div>
        </motion.div>
    );
}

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
        <section className="py-24 px-4 bg-[#00040a] relative overflow-hidden">
            {/* Animated background orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute top-20 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2
                    }}
                    className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
                />
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50, rotateX: -15 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: false, margin: "-100px" }}
                    className="text-center mb-20"
                    style={{ perspective: "1000px" }}
                >
                    <motion.h2
                        className="text-4xl md:text-5xl font-bold text-white mb-4"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Featured Work
                    </motion.h2>
                    <motion.div
                        className="w-20 h-1 bg-blue-600 mx-auto rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: 80 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={project.title} project={project} index={index} />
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
                            initial={{ scale: 0.5, y: 100, rotateX: -45 }}
                            animate={{ scale: 1, y: 0, rotateX: 0 }}
                            exit={{ scale: 0.5, y: 100, rotateX: 45 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative max-w-2xl w-full bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl metal-glass border border-white/10"
                            onClick={e => e.stopPropagation()}
                            style={{ perspective: "1000px" }}
                        >
                            <motion.button
                                className="absolute top-6 right-6 p-2 bg-black/50 text-white rounded-full hover:bg-white/10 transition-all z-10"
                                onClick={() => setShowQRModal(false)}
                                whileHover={{ scale: 1.1, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <X size={24} />
                            </motion.button>

                            <div className="aspect-square overflow-hidden bg-white p-8">
                                <motion.img
                                    src={qrImage}
                                    alt="GOT u QR Code"
                                    className="w-full h-full object-contain"
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                />
                            </div>

                            <motion.div
                                className="p-8 border-t border-white/5 bg-zinc-900/80 backdrop-blur-xl"
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                            >
                                <h3 className="text-2xl font-bold text-white mb-2">Download GOT u</h3>
                                <p className="text-zinc-400">Scan the QR code to download the mobile app</p>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
