import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const codeLines = [
    "student.learn('CS');",
    "student.specialize('AI');",
    "student.achieve('9.14');",
];

const keyboardKeys = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

export default function CodeTransition() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const keyboardY = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100]);
    const keyboardOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

    return (
        <section ref={containerRef} className="relative py-12 overflow-hidden bg-black">
            <div className="max-w-2xl mx-auto px-4 relative z-10">
                {/* Compact Terminal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-zinc-900/90 backdrop-blur-xl rounded-xl border border-green-500/20 overflow-hidden shadow-xl"
                >
                    {/* Terminal Header */}
                    <div className="bg-zinc-800/50 px-3 py-2 flex items-center gap-2 border-b border-green-500/20">
                        <div className="flex gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                        </div>
                        <span className="text-[10px] text-zinc-400 font-mono ml-2">journey.js</span>
                    </div>

                    {/* Code Content */}
                    <div className="p-4 font-mono text-xs space-y-1.5">
                        {codeLines.map((line, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.2 }}
                                viewport={{ once: true }}
                                className="flex items-start gap-3"
                            >
                                <span className="text-zinc-600 select-none">{index + 1}</span>
                                <span className="text-green-400">
                                    {line.split('').map((char, charIndex) => (
                                        <motion.span
                                            key={charIndex}
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 1 }}
                                            transition={{ delay: index * 0.2 + (charIndex * 0.015) }}
                                            viewport={{ once: true }}
                                        >
                                            {char}
                                        </motion.span>
                                    ))}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Animated Keyboard */}
                <motion.div
                    style={{
                        y: keyboardY,
                        opacity: keyboardOpacity
                    }}
                    className="mt-6 space-y-1.5"
                >
                    {keyboardKeys.map((row, rowIndex) => (
                        <div key={rowIndex} className="flex justify-center gap-1.5" style={{ paddingLeft: `${rowIndex * 12}px` }}>
                            {row.map((key, keyIndex) => (
                                <motion.div
                                    key={key}
                                    initial={{ scale: 0, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    transition={{
                                        delay: rowIndex * 0.1 + keyIndex * 0.02,
                                        type: "spring",
                                        stiffness: 300
                                    }}
                                    viewport={{ once: true }}
                                    className="w-8 h-8 bg-zinc-800/80 border border-zinc-700 rounded flex items-center justify-center text-zinc-400 text-xs font-mono shadow-lg"
                                    style={{
                                        boxShadow: '0 2px 0 rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
                                    }}
                                >
                                    {key}
                                </motion.div>
                            ))}
                        </div>
                    ))}

                    {/* Spacebar */}
                    <div className="flex justify-center mt-1.5">
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.5, type: "spring" }}
                            viewport={{ once: true }}
                            className="w-48 h-8 bg-zinc-800/80 border border-zinc-700 rounded shadow-lg"
                            style={{
                                boxShadow: '0 2px 0 rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
                            }}
                        />
                    </div>
                </motion.div>

                {/* Flowing particles */}
                <div className="absolute inset-0 pointer-events-none">
                    {[...Array(8)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-0.5 h-0.5 bg-green-400 rounded-full"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: '50%',
                            }}
                            animate={{
                                y: [0, -60],
                                opacity: [0, 1, 0],
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                delay: i * 0.2,
                            }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
