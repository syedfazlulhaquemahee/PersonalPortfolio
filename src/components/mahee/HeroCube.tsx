import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Html } from "@react-three/drei";

const FACES = [
  { id: "work", label: "Projects", pos: [0, 0, 1.01] as const, rot: [0, 0, 0] as const },
  { id: "skills", label: "Skills", pos: [1.01, 0, 0] as const, rot: [0, Math.PI / 2, 0] as const },
  { id: "experience", label: "Experience", pos: [0, 0, -1.01] as const, rot: [0, Math.PI, 0] as const },
  { id: "achievements", label: "Leadership", pos: [-1.01, 0, 0] as const, rot: [0, -Math.PI / 2, 0] as const },
];

function Cube({ onFace }: { onFace: (id: string) => void }) {
  const group = useRef<THREE.Group>(null);
  const drag = useRef<{ down: boolean; x: number; y: number; vx: number; vy: number }>({
    down: false, x: 0, y: 0, vx: 0.003, vy: 0.002,
  });

  useFrame(() => {
    const g = group.current;
    if (!g) return;
    if (!drag.current.down) {
      g.rotation.y += drag.current.vx;
      g.rotation.x += drag.current.vy;
    }
  });

  useEffect(() => {
    const down = (e: PointerEvent) => { drag.current.down = true; drag.current.x = e.clientX; drag.current.y = e.clientY; };
    const move = (e: PointerEvent) => {
      if (!drag.current.down || !group.current) return;
      const dx = e.clientX - drag.current.x;
      const dy = e.clientY - drag.current.y;
      group.current.rotation.y += dx * 0.005;
      group.current.rotation.x += dy * 0.005;
      drag.current.x = e.clientX; drag.current.y = e.clientY;
      drag.current.vx = dx * 0.0004;
      drag.current.vy = dy * 0.0004;
    };
    const up = () => { drag.current.down = false; };
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <group ref={group}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2, 2, 2]} />
        <meshPhysicalMaterial
          color="#0b0f22"
          metalness={0.2}
          roughness={0.15}
          transmission={0.85}
          thickness={1.4}
          ior={1.4}
          clearcoat={1}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.9}
          envMapIntensity={1.2}
        />
      </mesh>
      {/* edge frame */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(2.001, 2.001, 2.001)]} />
        <lineBasicMaterial color="#8ea6ff" transparent opacity={0.55} />
      </lineSegments>
      {FACES.map((f) => (
        <Html
          key={f.id}
          position={f.pos as unknown as [number, number, number]}
          rotation={f.rot as unknown as [number, number, number]}
          transform
          occlude
          center
          distanceFactor={2.4}
        >
          <button
            onClick={(e) => { e.stopPropagation(); onFace(f.id); }}
            data-cursor="OPEN"
            className="text-mono text-white/90 whitespace-nowrap px-3 py-1.5 rounded-full border border-white/20 backdrop-blur-md bg-white/5 hover:bg-white/15 transition-colors"
          >
            {f.label}
          </button>
        </Html>
      ))}
    </group>
  );
}

export function HeroCube() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const goto = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (reduced) {
    return (
      <div className="glass glow-ring aspect-square w-full max-w-[440px] rounded-3xl flex items-center justify-center">
        <div className="text-mono text-mist">Interactive cube (reduced motion)</div>
      </div>
    );
  }

  return (
    <div className="relative aspect-square w-full max-w-[520px] mx-auto">
      <div className="absolute inset-0 rounded-3xl glow-ring"
        style={{ background: "radial-gradient(circle at 30% 30%, rgba(91,140,255,0.15), transparent 60%)" }} />
      <Canvas
        camera={{ position: [3, 2.5, 4], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[6, 8, 6]} intensity={1.2} color="#8ea6ff" />
        <pointLight position={[-6, -3, -4]} intensity={0.8} color="#8a63ff" />
        <Suspense fallback={null}>
          <Cube onFace={goto} />
        </Suspense>
      </Canvas>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-mono text-mist/70 pointer-events-none">
        Drag · click a face
      </div>
    </div>
  );
}
