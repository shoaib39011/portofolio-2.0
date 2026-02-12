import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float, Text } from '@react-three/drei';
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
        return inSphere(buffer, { radius: 1.5 });
    }, []);

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 10;
        ref.current.rotation.y -= delta / 15;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
                <PointMaterial
                    transparent
                    color="#3b82f6"
                    size={0.005}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
}

export default function CosmicIntro() {
    return (
        <div className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#000205]">
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 1] }}>
                    <StarField />
                </Canvas>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="relative z-10 text-center"
            >
                <h1 className="text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 mb-4 tracking-tighter">
                    Let's dive into the world of shoaib
                </h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.7 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="text-lg md:text-xl text-blue-100 font-light"
                >
                    Scroll to explore the universe of code and design
                </motion.p>
            </motion.div>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-blue-400/50"
            >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
                </svg>
            </motion.div>
        </div>
    );
}
