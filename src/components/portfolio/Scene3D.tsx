import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, Sparkles, Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function MorphShape({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const mesh = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const m = state.pointer;
    mouse.current.x += (m.x - mouse.current.x) * 0.05;
    mouse.current.y += (m.y - mouse.current.y) * 0.05;

    const scroll = scrollRef.current;
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.15;
      mesh.current.rotation.x = mouse.current.y * 0.3 + scroll * 0.8;
      mesh.current.rotation.z = mouse.current.x * 0.2;
      mesh.current.position.x = mouse.current.x * 0.4;
      mesh.current.position.y = -scroll * 1.2 + Math.sin(t * 0.5) * 0.1;
      const s = 1 - scroll * 0.4;
      mesh.current.scale.setScalar(Math.max(0.4, s));
    }
    if (wire.current) {
      wire.current.rotation.y -= delta * 0.08;
      wire.current.rotation.x = -mouse.current.y * 0.2;
      wire.current.position.x = mouse.current.x * 0.4;
      wire.current.position.y = -scroll * 1.2;
      const s = (1 - scroll * 0.4) * 1.25;
      wire.current.scale.setScalar(Math.max(0.5, s));
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
      <Icosahedron ref={mesh} args={[1.2, 4]}>
        <MeshDistortMaterial
          color="#8b5cf6"
          emissive="#4c1d95"
          emissiveIntensity={0.4}
          roughness={0.15}
          metalness={0.85}
          distort={0.35}
          speed={1.6}
        />
      </Icosahedron>
      <Icosahedron ref={wire} args={[1.5, 1]}>
        <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.18} />
      </Icosahedron>
    </Float>
  );
}

function ParticleField() {
  const positions = useMemo(() => {
    const arr = new Float32Array(800 * 3);
    for (let i = 0; i < 800; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  }, []);
  const ref = useRef<THREE.Points>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.015} color="#c4b5fd" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

export function Scene3D({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 4.2], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#a78bfa" />
      <pointLight position={[-5, -3, -2]} intensity={0.8} color="#60a5fa" />
      <Suspense fallback={null}>
        <MorphShape scrollRef={scrollRef} />
        <ParticleField />
        <Sparkles count={50} scale={8} size={2} speed={0.3} color="#c4b5fd" opacity={0.6} />
      </Suspense>
    </Canvas>
  );
}
