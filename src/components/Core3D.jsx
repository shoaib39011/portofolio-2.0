import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float } from '@react-three/drei';

function AnimatedSphere() {
    const meshRef = useRef();

    useFrame((state) => {
        meshRef.current.rotation.y += 0.01;
    });

    return (
        <Sphere ref={meshRef} args={[1, 100, 200]} scale={2}>
            <MeshDistortMaterial
                color="#3b82f6"
                attach="material"
                distort={0.4}
                speed={1.5}
                roughness={0}
            />
        </Sphere>
    );
}

export default function Core3D() {
    return (
        <div className="w-full h-[400px]">
            <Canvas>
                <ambientLight intensity={1} />
                <directionalLight position={[2, 1, 1]} />
                <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                    <AnimatedSphere />
                </Float>
            </Canvas>
        </div>
    );
}
