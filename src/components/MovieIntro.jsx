import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MovieIntro({ onComplete }) {
    const [stage, setStage] = useState('static'); // static -> dot -> typing -> marhaba -> fade -> complete
    const [typedText, setTypedText] = useState('');
    const [marhabaTyped, setMarhabaTyped] = useState('');
    const hiText = "HI....";
    const marhabaText = "مرحبا"; // MARHABA in Arabic

    useEffect(() => {
        // TV Static stage
        if (stage === 'static') {
            const timer = setTimeout(() => setStage('dot'), 1000);
            return () => clearTimeout(timer);
        }

        // White dot stage
        if (stage === 'dot') {
            const timer = setTimeout(() => setStage('typing'), 1500);
            return () => clearTimeout(timer);
        }

        // Typing "HI...."
        if (stage === 'typing') {
            let index = 0;
            const typingInterval = setInterval(() => {
                if (index < hiText.length) {
                    setTypedText(hiText.slice(0, index + 1));
                    index++;
                } else {
                    clearInterval(typingInterval);
                    setTimeout(() => setStage('marhaba'), 800);
                }
            }, 200);
            return () => clearInterval(typingInterval);
        }

        // MARHABA typing stage
        if (stage === 'marhaba') {
            let index = 0;
            const typingInterval = setInterval(() => {
                if (index < marhabaText.length) {
                    setMarhabaTyped(marhabaText.slice(0, index + 1));
                    index++;
                } else {
                    clearInterval(typingInterval);
                    setTimeout(() => setStage('fade'), 1000);
                }
            }, 150);
            return () => clearInterval(typingInterval);
        }

        // Fade stage
        if (stage === 'fade') {
            const timer = setTimeout(() => {
                setStage('complete');
                onComplete && onComplete();
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [stage]);

    return (
        <AnimatePresence>
            {stage !== 'complete' && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black overflow-hidden"
                >
                    {/* TV Static Stage */}
                    {stage === 'static' && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black"
                        >
                            {/* Larger static noise pixels */}
                            <motion.div
                                animate={{
                                    backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
                                }}
                                transition={{
                                    duration: 0.15,
                                    repeat: Infinity,
                                }}
                                className="w-full h-full"
                                style={{
                                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2.5' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                                    backgroundSize: '400px 400px',
                                    opacity: 0.9,
                                }}
                            />
                            {/* Scan lines */}
                            <div className="absolute inset-0 pointer-events-none">
                                {[...Array(30)].map((_, i) => (
                                    <div
                                        key={i}
                                        className="absolute w-full h-1 bg-white/3"
                                        style={{ top: `${i * 3.33}%` }}
                                    />
                                ))}
                            </div>
                            {/* "NO SIGNAL" text */}
                            <motion.div
                                animate={{ opacity: [0.4, 0.8, 0.4] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="absolute inset-0 flex items-center justify-center"
                            >
                                <h1 className="text-5xl md:text-6xl font-bold text-white/50 tracking-wider">
                                    NO SIGNAL
                                </h1>
                            </motion.div>
                        </motion.div>
                    )}

                    {/* White Dot Converging Stage */}
                    {stage === 'dot' && (
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="absolute inset-0 flex items-center justify-center bg-black"
                        >
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{
                                    scale: [0, 1, 0.8],
                                    opacity: [0, 1, 1]
                                }}
                                transition={{ duration: 1.5 }}
                                className="w-4 h-4 bg-white rounded-full"
                                style={{
                                    boxShadow: '0 0 40px rgba(255,255,255,0.8), 0 0 80px rgba(255,255,255,0.4)',
                                }}
                            />
                        </motion.div>
                    )}

                    {/* Typing HI Stage */}
                    {stage === 'typing' && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center"
                        >
                            <motion.h1
                                className="text-6xl md:text-8xl font-bold text-white font-mono"
                                style={{
                                    textShadow: '0 0 20px rgba(255,255,255,0.5)',
                                    letterSpacing: '0.1em'
                                }}
                            >
                                {typedText}
                                <motion.span
                                    animate={{ opacity: [1, 0, 1] }}
                                    transition={{ duration: 0.5, repeat: Infinity }}
                                    className="inline-block w-1 h-16 md:h-20 bg-white ml-2 align-middle"
                                />
                            </motion.h1>
                        </motion.div>
                    )}

                    {/* MARHABA Typing Stage */}
                    {stage === 'marhaba' && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <h1
                                className="text-5xl md:text-7xl font-bold"
                                style={{
                                    color: '#DAA520',
                                    textShadow: `
                                        -2px -2px 0 #000,
                                        2px -2px 0 #000,
                                        -2px 2px 0 #000,
                                        2px 2px 0 #000,
                                        0 0 20px rgba(218, 165, 32, 0.5)
                                    `,
                                    fontWeight: 700,
                                    letterSpacing: '0.05em',
                                }}
                            >
                                {marhabaTyped}
                                {marhabaTyped.length < marhabaText.length && (
                                    <motion.span
                                        animate={{ opacity: [1, 0, 1] }}
                                        transition={{ duration: 0.4, repeat: Infinity }}
                                        className="inline-block w-1 h-12 md:h-16 bg-yellow-500 ml-2 align-middle"
                                    />
                                )}
                            </h1>
                        </motion.div>
                    )}

                    {/* Fade Stage */}
                    {stage === 'fade' && (
                        <motion.div
                            initial={{ opacity: 1 }}
                            animate={{ opacity: 0 }}
                            transition={{ duration: 1.5 }}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <h1
                                className="text-5xl md:text-7xl font-bold"
                                style={{
                                    color: '#DAA520',
                                    textShadow: `
                                        -2px -2px 0 #000,
                                        2px -2px 0 #000,
                                        -2px 2px 0 #000,
                                        2px 2px 0 #000,
                                        0 0 20px rgba(218, 165, 32, 0.5)
                                    `,
                                    fontWeight: 700,
                                }}
                            >
                                {marhabaText}
                            </h1>
                        </motion.div>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
