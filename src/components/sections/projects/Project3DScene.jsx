
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, Sparkles } from "@react-three/drei";

// --------------------------------------------------
// FLOATING ARCHITECTURE CUBE
// --------------------------------------------------

function FloatingCube({
  position,
  size = 0.8,
  color,
  speed = 0.3,
  rotation = [0, 0, 0],
}) {
  const cubeRef = useRef();

  useFrame((state, delta) => {
    if (!cubeRef.current) return;

    cubeRef.current.rotation.x += delta * speed * 0.5;
    cubeRef.current.rotation.y += delta * speed;

    cubeRef.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime * speed + position[0]) * 0.15;
  });

  return (
    <group ref={cubeRef} position={position} rotation={rotation}>
      {/* Glass Cube */}
      <mesh>
        <boxGeometry args={[size, size, size]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.045}
          metalness={0.8}
          roughness={0.2}
          depthWrite={false}
        />
      </mesh>

      {/* Wireframe */}
      <mesh>
        <boxGeometry args={[size, size, size]} />
        <meshBasicMaterial
          color={color}
          wireframe
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* Inner Core */}
      <mesh scale={0.12}>
        <boxGeometry args={[size, size, size]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

// --------------------------------------------------
// DIGITAL ARCHITECTURE BUILDING
// --------------------------------------------------

function ArchitectureBuilding({
  position,
  color,
  scale = 1,
  speed = 0.2,
}) {
  const buildingRef = useRef();

  useFrame((state, delta) => {
    if (!buildingRef.current) return;

    buildingRef.current.rotation.y += delta * speed;

    buildingRef.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime * 0.7 + position[0]) * 0.12;
  });

  return (
    <group
      ref={buildingRef}
      position={position}
      scale={scale}
    >
      {/* Building Floors */}
      {[0, 1, 2, 3, 4].map((floor) => {
        const width = 1.15 - floor * 0.12;
        const height = 0.3;

        return (
          <group
            key={floor}
            position={[0, floor * 0.38, 0]}
          >
            {/* Glass Floor */}
            <mesh>
              <boxGeometry args={[width, height, width]} />
              <meshStandardMaterial
                color={color}
                transparent
                opacity={0.12}
                metalness={0.9}
                roughness={0.15}
                depthWrite={false}
              />
            </mesh>

            {/* Floor Wireframe */}
            <mesh>
              <boxGeometry args={[width, height, width]} />
              <meshBasicMaterial
                color={color}
                wireframe
                transparent
                opacity={0.8}
              />
            </mesh>

            {/* Center Light */}
            <mesh position={[0, 0, 0]}>
              <boxGeometry
                args={[0.06, height * 0.7, 0.06]}
              />
              <meshBasicMaterial color={color} />
            </mesh>
          </group>
        );
      })}

      {/* Top Antenna */}
      <mesh position={[0, 2.05, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.5, 8]} />
        <meshBasicMaterial color={color} />
      </mesh>

      <mesh position={[0, 2.32, 0]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

// --------------------------------------------------
// ORBITAL ARCHITECTURE RING
// --------------------------------------------------

function ArchitectureRing({
  radius,
  color,
  rotation = [0, 0, 0],
  speed = 0.1,
  opacity = 0.45,
}) {
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (!ringRef.current) return;

    ringRef.current.rotation.z += delta * speed;
  });

  return (
    <group ref={ringRef} rotation={rotation}>
      <mesh>
        <torusGeometry args={[radius, 0.009, 8, 120]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={opacity}
        />
      </mesh>
    </group>
  );
}

// --------------------------------------------------
// FLOATING DIGITAL NODE
// --------------------------------------------------

function DigitalNode({
  position,
  color,
  size = 0.055,
}) {
  const nodeRef = useRef();

  useFrame((state) => {
    if (!nodeRef.current) return;

    const pulse =
      1 + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.25;

    nodeRef.current.scale.setScalar(pulse);
  });

  return (
    <mesh ref={nodeRef} position={position}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

// --------------------------------------------------
// DIGITAL CONNECTIONS
// --------------------------------------------------

function ArchitectureConnections({ color }) {
  const connections = [
    [
      [-3.4, 1.4, -0.5],
      [-2.1, 0.5, 0],
      [-1.1, 1.1, 0.3],
    ],
    [
      [3.3, 1.5, -0.4],
      [2.1, 0.4, 0],
      [1.1, 1.1, 0.3],
    ],
    [
      [-3.1, -1.3, 0],
      [-1.8, -0.6, 0.3],
      [-0.8, -1.1, 0],
    ],
    [
      [3.1, -1.3, 0],
      [1.8, -0.6, 0.3],
      [0.8, -1.1, 0],
    ],
    [
      [-2.5, 2.1, -0.3],
      [0, 2.7, 0],
      [2.5, 2.1, -0.3],
    ],
    [
      [-2.5, -2.1, -0.3],
      [0, -2.7, 0],
      [2.5, -2.1, -0.3],
    ],
  ];

  return (
    <group>
      {connections.map((points, index) => (
        <Line
          key={index}
          points={points}
          color={color}
          transparent
          opacity={0.35}
          lineWidth={1}
        />
      ))}

      {connections.flat().map((point, index) => (
        <DigitalNode
          key={index}
          position={point}
          color={color}
          size={0.045}
        />
      ))}
    </group>
  );
}

// --------------------------------------------------
// SMALL FLOATING GEOMETRIC STRUCTURES
// --------------------------------------------------

function FloatingGeometry({ color, secondaryColor }) {
  return (
    <group>
      <Float
        speed={1.5}
        rotationIntensity={0.6}
        floatIntensity={0.8}
      >
        <mesh position={[-3.5, 0.5, -1.5]} rotation={[0.5, 0.5, 0]}>
          <octahedronGeometry args={[0.45, 0]} />
          <meshBasicMaterial
            color={color}
            wireframe
            transparent
            opacity={0.65}
          />
        </mesh>
      </Float>

      <Float
        speed={1.2}
        rotationIntensity={0.8}
        floatIntensity={0.6}
      >
        <mesh position={[3.5, -0.4, -1.5]} rotation={[0.4, 0.3, 0]}>
          <icosahedronGeometry args={[0.5, 1]} />
          <meshBasicMaterial
            color={secondaryColor}
            wireframe
            transparent
            opacity={0.55}
          />
        </mesh>
      </Float>

      <Float
        speed={1.7}
        rotationIntensity={0.7}
        floatIntensity={0.9}
      >
        <mesh position={[-2.8, -1.7, -1]} rotation={[0.4, 0.4, 0]}>
          <dodecahedronGeometry args={[0.35, 0]} />
          <meshBasicMaterial
            color={secondaryColor}
            wireframe
            transparent
            opacity={0.55}
          />
        </mesh>
      </Float>

      <Float
        speed={1.4}
        rotationIntensity={0.7}
        floatIntensity={0.8}
      >
        <mesh position={[2.8, 1.8, -1]} rotation={[0.4, 0.4, 0]}>
          <octahedronGeometry args={[0.35, 0]} />
          <meshBasicMaterial
            color={color}
            wireframe
            transparent
            opacity={0.6}
          />
        </mesh>
      </Float>
    </group>
  );
}

// --------------------------------------------------
// MAIN DIGITAL ARCHITECTURE SCENE
// --------------------------------------------------

function DigitalArchitecture({ isDark }) {
  const mainRef = useRef();

  const primaryColor = isDark ? "#8B5CF6" : "#7C3AED";
  const secondaryColor = isDark ? "#22D3EE" : "#0891B2";
  const tertiaryColor = isDark ? "#3B82F6" : "#2563EB";

  useFrame((state, delta) => {
    if (!mainRef.current) return;

    mainRef.current.rotation.y += delta * 0.025;

    mainRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
  });

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={isDark ? 0.7 : 1.2} />

      <pointLight
        position={[0, 2, 4]}
        intensity={isDark ? 2 : 1.3}
        color={primaryColor}
      />

      <pointLight
        position={[-4, 1, 2]}
        intensity={1.5}
        color={secondaryColor}
      />

      <pointLight
        position={[4, -2, 2]}
        intensity={1.3}
        color={tertiaryColor}
      />

      {/* Main Animated Architecture */}
      <group ref={mainRef}>

        {/* Central Building */}
        <ArchitectureBuilding
          position={[0, -1.05, 0]}
          color={primaryColor}
          scale={0.9}
          speed={0.12}
        />

        {/* Side Buildings */}
        <ArchitectureBuilding
          position={[-2.3, -0.75, -0.8]}
          color={secondaryColor}
          scale={0.48}
          speed={-0.16}
        />

        <ArchitectureBuilding
          position={[2.3, -0.75, -0.8]}
          color={tertiaryColor}
          scale={0.48}
          speed={0.16}
        />

        {/* Floating Cubes */}
        <FloatingCube
          position={[-3.1, 1.1, -0.5]}
          size={0.75}
          color={secondaryColor}
          speed={0.25}
          rotation={[0.4, 0.3, 0]}
        />

        <FloatingCube
          position={[3.1, 1.1, -0.5]}
          size={0.75}
          color={primaryColor}
          speed={0.3}
          rotation={[0.3, 0.5, 0]}
        />

        <FloatingCube
          position={[-1.5, 2.2, -1]}
          size={0.5}
          color={tertiaryColor}
          speed={0.4}
        />

        <FloatingCube
          position={[1.5, 2.2, -1]}
          size={0.5}
          color={secondaryColor}
          speed={0.35}
        />

        {/* Large Floating Cubes */}
        <FloatingCube
          position={[-4.2, -0.7, -1]}
          size={0.55}
          color={primaryColor}
          speed={0.2}
        />

        <FloatingCube
          position={[4.2, -0.7, -1]}
          size={0.55}
          color={secondaryColor}
          speed={0.25}
        />

        {/* Orbital Rings */}
        <ArchitectureRing
          radius={3.5}
          color={primaryColor}
          rotation={[1.2, 0.3, 0.2]}
          speed={0.07}
          opacity={0.45}
        />

        <ArchitectureRing
          radius={4.1}
          color={secondaryColor}
          rotation={[0.7, 0.4, 1.1]}
          speed={-0.045}
          opacity={0.35}
        />

        <ArchitectureRing
          radius={2.7}
          color={tertiaryColor}
          rotation={[1.5, 0.8, 0.5]}
          speed={0.055}
          opacity={0.3}
        />

        {/* Connection Lines and Nodes */}
        <ArchitectureConnections color={secondaryColor} />

        {/* Geometric Structures */}
        <FloatingGeometry
          color={primaryColor}
          secondaryColor={secondaryColor}
        />
      </group>

      {/* Ambient Particles */}
      <Sparkles
        count={isDark ? 130 : 90}
        scale={[13, 8, 7]}
        size={isDark ? 2.5 : 2}
        speed={0.25}
        opacity={isDark ? 0.8 : 0.55}
        color={secondaryColor}
      />

      <Sparkles
        count={45}
        scale={[10, 6, 5]}
        size={3}
        speed={0.15}
        opacity={isDark ? 0.5 : 0.3}
        color={primaryColor}
      />
    </>
  );
}

// --------------------------------------------------
// EXPORTED COMPONENT
// --------------------------------------------------

export default function Project3DScene({ isDark = true }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        camera={{
          position: [0, 0, 10],
          fov: 48,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        }}
        style={{
          width: "100%",
          height: "100%",
          background: "transparent",
        }}
      >
        <DigitalArchitecture isDark={isDark} />
      </Canvas>
    </div>
  );
}
