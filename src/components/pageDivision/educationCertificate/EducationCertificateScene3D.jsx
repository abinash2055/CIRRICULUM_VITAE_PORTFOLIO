
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
    Float,
    Sparkles,
    Stars,
    Line,
} from "@react-three/drei";
import * as THREE from "three";

/* =========================================
   1. CENTRAL ACHIEVEMENT TROPHY
========================================= */

function AchievementTrophy({ isDark }) {
    const trophyRef = useRef();
    const glowRef = useRef();

    useFrame((state) => {
        const t = state.clock.elapsedTime;

        if (trophyRef.current) {
            trophyRef.current.rotation.y = Math.sin(t * 0.5) * 0.18;
        }

        if (glowRef.current) {
            glowRef.current.scale.setScalar(
                1 + Math.sin(t * 2) * 0.08
            );
        }
    });

    const gold = "#f5bd45";

    return (
        <Float speed={1.4} floatIntensity={0.3} rotationIntensity={0.1}>
            <group ref={trophyRef} position={[0, 0.15, 0]}>

                {/* Trophy Cup */}
                <mesh position={[0, 0.65, 0]}>
                    <cylinderGeometry args={[0.7, 0.38, 0.7, 48]} />
                    <meshStandardMaterial
                        color={gold}
                        metalness={0.85}
                        roughness={0.18}
                        emissive="#b7791f"
                        emissiveIntensity={0.35}
                    />
                </mesh>

                {/* Trophy Top Rim */}
                <mesh position={[0, 1.02, 0]}>
                    <torusGeometry args={[0.69, 0.045, 12, 64]} />
                    <meshStandardMaterial
                        color="#ffe8a3"
                        metalness={0.9}
                        roughness={0.15}
                    />
                </mesh>

                {/* Left Handle */}
                <mesh
                    position={[-0.67, 0.72, 0]}
                    rotation={[0, 0, Math.PI / 2]}
                >
                    <torusGeometry args={[0.28, 0.065, 16, 48]} />
                    <meshStandardMaterial
                        color={gold}
                        metalness={0.85}
                        roughness={0.2}
                    />
                </mesh>

                {/* Right Handle */}
                <mesh
                    position={[0.67, 0.72, 0]}
                    rotation={[0, 0, Math.PI / 2]}
                >
                    <torusGeometry args={[0.28, 0.065, 16, 48]} />
                    <meshStandardMaterial
                        color={gold}
                        metalness={0.85}
                        roughness={0.2}
                    />
                </mesh>

                {/* Trophy Stem */}
                <mesh position={[0, 0.05, 0]}>
                    <cylinderGeometry args={[0.12, 0.17, 0.55, 32]} />
                    <meshStandardMaterial
                        color="#fcd879"
                        metalness={0.9}
                        roughness={0.15}
                    />
                </mesh>

                {/* Trophy Base */}
                <mesh position={[0, -0.27, 0]}>
                    <cylinderGeometry args={[0.42, 0.5, 0.16, 48]} />
                    <meshStandardMaterial
                        color="#d99b2b"
                        metalness={0.8}
                        roughness={0.2}
                    />
                </mesh>

                {/* Bottom Pedestal */}
                <mesh position={[0, -0.42, 0]}>
                    <cylinderGeometry args={[0.55, 0.55, 0.12, 48]} />
                    <meshStandardMaterial
                        color="#8b5cf6"
                        metalness={0.7}
                        roughness={0.25}
                    />
                </mesh>

                {/* Glowing Star on Trophy */}
                <mesh position={[0, 0.65, 0.4]}>
                    <octahedronGeometry args={[0.18, 0]} />
                    <meshStandardMaterial
                        color="#fff4bd"
                        emissive="#fbbf24"
                        emissiveIntensity={2}
                        metalness={0.8}
                    />
                </mesh>

                {/* Trophy Aura */}
                <mesh ref={glowRef} position={[0, 0.35, -0.2]}>
                    <sphereGeometry args={[1.25, 32, 32]} />
                    <meshBasicMaterial
                        color="#f5bd45"
                        transparent
                        opacity={0.045}
                        side={THREE.BackSide}
                    />
                </mesh>

                <pointLight
                    position={[0, 1, 1]}
                    color="#fbbf24"
                    intensity={2.5}
                    distance={4}
                />
            </group>
        </Float>
    );
}

/* =========================================
   2. FLOATING CRYSTAL ACHIEVEMENT BADGES
========================================= */

