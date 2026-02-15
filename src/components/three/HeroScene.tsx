'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

function FloatingShape({
    position,
    geometry,
    color,
    speed = 1,
    scale = 1
}: {
    position: [number, number, number];
    geometry: 'icosahedron' | 'torus' | 'octahedron' | 'dodecahedron';
    color: string;
    speed?: number;
    scale?: number;
}) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!meshRef.current) return;
        meshRef.current.rotation.x = state.clock.elapsedTime * 0.15 * speed;
        meshRef.current.rotation.y = state.clock.elapsedTime * 0.2 * speed;
    });

    const geo = useMemo(() => {
        switch (geometry) {
            case 'icosahedron': return <icosahedronGeometry args={[1, 0]} />;
            case 'torus': return <torusGeometry args={[1, 0.4, 16, 32]} />;
            case 'octahedron': return <octahedronGeometry args={[1, 0]} />;
            case 'dodecahedron': return <dodecahedronGeometry args={[1, 0]} />;
        }
    }, [geometry]);

    return (
        <Float speed={speed} rotationIntensity={0.5} floatIntensity={2}>
            <mesh ref={meshRef} position={position} scale={scale}>
                {geo}
                <meshStandardMaterial
                    color={color}
                    wireframe
                    transparent
                    opacity={0.3}
                    emissive={color}
                    emissiveIntensity={0.1}
                />
            </mesh>
        </Float>
    );
}

function ParticleField() {
    const pointsRef = useRef<THREE.Points>(null);
    const count = 800;

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry();
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 30;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
        }
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        return geo;
    }, []);

    useFrame((state) => {
        if (!pointsRef.current) return;
        pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
        pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
    });

    return (
        <points ref={pointsRef} geometry={geometry}>
            <pointsMaterial
                size={0.03}
                color="#8b5cf6"
                transparent
                opacity={0.6}
                sizeAttenuation
            />
        </points>
    );
}

function MouseFollowLight() {
    const lightRef = useRef<THREE.PointLight>(null);

    useFrame((state) => {
        if (!lightRef.current) return;
        lightRef.current.position.x = state.pointer.x * 5;
        lightRef.current.position.y = state.pointer.y * 5;
    });

    return <pointLight ref={lightRef} color="#8b5cf6" intensity={2} distance={15} />;
}

export default function HeroScene() {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas
                camera={{ position: [0, 0, 10], fov: 60 }}
                dpr={[1, 1.5]}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
            >
                <ambientLight intensity={0.15} />
                <MouseFollowLight />
                <pointLight position={[10, 10, 10]} color="#06b6d4" intensity={0.5} />
                <pointLight position={[-10, -10, -5]} color="#8b5cf6" intensity={0.5} />

                <FloatingShape position={[-4, 2, -3]} geometry="icosahedron" color="#8b5cf6" speed={0.8} scale={0.8} />
                <FloatingShape position={[4, -1, -2]} geometry="torus" color="#06b6d4" speed={1.2} scale={0.6} />
                <FloatingShape position={[-2, -3, -4]} geometry="octahedron" color="#ec4899" speed={0.6} scale={0.5} />
                <FloatingShape position={[3, 3, -5]} geometry="dodecahedron" color="#8b5cf6" speed={1} scale={0.4} />
                <FloatingShape position={[0, 0, -6]} geometry="icosahedron" color="#06b6d4" speed={0.5} scale={1.2} />

                <ParticleField />
                <Stars radius={50} depth={50} count={1000} factor={3} saturation={0} fade speed={1} />
            </Canvas>
        </div>
    );
}
