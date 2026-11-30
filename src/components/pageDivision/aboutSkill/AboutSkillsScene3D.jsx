
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Sparkles,
  Stars,
  PerspectiveCamera,
} from "@react-three/drei";

function EnergyRing({ isDark }) {
  const groupRef = useRef();
  const innerRingRef = useRef();
  const outerRingRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18;
      groupRef.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 0.35) * 0.12;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += delta * 0.3;
      innerRingRef.current.rotation.y -= delta * 0.2;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.x -= delta * 0.12;
      outerRingRef.current.rotation.z += delta * 0.16;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.9, 0, 0]}>
      {/* Main portal ring */}
      <mesh>
        <torusGeometry args={[2.1, 0.055, 16, 120]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#7C3AED"
          emissiveIntensity={isDark ? 3 : 1.8}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>

      {/* Inner cyan ring */}
      <mesh ref={innerRingRef} rotation={[0.3, 0.2, 0]}>
        <torusGeometry args={[1.85, 0.025, 12, 100]} />
        <meshStandardMaterial
          color="#22D3EE"
          emissive="#06B6D4"
          emissiveIntensity={isDark ? 3 : 2}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>

      {/* Outer energy ring */}
      <mesh ref={outerRingRef} rotation={[0.2, 0.5, 0.3]}>
        <torusGeometry args={[2.35, 0.018, 10, 120]} />
        <meshStandardMaterial
          color="#3B82F6"
          emissive="#2563EB"
          emissiveIntensity={isDark ? 2.5 : 1.5}
          metalness={0.5}
          roughness={0.25}
        />
      </mesh>

      {/* Portal center */}
      <mesh>
        <circleGeometry args={[1.55, 80]} />
        <meshBasicMaterial
          color={isDark ? "#10102D" : "#DDEBFF"}
          transparent
          opacity={isDark ? 0.32 : 0.45}
          side={2}
        />
      </mesh>

      {/* Center energy core */}
      <mesh>
        <sphereGeometry args={[0.12, 32, 32]} />
        <meshStandardMaterial
          color="#67E8F9"
          emissive="#06B6D4"
          emissiveIntensity={isDark ? 4 : 2.5}
        />
      </mesh>
    </group>
  );
}

function OrbitingParticles({ isDark }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
      groupRef.current.rotation.z += delta * 0.08;
    }
  });

  const particles = Array.from({ length: 12 }, (_, index) => {
    const angle = (index / 12) * Math.PI * 2;
    const radius = 2.8 + (index % 3) * 0.22;

    return {
      position: [
        Math.cos(angle) * radius,
        Math.sin(angle * 1.5) * 0.65,
        Math.sin(angle) * radius * 0.5,
      ],
      color: index % 2 === 0 ? "#22D3EE" : "#A78BFA",
      size: index % 3 === 0 ? 0.09 : 0.055,
    };
  });

  return (
    <group ref={groupRef}>
      {particles.map((particle, index) => (
        <Float
          key={index}
          speed={1.5 + (index % 3)}
          rotationIntensity={1}
          floatIntensity={1.5}
        >
          <mesh position={particle.position}>
            <sphereGeometry args={[particle.size, 16, 16]} />
            <meshStandardMaterial
              color={particle.color}
              emissive={particle.color}
              emissiveIntensity={isDark ? 3 : 1.8}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function FloatingObjects() {
  const objects = [
    {
      position: [-3.2, 0.8, -0.5],
      color: "#8B5CF6",
      type: "box",
    },
    {
      position: [3.2, -0.7, -0.5],
      color: "#06B6D4",
      type: "octahedron",
    },
    {
      position: [-2.8, -1.1, 0.5],
      color: "#3B82F6",
      type: "icosahedron",
    },
    {
      position: [2.8, 1.1, 0.5],
      color: "#A855F7",
      type: "box",
    },
  ];

  return (
    <>
      {objects.map((object, index) => (
        <Float
          key={index}
          speed={1.5}
          rotationIntensity={2}
          floatIntensity={1.5}
        >
          <mesh position={object.position}>
            {object.type === "box" && (
              <boxGeometry args={[0.22, 0.22, 0.22]} />
            )}

            {object.type === "octahedron" && (
              <octahedronGeometry args={[0.2]} />
            )}

            {object.type === "icosahedron" && (
              <icosahedronGeometry args={[0.18]} />
            )}

            <meshStandardMaterial
              color={object.color}
              emissive={object.color}
              emissiveIntensity={1.5}
              metalness={0.7}
              roughness={0.25}
              wireframe
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function PortalScene({ isDark }) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 9]} fov={45} />

      <ambientLight intensity={isDark ? 0.5 : 1.2} />

      <pointLight
        position={[0, 0, 3]}
        color="#8B5CF6"
        intensity={isDark ? 35 : 18}
        distance={10}
      />

      <pointLight
        position={[-4, 2, 2]}
        color="#22D3EE"
        intensity={isDark ? 20 : 12}
        distance={9}
      />

      <pointLight
        position={[4, -2, 2]}
        color="#6366F1"
        intensity={isDark ? 20 : 12}
        distance={9}
      />

      <EnergyRing isDark={isDark} />

      <OrbitingParticles isDark={isDark} />

      <FloatingObjects />

      <Sparkles
        count={isDark ? 100 : 65}
        scale={[10, 5, 5]}
        size={isDark ? 2.5 : 1.8}
        speed={0.35}
        opacity={isDark ? 0.8 : 0.55}
        color={isDark ? "#A5F3FC" : "#6366F1"}
      />

      {isDark && (
        <Stars
          radius={30}
          depth={15}
          count={250}
          factor={2}
          saturation={0.5}
          fade
          speed={0.5}
        />
      )}
    </>
  );
}

export default function AboutSkillsScene3D({ isDark }) {
  return (
    <div className="pointer-events-none absolute inset-0">
      <Canvas
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        <PortalScene isDark={isDark} />
      </Canvas>
    </div>
  );
}
