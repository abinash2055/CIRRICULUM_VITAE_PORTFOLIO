
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Sparkles,
  Stars,
  Torus,
} from "@react-three/drei";

import * as THREE from "three";

function PortalRing({ radius, tube, color, speed = 0.2 }) {
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (!ringRef.current) return;

    ringRef.current.rotation.z += delta * speed;
    ringRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });

  return (
    <Torus
      ref={ringRef}
      args={[radius, tube, 16, 100]}
    >
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        metalness={0.8}
        roughness={0.2}
      />
    </Torus>
  );
}

function FloatingCube({ position, color, scale = 0.3 }) {
  const cubeRef = useRef();

  useFrame((state) => {
    if (!cubeRef.current) return;

    cubeRef.current.rotation.x =
      state.clock.elapsedTime * 0.35;

    cubeRef.current.rotation.y =
      state.clock.elapsedTime * 0.5;
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.7}
      floatIntensity={1}
    >
      <mesh ref={cubeRef} position={position} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />

        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.5}
          metalness={0.8}
          roughness={0.2}
          wireframe
        />
      </mesh>
    </Float>
  );
}

function FloatingSphere({ position, color, scale = 0.18 }) {
  return (
    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={1.5}
    >
      <mesh position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />

        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

function PortalCore() {
  const coreRef = useRef();

  useFrame((state) => {
    if (!coreRef.current) return;

    const pulse =
      1 + Math.sin(state.clock.elapsedTime * 2) * 0.08;

    coreRef.current.scale.setScalar(pulse);
  });

  return (
    <mesh ref={coreRef}>
      <icosahedronGeometry args={[0.75, 2]} />

      <meshPhysicalMaterial
        color="#8b5cf6"
        emissive="#6d28d9"
        emissiveIntensity={2.5}
        roughness={0.15}
        metalness={0.5}
        transparent
        opacity={0.8}
        transmission={0.3}
      />
    </mesh>
  );
}

function SceneContent() {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    groupRef.current.rotation.y += delta * 0.08;
  });

  return (
    <>
      <ambientLight intensity={1.5} />

      <pointLight
        position={[0, 0, 3]}
        intensity={30}
        color="#8b5cf6"
      />

      <pointLight
        position={[-4, 2, 2]}
        intensity={15}
        color="#06b6d4"
      />

      <pointLight
        position={[4, -2, 2]}
        intensity={15}
        color="#3b82f6"
      />

      <Stars
        radius={60}
        depth={35}
        count={900}
        factor={3}
        saturation={0.8}
        fade
        speed={1}
      />

      <Sparkles
        count={120}
        scale={12}
        size={2.5}
        speed={0.4}
        color="#a78bfa"
        opacity={0.8}
      />

      <group ref={groupRef}>
        {/* Main Portal */}
        <PortalRing
          radius={2.1}
          tube={0.045}
          color="#8b5cf6"
          speed={0.18}
        />

        <PortalRing
          radius={1.75}
          tube={0.025}
          color="#06b6d4"
          speed={-0.3}
        />

        <PortalRing
          radius={1.4}
          tube={0.018}
          color="#3b82f6"
          speed={0.4}
        />

        <PortalCore />

        {/* Floating Project Elements */}
        <FloatingCube
          position={[-3, 1.2, 0]}
          color="#8b5cf6"
          scale={0.35}
        />

        <FloatingCube
          position={[3, -1, -0.5]}
          color="#06b6d4"
          scale={0.3}
        />

        <FloatingCube
          position={[2.8, 1.3, 0]}
          color="#3b82f6"
          scale={0.25}
        />

        <FloatingCube
          position={[-2.7, -1.3, 0]}
          color="#06b6d4"
          scale={0.25}
        />

        {/* Floating Energy Nodes */}
        <FloatingSphere
          position={[-3.5, 0, 0]}
          color="#06b6d4"
        />

        <FloatingSphere
          position={[3.5, 0.3, 0]}
          color="#8b5cf6"
        />

        <FloatingSphere
          position={[0, 2.8, 0]}
          color="#3b82f6"
        />

        <FloatingSphere
          position={[0, -2.8, 0]}
          color="#06b6d4"
        />
      </group>
    </>
  );
}

export default function ProjectExperienceScene3D({ isDark }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
        isDark ? "opacity-100" : "opacity-70"
      }`}
    >
      <Canvas
        camera={{
          position: [0, 0, 8],
          fov: 45,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
        }}
      >
        <SceneContent />
      </Canvas>
    </div>
  );
}
