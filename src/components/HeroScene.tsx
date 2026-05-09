import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, Stars } from "@react-three/drei";
import { useRef, Suspense } from "react";
import * as THREE from "three";

function NeonTorus({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * 0.3 * speed;
    ref.current.rotation.y += dt * 0.4 * speed;
  });
  return (
    <Float speed={2} floatIntensity={1.5} rotationIntensity={0.6}>
      <mesh ref={ref} position={position}>
        <torusKnotGeometry args={[0.9, 0.22, 200, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.6}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

function HoloController() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = t * 0.4;
    ref.current.position.y = Math.sin(t * 0.8) * 0.2;
  });
  return (
    <group ref={ref}>
      {/* stylized controller silhouette */}
      <mesh>
        <boxGeometry args={[2.2, 0.5, 1.2]} />
        <meshStandardMaterial color="#0a0f1f" emissive="#00aeff" emissiveIntensity={0.4} metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh position={[-0.85, 0.15, 0.6]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#ff7a00" emissive="#ff7a00" emissiveIntensity={2.2} />
      </mesh>
      <mesh position={[0.85, 0.15, 0.6]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#00aeff" emissive="#00aeff" emissiveIntensity={2.2} />
      </mesh>
    </group>
  );
}

function Particles({ count = 400 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
  }
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.04;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#00aeff" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

export function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.5, 6], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Suspense fallback={null}>
        <color attach="background" args={["#050816"]} />
        <fog attach="fog" args={["#050816", 6, 16]} />
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#ff7a00" />
        <pointLight position={[-5, -3, 4]} intensity={2} color="#00aeff" />
        <Stars radius={40} depth={30} count={1500} factor={3} saturation={0} fade speed={1} />
        <Particles />
        <group position={[0, 0, 0]}>
          <HoloController />
        </group>
        <NeonTorus position={[-3.2, 1.2, -1]} color="#ff7a00" />
        <NeonTorus position={[3.2, -1.2, -1]} color="#00aeff" speed={-1} />
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}
