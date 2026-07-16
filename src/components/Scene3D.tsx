import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function Wireframe() {
  const group = useRef<THREE.Group>(null!);
  const { pointer } = useThree();

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.15;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, pointer.y * 0.3, 0.05);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -pointer.x * 0.15, 0.05);
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#9ac8ff" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh scale={1.4}>
        <icosahedronGeometry args={[1.6, 0]} />
        <meshBasicMaterial color="#ff8a3d" wireframe transparent opacity={0.22} />
      </mesh>
      <mesh scale={0.55}>
        <octahedronGeometry args={[1.6, 0]} />
        <meshBasicMaterial color="#7fd8c9" wireframe transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

/** Rotating wireframe schematic — the hero's signature element. */
export function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.6], fov: 45 }}
      style={{ position: "absolute", inset: 0 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.75]}
    >
      <Wireframe />
    </Canvas>
  );
}
