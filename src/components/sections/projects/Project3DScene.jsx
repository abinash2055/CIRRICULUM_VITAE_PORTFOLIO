
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Sparkles,
  Stars,
  Torus,
  Icosahedron,
  Octahedron,
} from "@react-three/drei";
import * as THREE from "three";

function ProjectCore({ isDark }) {
  const coreRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.25;
      coreRef.current.rotation.x += delta * 0.12;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.18;
    }
  });

  return (
    <group>
      {/* Central glowing core */}
      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.05, 2]} />
          <meshStandardMaterial
            color={isDark ? "#8B5CF6" : "#7C3AED"}
            emissive="#6D28D9"
            emissiveIntensity={isDark ? 1.8 : 0.7}
            metalness={0.65}
            roughness={0.2}
            wireframe
          />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[0.72, 2]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#0891B2"
            emissiveIntensity={1.5}
            metalness={0.5}
            roughness={0.25}
          />
        </mesh>
      </Float>

      {/* Outer orbital rings */}
      <group ref={ringRef}>
        <Torus args={[1.8, 0.012, 12, 120]} rotation={[1.1, 0.4, 0]}>
          <meshBasicMaterial
            color={isDark ? "#A78BFA" : "#7C3AED"}
            transparent
            opacity={0.8}
          />
        </Torus>

        <Torus args={[2.15, 0.009, 12, 120]} rotation={[0.4, 1.1, 0]}>
          <meshBasicMaterial
            color="#22D3EE"
            transparent
            opacity={0.7}
          />
        </Torus>

        <Torus args={[2.5, 0.006, 12, 120]} rotation={[1.4, 0.2, 0]}>
          <meshBasicMaterial
            color={isDark ? "#818CF8" : "#6366F1"}
            transparent
            opacity={0.5}
          />
        </Torus>
      </group>

      {/* Small orbiting nodes */}
      <OrbitingNode
        radius={1.8}
        speed={0.55}
        color="#22D3EE"
        size={0.12}
        offset={0}
      />
      <OrbitingNode
        radius={2.15}
        speed={-0.4}
        color="#A78BFA"
        size={0.1}
        offset={2}
      />
      <OrbitingNode
        radius={2.5}
        speed={0.3}
        color="#60A5FA"
        size={0.09}
        offset={4}
      />
    </group>
  );
}

function OrbitingNode({ radius, speed, color, size, offset }) {
  const nodeRef = useRef(null);

  useFrame((state) => {
    if (!nodeRef.current) return;

    const time = state.clock.elapsedTime * speed + offset;

    nodeRef.current.position.set(
      Math.cos(time) * radius,
      Math.sin(time * 0.7) * 0.45,
      Math.sin(time) * radius
    );
  });

  return (
    <mesh ref={nodeRef}>
      <sphereGeometry args={[size, 24, 24]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        metalness={0.4}
        roughness={0.2}
      />
    </mesh>
  );
}

function FloatingGeometry({ position, type, color, size, speed }) {
  return (
    <Float
      speed={speed}
      rotationIntensity={0.8}
      floatIntensity={1.1}
    >
      <group position={position}>
        {type === "icosahedron" ? (
          <Icosahedron args={[size, 1]}>
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.65}
              wireframe
              metalness={0.7}
              roughness={0.25}
            />
          </Icosahedron>
        ) : (
          <Octahedron args={[size, 0]}>
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.8}
              wireframe
              metalness={0.65}
              roughness={0.2}
            />
          </Octahedron>
        )}
      </group>
    </Float>
  );
}

function SceneContent({ isDark }) {
  const ambientColor = isDark ? "#A5B4FC" : "#64748B";

  return (
    <>
      <ambientLight intensity={isDark ? 0.8 : 1.25} color={ambientColor} />

      <pointLight
        position={[0, 0, 0]}
        intensity={isDark ? 30 : 12}
        color="#8B5CF6"
        distance={8}
      />

      <pointLight
        position={[4, 3, 3]}
        intensity={isDark ? 15 : 8}
        color="#22D3EE"
        distance={10}
      />

      <pointLight
        position={[-4, -2, -3]}
        intensity={isDark ? 12 : 7}
        color="#6366F1"
        distance={10}
      />

      {isDark && (
        <Stars
          radius={45}
          depth={25}
          count={700}
          factor={2}
          saturation={0.4}
          fade
          speed={0.5}
        />
      )}

      <Sparkles
        count={isDark ? 100 : 65}
        scale={[13, 8, 8]}
        size={isDark ? 2.2 : 1.6}
        speed={0.35}
        opacity={isDark ? 0.8 : 0.45}
        color={isDark ? "#C4B5FD" : "#818CF8"}
      />

      <ProjectCore isDark={isDark} />

      <FloatingGeometry
        position={[-3.2, 1.5, -1.5]}
        type="icosahedron"
        color="#8B5CF6"
        size={0.55}
        speed={1.2}
      />

      <FloatingGeometry
        position={[3.4, -1.4, -1.8]}
        type="octahedron"
        color="#22D3EE"
        size={0.48}
        speed={1.5}
      />

      <FloatingGeometry
        position={[-2.7, -1.8, -2]}
        type="octahedron"
        color="#6366F1"
        size={0.38}
        speed={1.7}
      />

      <FloatingGeometry
        position={[2.8, 1.8, -2.5]}
        type="icosahedron"
        color="#38BDF8"
        size={0.42}
        speed={1.3}
      />
    </>
  );
}

export default function Project3DScene({ isDark = true }) {
  return (
    <div className="pointer-events-none absolute inset-0 h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 48 }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(new THREE.Color("#000000"), 0);
        }}
      >
        <SceneContent isDark={isDark} />
      </Canvas>
    </div>
  );
}
