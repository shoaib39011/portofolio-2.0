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
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                    <div>
                        <h2 className="text-4xl font-bold mb-4">Certifications</h2>
                        <p className="text-zinc-500 max-w-md">Professional validations of my technical expertise and commitment to continuous learning.</p>
                    </div>
                    <div className="flex gap-2">
                        {[1, 2, 3].map(i => <div key={i} className="w-2 h-2 rounded-full bg-blue-600/50" />)}
                    </div>
                </div>

                <div className="flex flex-wrap gap-6 justify-center">
                    {certs.map((cert) => (
                        <motion.button
                            key={cert.id}
                            whileHover={{ scale: 1.05, y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedCert(cert)}
                            className="glass-panel p-6 flex items-center gap-6 text-left group transition-all"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-0.5 shadow-lg group-hover:shadow-blue-500/20">
                                <div className="w-full h-full bg-zinc-900 rounded-[14px] flex items-center justify-center">
                                    <Award className="text-white group-hover:scale-110 transition-transform" size={28} />
                                </div>
                            </div>

                            <div>
                                <h4 className="font-bold text-white group-hover:text-blue-300 transition-colors uppercase tracking-tight">
                                    {cert.title}
                                </h4>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-xs text-zinc-400 font-medium">{cert.issuer}</span>
                                    <div className="w-1 h-1 rounded-full bg-zinc-700" />
                                    <span className="text-xs text-zinc-500">{cert.date}</span>
                                </div>
                            </div>

                            <div className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <ZoomIn size={16} className="text-blue-400" />
                            </div>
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
                            initial={{ scale: 0.5, y: 100 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.5, y: 100 }}
                            className="relative max-w-4xl w-full bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl metal-glass border border-white/10"
                            onClick={e => e.stopPropagation()}
                        >
                            <button
                                className="absolute top-6 right-6 p-2 bg-black/50 text-white rounded-full hover:bg-white/10 transition-all z-10"
                                onClick={() => setSelectedCert(null)}
                            >
                                <X size={24} />
                            </button>

                            <div className="aspect-[16/11] overflow-hidden bg-white">
                                <img
                                    src={selectedCert.image}
                                    alt={selectedCert.title}
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            <div className="p-8 border-t border-white/5 bg-zinc-900/80 backdrop-blur-xl">
                                <h3 className="text-2xl font-bold text-white mb-2">{selectedCert.title}</h3>
                                <p className="text-zinc-400">Issued by {selectedCert.issuer} • Validated on {selectedCert.date}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
