import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import type { Mesh } from "three";

const PRIMARY = "#e879f9";
const SECONDARY = "#fbbf24";
const TERTIARY = "#fb7185";

function IcosahedronShape({ position }: { position: [number, number, number] }) {
  const ref = useRef<Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.25;
    ref.current.rotation.y = state.clock.elapsedTime * 0.35;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref} position={position}>
        <icosahedronGeometry args={[1.1, 1]} />
        <MeshDistortMaterial
          color={PRIMARY}
          wireframe
          distort={0.25}
          speed={2}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

function TorusShape({ position }: { position: [number, number, number] }) {
  const ref = useRef<Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.4;
    ref.current.rotation.z = state.clock.elapsedTime * 0.2;
  });

  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={ref} position={position}>
        <torusKnotGeometry args={[0.65, 0.18, 128, 16]} />
        <meshStandardMaterial
          color={SECONDARY}
          wireframe
          transparent
          opacity={0.7}
          emissive={SECONDARY}
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

function OctahedronShape({ position }: { position: [number, number, number] }) {
  const ref = useRef<Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = -state.clock.elapsedTime * 0.3;
    ref.current.rotation.z = state.clock.elapsedTime * 0.15;
  });

  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={ref} position={position}>
        <octahedronGeometry args={[0.75]} />
        <meshStandardMaterial
          color={TERTIARY}
          wireframe
          transparent
          opacity={0.75}
          emissive={TERTIARY}
          emissiveIntensity={0.25}
        />
      </mesh>
    </Float>
  );
}

function ParticleField() {
  const ref = useRef<Mesh>(null);
  const count = 120;

  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color={PRIMARY} transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

export function FloatingShapes() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1.2} color={PRIMARY} />
      <pointLight position={[-10, -5, 5]} intensity={0.8} color={SECONDARY} />

      <IcosahedronShape position={[2.2, 0.5, 0]} />
      <TorusShape position={[-2, -0.3, -0.5]} />
      <OctahedronShape position={[0.5, -1.2, 1]} />
      <ParticleField />
    </>
  );
}
