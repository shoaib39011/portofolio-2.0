import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';

function inSphere(buffer, { radius }) {
    for (let i = 0; i < buffer.length; i += 3) {
        const u = Math.random();
        const v = Math.random();
        const theta = 2 * Math.PI * u;
        const phi = Math.acos(2 * v - 1);
        const r = Math.cbrt(Math.random()) * radius;
        const sinPhi = Math.sin(phi);
        const cosPhi = Math.cos(phi);

        buffer[i] = r * sinPhi * Math.cos(theta);
        buffer[i + 1] = r * sinPhi * Math.sin(theta);
        buffer[i + 2] = r * cosPhi;
    }
    return buffer;
}

function StarField(props) {
    const ref = useRef();
    const sphere = useMemo(() => {
        const buffer = new Float32Array(5000 * 3);
        return inSphere(buffer, { radius: 2.5 });
    }, []);

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 10;
        ref.current.rotation.y -= delta / 15;
    });

    return (
        <group rotation={[0, 0, 0]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#ffffff"
                    size={0.008}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.8}
                />
            </Points>
        </group>
    );
}

export default function CosmicIntro({ startAnimation = false }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: startAnimation ? 1 : 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#000205]"
        >
            {/* Stars slowly fading in */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: startAnimation ? 1 : 0 }}
                transition={{ duration: 2.5, ease: "easeOut" }}
                className="absolute inset-0 z-0"
            >
                <Canvas camera={{ position: [0, 0, 2], fov: 75 }}>
                    <StarField />
                </Canvas>
            </motion.div>

            {/* Text rising from bottom */}
            <motion.div
                initial={{ opacity: 0, y: 100 }}
                animate={{
                    opacity: startAnimation ? 1 : 0,
                    y: startAnimation ? 0 : 100
                }}
                transition={{ duration: 1.5, ease: "easeOut", delay: startAnimation ? 1.5 : 0 }}
                className="relative z-10 text-center"
            >
                <h1 className="text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 mb-4 tracking-tighter">
                    Let's dive into the world of shoaib
                </h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: startAnimation ? 0.7 : 0 }}
                    transition={{ delay: startAnimation ? 2.5 : 0, duration: 1 }}
                    className="text-lg md:text-xl text-blue-100 font-light"
                >
                    Scroll to explore the universe of code and design
                </motion.p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: startAnimation ? 1 : 0 }}
                transition={{ delay: startAnimation ? 3 : 0, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-blue-400/50"
                >
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
                    </svg>
                </motion.div>
            </motion.div>

            {/* Golden floating particles */}
            {startAnimation && [...Array(15)].map((_, i) => (
                <motion.div
                    key={`gold-${i}`}
                    initial={{
                        opacity: 0,
                        scale: 0,
                        x: `${Math.random() * 100}%`,
                        y: `${Math.random() * 100}%`
                    }}
                    animate={{
                        opacity: [0, 0.8, 0.8, 0],
                        scale: [0, 1, 1, 0],
                        y: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
                        x: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
                    }}
                    transition={{
                        duration: 3 + Math.random() * 2,
                        delay: 2 + Math.random() * 2,
                        repeat: Infinity,
                        repeatDelay: Math.random() * 3
                    }}
                    className="absolute w-1.5 h-1.5 bg-yellow-400 rounded-full pointer-events-none"
                    style={{
                        boxShadow: '0 0 8px rgba(255, 215, 0, 0.6), 0 0 15px rgba(255, 215, 0, 0.3)',
                    }}
                />
            ))}
        </motion.div>
    );
}