function AchievementCrystal({
    position,
    color,
    shape = "octahedron",
    size = 0.4,
    isDark,
}) {
    const crystalRef = useRef();
    const ringRef = useRef();

    useFrame((state) => {
        const t = state.clock.elapsedTime;

        if (crystalRef.current) {
            crystalRef.current.rotation.x = t * 0.35;
            crystalRef.current.rotation.y = t * 0.55;
        }

        if (ringRef.current) {
            ringRef.current.rotation.z = t * 0.3;
        }
    });

    const Geometry =
        shape === "icosahedron"
            ? THREE.IcosahedronGeometry
            : shape === "dodecahedron"
                ? THREE.DodecahedronGeometry
                : THREE.OctahedronGeometry;

    return (
        <Float
            speed={1.5}
            floatIntensity={0.4}
            rotationIntensity={0.15}
        >
            <group position={position}>

                {/* Outer Crystal Ring */}
                <mesh
                    ref={ringRef}
                    rotation={[0.8, 0.2, 0.3]}
                >
                    <torusGeometry args={[size * 1.35, 0.018, 12, 64]} />
                    <meshBasicMaterial
                        color={color}
                        transparent
                        opacity={isDark ? 0.9 : 0.7}
                    />
                </mesh>

                {/* Main Crystal */}
                <mesh ref={crystalRef}>
                    <primitive
                        object={new Geometry(size, 1)}
                        attach="geometry"
                    />
                    <meshPhysicalMaterial
                        color={color}
                        metalness={0.65}
                        roughness={0.17}
                        clearcoat={1}
                        clearcoatRoughness={0.1}
                        emissive={color}
                        emissiveIntensity={isDark ? 0.65 : 0.3}
                        transparent
                        opacity={0.9}
                        flatShading
                    />
                </mesh>

                {/* Inner Light */}
                <pointLight
                    color={color}
                    intensity={1.1}
                    distance={2.5}
                />
            </group>
        </Float>
    );
}

/* =========================================
   3. CONSTELLATION CONNECTION NETWORK
========================================= */

