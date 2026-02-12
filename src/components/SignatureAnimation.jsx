import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function SignatureAnimation({ onComplete }) {
    const [stage, setStage] = useState('drawing'); // drawing -> zoom -> complete

    useEffect(() => {
        // Drawing stage
        if (stage === 'drawing') {
            const timer = setTimeout(() => setStage('zoom'), 2500);
            return () => clearTimeout(timer);
        }

        // Zoom and fade stage
        if (stage === 'zoom') {
            const timer = setTimeout(() => {
                setStage('complete');
                onComplete && onComplete();
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [stage]);

    if (stage === 'complete') return null;

    return (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-black">
            {/* Signature drawing animation */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{
                    opacity: stage === 'drawing' ? 1 : 0,
                    scale: stage === 'zoom' ? 3 : 1
                }}
                transition={{
                    opacity: { duration: stage === 'zoom' ? 1 : 0.5 },
                    scale: { duration: 1.5, ease: "easeIn" }
                }}
                className="relative"
            >
                {/* Signature SVG with stroke animation */}
                <svg
                    width="300"
                    height="300"
                    viewBox="0 0 300 300"
                    className="relative z-10"
                >
                    {/* Main signature path - hand-drawn style */}
                    <motion.path
                        d="M 80 150 Q 85 120, 90 140 Q 92 155, 88 165 Q 85 175, 90 180 L 95 185"
                        stroke="url(#glitterGradient)"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        filter="url(#glow)"
                    />

                    {/* Second stroke */}
                    <motion.path
                        d="M 100 150 L 105 120 L 110 180"
                        stroke="url(#glitterGradient)"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3, ease: "easeInOut" }}
                        filter="url(#glow)"
                    />

                    {/* Third stroke */}
                    <motion.path
                        d="M 120 150 Q 125 140, 130 150 Q 132 160, 128 165"
                        stroke="url(#glitterGradient)"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.6, ease: "easeInOut" }}
                        filter="url(#glow)"
                    />

                    {/* Underline with arrow */}
                    <motion.path
                        d="M 70 190 L 220 190 L 210 185 M 220 190 L 210 195"
                        stroke="url(#glitterGradient)"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.2, delay: 1, ease: "easeInOut" }}
                        filter="url(#glow)"
                    />

                    {/* Glitter gradient definition */}
                    <defs>
                        <linearGradient id="glitterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                            <stop offset="50%" stopColor="#e0e0e0" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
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

                {/* Glitter particles */}
                {stage === 'drawing' && [...Array(20)].map((_, i) => (
                    <motion.div
                        key={`glitter-${i}`}
                        initial={{
                            opacity: 0,
                            scale: 0,
                            x: Math.random() * 300 - 150,
                            y: Math.random() * 300 - 150
                        }}
                        animate={{
                            opacity: [0, 1, 0],
                            scale: [0, 1.5, 0],
                            rotate: Math.random() * 360
                        }}
                        transition={{
                            duration: 1 + Math.random(),
                            delay: Math.random() * 2,
                            repeat: 2,
                        }}
                        className="absolute w-1 h-1 bg-white rounded-full"
                        style={{
                            boxShadow: '0 0 4px rgba(255, 255, 255, 0.8)',
                            left: '50%',
                            top: '50%',
                        }}
                    />
                ))}
            </motion.div>
        </div>
    );
}