function ConstellationNetwork({ isDark }) {
    const networkRef = useRef();

    const points = [
        [-3.6, 1.25, -0.2],
        [-2.2, 1.8, -0.3],
        [-0.8, 1.45, -0.4],
        [0.8, 1.55, -0.4],
        [2.3, 1.8, -0.3],
        [3.6, 1.15, -0.2],
        [-3.2, -1.3, -0.3],
        [-1.7, -1.7, -0.3],
        [0, -1.45, -0.4],
        [1.8, -1.7, -0.3],
        [3.3, -1.25, -0.2],
    ];

    const connections = [
        [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
        [0, 6], [6, 7], [7, 8], [8, 9], [9, 10],
        [5, 10], [1, 7], [2, 8], [3, 9], [4, 10],
    ];

    useFrame((state) => {
        if (networkRef.current) {
            networkRef.current.rotation.y =
                Math.sin(state.clock.elapsedTime * 0.25) * 0.035;
        }
    });

    return (
        <group ref={networkRef}>
            {connections.map(([start, end], i) => (
                <Line
                    key={i}
                    points={[points[start], points[end]]}
                    color={i % 2 === 0 ? "#8b5cf6" : "#22d3ee"}
                    lineWidth={1}
                    transparent
                    opacity={isDark ? 0.45 : 0.3}
                />
            ))}

            {points.map((point, i) => (
                <mesh key={i} position={point}>
                    <sphereGeometry args={[0.045, 16, 16]} />
                    <meshBasicMaterial
                        color={i % 2 === 0 ? "#a78bfa" : "#67e8f9"}
                    />
                </mesh>
            ))}
        </group>
    );
}

/* =========================================
   4. ORBITING CONSTELLATION RINGS
========================================= */

function OrbitingRings() {
    const firstRing = useRef();
    const secondRing = useRef();

    useFrame((state) => {
        const t = state.clock.elapsedTime;

        if (firstRing.current) {
            firstRing.current.rotation.z = t * 0.15;
            firstRing.current.rotation.x = 0.8;
        }

        if (secondRing.current) {
            secondRing.current.rotation.z = -t * 0.12;
            secondRing.current.rotation.y = 0.9;
        }
    });

    return (
        <group position={[0, 0.1, -0.8]}>
            <mesh ref={firstRing}>
                <torusGeometry args={[2.1, 0.012, 12, 120]} />
                <meshBasicMaterial
                    color="#8b5cf6"
                    transparent
                    opacity={0.5}
                />
            </mesh>

            <mesh ref={secondRing}>
                <torusGeometry args={[2.55, 0.009, 12, 120]} />
                <meshBasicMaterial
                    color="#22d3ee"
                    transparent
                    opacity={0.4}
                />
            </mesh>
        </group>
    );
}

/* =========================================
   5. ANIMATED ENERGY PARTICLES
========================================= */

function EnergyParticles() {
    const particlesRef = useRef([]);

    useFrame((state) => {
        const t = state.clock.elapsedTime;

        particlesRef.current.forEach((particle, i) => {
            if (!particle) return;

            particle.position.y =
                Math.sin(t * 1.3 + i * 0.7) * 1.7;

            particle.position.x =
                Math.cos(t * 0.7 + i) * 4.3;

            particle.position.z =
                Math.sin(t + i) * 1.1 - 0.5;

            particle.scale.setScalar(
                0.6 + Math.sin(t * 3 + i) * 0.3
            );
        });
    });

    return (
        <group>
            {Array.from({ length: 24 }).map((_, i) => (
                <mesh
                    key={i}
                    ref={(el) => (particlesRef.current[i] = el)}
                    position={[0, 0, 0]}
                >
                    <sphereGeometry args={[0.035, 12, 12]} />
                    <meshBasicMaterial
                        color={i % 2 === 0 ? "#67e8f9" : "#c4b5fd"}
                        transparent
                        opacity={0.85}
                    />
                </mesh>
            ))}
        </group>
    );
}

/* =========================================
   6. MAIN SCENE
========================================= */

function SceneContent({ isDark }) {
    return (
        <>
            {/* Lighting */}
            <ambientLight intensity={isDark ? 0.8 : 1.5} />

            <directionalLight
                position={[0, 5, 7]}
                intensity={isDark ? 2.2 : 2.8}
            />

            <pointLight
                position={[-4, 2, 3]}
                color="#8b5cf6"
                intensity={3}
                distance={8}
            />

            <pointLight
                position={[4, 2, 3]}
                color="#22d3ee"
                intensity={3}
                distance={8}
            />

            {/* Background Stars */}
            {isDark && (
                <Stars
                    radius={45}
                    depth={35}
                    count={1200}
                    factor={3}
                    saturation={0}
                    fade
                    speed={0.6}
                />
            )}

            {/* Purple Particles */}
            <Sparkles
                count={isDark ? 130 : 85}
                scale={[10, 5, 4]}
                size={isDark ? 3 : 2}
                speed={0.35}
                color="#a78bfa"
                opacity={isDark ? 0.9 : 0.7}
            />

            {/* Cyan Particles */}
            <Sparkles
                count={65}
                scale={[9, 4, 3]}
                size={2}
                speed={0.6}
                color="#22d3ee"
                opacity={isDark ? 0.8 : 0.65}
            />

            {/* Main Objects */}
            <OrbitingRings />

            <ConstellationNetwork isDark={isDark} />

            <AchievementTrophy isDark={isDark} />

            {/* Achievement Crystals */}
            <AchievementCrystal
                position={[-3.2, 0.9, 0]}
                color="#a78bfa"
                shape="octahedron"
                size={0.42}
                isDark={isDark}
            />

            <AchievementCrystal
                position={[3.2, 0.9, 0]}
                color="#22d3ee"
                shape="icosahedron"
                size={0.45}
                isDark={isDark}
            />

            <AchievementCrystal
                position={[-2.7, -1.25, 0.3]}
                color="#fbbf24"
                shape="dodecahedron"
                size={0.32}
                isDark={isDark}
            />

            <AchievementCrystal
                position={[2.7, -1.25, 0.3]}
                color="#818cf8"
                shape="octahedron"
                size={0.36}
                isDark={isDark}
            />

            {/* Moving Energy Particles */}
            <EnergyParticles />
        </>
    );
}

/* =========================================
   EXPORTED COMPONENT
========================================= */

export default function EducationCertificateScene3D({
    isDark = true,
}) {
    return (
        <div className="pointer-events-none absolute inset-0 h-full w-full">
            <Canvas
                camera={{
                    position: [0, 0, 10.5],
                    fov: 45,
                }}
                dpr={[1, 1.5]}
                gl={{
                    alpha: true,
                    antialias: true,
                    powerPreference: "high-performance",
                }}
            >
                <SceneContent isDark={isDark} />
            </Canvas>
        </div>
    );
}
