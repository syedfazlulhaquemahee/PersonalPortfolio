import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";


const ACCENT = "#a78bfa";
const ACCENT_DEEP = "#8b5cf6";
const GLOBE_R = 1.6;

// 8 camera waypoints along the flight path
const WAYPOINTS: [number, number, number][] = [
  [0, 1.2, 6.5],
  [3.2, 1.8, 5.0],
  [4.8, 2.2, 1.5],
  [3.5, 1.0, -2.5],
  [1.2, 0.9, -4.3],
  [-1.5, 2.2, -3.6],
  [-4.5, 2.6, -1.0],
  [-5.5, 3.2, 4.0],
];

const LOOK_AT: [number, number, number][] = [
  [0, 0, 0],
  [0, 0, 0],
  [0, 0.2, 0],
  [0, 0, 0],
  [0, 0.1, 0],
  [0, 0.4, 0],
  [0, 0.2, 0],
  [0, 0, 0],
];

// Surface "city" nodes on the globe (lat/lon-ish) — one per waypoint
const NODE_LATLON: [number, number][] = [
  [10, 70],
  [25, 30],
  [-5, -10],
  [35, -50],
  [-10, -90],
  [-20, -140],
  [50, -170],
  [15, 150],
];


function latLonToVec3(latDeg: number, lonDeg: number, r: number) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return new THREE.Vector3(
    r * Math.cos(lat) * Math.cos(lon),
    r * Math.sin(lat),
    r * Math.cos(lat) * Math.sin(lon),
  );
}

// Build an arc curve between two surface points, bulging outward from globe center.
function buildArc(a: THREE.Vector3, b: THREE.Vector3) {
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const dist = a.distanceTo(b);
  const lift = 0.35 + dist * 0.35;
  mid.normalize().multiplyScalar(GLOBE_R + lift);
  // pull endpoints just off the surface
  const aOut = a.clone().normalize().multiplyScalar(GLOBE_R + 0.02);
  const bOut = b.clone().normalize().multiplyScalar(GLOBE_R + 0.02);
  return new THREE.QuadraticBezierCurve3(aOut, mid, bOut);
}




function GlobeSystem({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.04;
  });

  const nodes = useMemo(
    () => NODE_LATLON.map(([lat, lon]) => latLonToVec3(lat, lon, GLOBE_R)),
    [],
  );
  const arcs = useMemo(() => {
    const out: THREE.QuadraticBezierCurve3[] = [];
    for (let i = 0; i < nodes.length - 1; i++) {
      out.push(buildArc(nodes[i], nodes[i + 1]));
    }
    return out;
  }, [nodes]);

  // per-frame derived state — we read scrollRef directly inside children via refs
  // but for simplicity recompute reveal/active each frame in a tiny driver:
  const driverRef = useRef({
    nodeActive: new Array(nodes.length).fill(0),
    arcReveal: new Array(arcs.length).fill(0),
  });

  useFrame(() => {
    const t = scrollRef.current;
    // node activation: bell curve peaking at each waypoint's t
    for (let i = 0; i < nodes.length; i++) {
      const center = i / (nodes.length - 1);
      const d = Math.abs(t - center);
      const amt = Math.max(0, 1 - d * 6);
      driverRef.current.nodeActive[i] = amt;
    }
    // arc reveal: arc i draws from waypoint i to i+1 as scroll moves between them
    for (let i = 0; i < arcs.length; i++) {
      const a = i / (nodes.length - 1);
      const b = (i + 1) / (nodes.length - 1);
      const r = Math.max(0, Math.min(1, (t - a) / (b - a)));
      driverRef.current.arcReveal[i] = r;
    }
  });

  return (
    <group ref={group}>
      {/* solid sphere */}
      <mesh>
        <sphereGeometry args={[GLOBE_R, 64, 64]} />
        <meshStandardMaterial color="#0b1024" roughness={0.9} metalness={0.2} />
      </mesh>
      {/* wireframe shell */}
      <mesh scale={1.005}>
        <sphereGeometry args={[GLOBE_R, 32, 24]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.18} />
      </mesh>
      {/* halo */}
      <mesh scale={1.06}>
        <sphereGeometry args={[GLOBE_R, 32, 32]} />
        <meshBasicMaterial color={ACCENT_DEEP} transparent opacity={0.05} side={THREE.BackSide} />
      </mesh>

      {/* nodes */}
      {nodes.map((p, i) => (
        <NodeWithDriver
          key={i}
          position={p}
          driver={driverRef}
          index={i}
        />
      ))}

      {/* arcs */}
      {arcs.map((c, i) => (
        <ArcWithDriver key={i} curve={c} driver={driverRef} index={i} />
      ))}
    </group>
  );
}

function NodeWithDriver({
  position,
  driver,
  index,
}: {
  position: THREE.Vector3;
  driver: React.MutableRefObject<{ nodeActive: number[]; arcReveal: number[] }>;
  index: number;
}) {
  // wrap node with live activeAmt via ref-driven re-render avoidance:
  // we just pass current value each frame by mutating a ref on a child.
  const groupRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const haloMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const quat = useMemo(() => {
    const up = new THREE.Vector3(0, 1, 0);
    const normal = position.clone().normalize();
    return new THREE.Quaternion().setFromUnitVectors(up, normal);
  }, [position]);

  useFrame((state) => {
    const a = driver.current.nodeActive[index];
    const t = state.clock.elapsedTime;
    if (haloRef.current) {
      const s = 1 + a * 1.6 + Math.sin(t * 1.5) * 0.05;
      haloRef.current.scale.setScalar(s);
    }
    if (haloMatRef.current) {
      haloMatRef.current.opacity = 0.12 + a * 0.5;
    }
    if (ringRef.current) {
      const s = 1 + Math.sin(t * 2) * 0.08 * a;
      ringRef.current.scale.setScalar(s);
    }
    if (ringMatRef.current) {
      ringMatRef.current.opacity = 0.3 + a * 0.55;
    }
  });

  return (
    <group ref={groupRef} position={position} quaternion={quat}>
      <mesh>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshBasicMaterial color={ACCENT} />
      </mesh>
      <mesh ref={haloRef}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial ref={haloMatRef} color={ACCENT} transparent opacity={0.15} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.08, 0.11, 48]} />
        <meshBasicMaterial
          ref={ringMatRef}
          color={ACCENT}
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function ArcWithDriver({
  curve,
  driver,
  index,
}: {
  curve: THREE.QuadraticBezierCurve3;
  driver: React.MutableRefObject<{ nodeActive: number[]; arcReveal: number[] }>;
  index: number;
}) {
  const SEGMENTS = 96;

  const { lineObj, material } = useMemo(() => {
    const pts = curve.getPoints(SEGMENTS);
    const arr = new Float32Array((SEGMENTS + 1) * 3);
    pts.forEach((p, i) => {
      arr[i * 3] = p.x;
      arr[i * 3 + 1] = p.y;
      arr[i * 3 + 2] = p.z;
    });
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    geom.setDrawRange(0, 0);
    const mat = new THREE.LineBasicMaterial({
      color: ACCENT,
      transparent: true,
      opacity: 0,
    });
    const obj = new THREE.Line(geom, mat);
    obj.frustumCulled = false;
    return { lineObj: obj, material: mat };
  }, [curve]);

  const headRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    const reveal = driver.current.arcReveal[index];
    const count = Math.max(0, Math.floor(reveal * (SEGMENTS + 1)));
    lineObj.geometry.setDrawRange(0, count);
    material.opacity = reveal > 0 ? 0.9 : 0;
    if (headRef.current) {
      const t = Math.max(0.001, Math.min(0.999, reveal));
      const p = curve.getPoint(t);
      headRef.current.position.copy(p);
      headRef.current.visible = reveal > 0.02 && reveal < 0.99;
    }
  });

  return (
    <group>
      <primitive object={lineObj} />
      <mesh ref={headRef} visible={false}>
        <sphereGeometry args={[0.04, 12, 12]} />
        <meshBasicMaterial color={ACCENT} />
      </mesh>
    </group>
  );
}


function Starfield({ count = 1200 }: { count?: number }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 18 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);
  const ref = useRef<THREE.Points>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.005;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#cbd5e1" transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}


function FlightRig({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const { camera } = useThree();
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        WAYPOINTS.map((p) => new THREE.Vector3(...p)),
        false,
        "catmullrom",
        0.5,
      ),
    [],
  );
  const lookCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        LOOK_AT.map((p) => new THREE.Vector3(...p)),
        false,
        "catmullrom",
        0.5,
      ),
    [],
  );
  const smoothed = useRef(0);
  const tmpPos = useMemo(() => new THREE.Vector3(), []);
  const tmpLook = useMemo(() => new THREE.Vector3(), []);
  const bankUp = useMemo(() => new THREE.Vector3(0, 1, 0), []);

  useFrame((state, dt) => {
    smoothed.current += (scrollRef.current - smoothed.current) * Math.min(1, dt * 4);
    const t = Math.min(0.999, Math.max(0.001, smoothed.current));
    curve.getPointAt(t, tmpPos);
    lookCurve.getPointAt(t, tmpLook);
    const tan = curve.getTangentAt(t);
    const bank = Math.sin(state.clock.elapsedTime * 0.4) * 0.04 - tan.x * 0.15;
    bankUp.set(Math.sin(bank), Math.cos(bank), 0);
    camera.position.copy(tmpPos);
    camera.up.copy(bankUp);
    camera.lookAt(tmpLook);
  });

  return null;
}

export function FlightScene({
  scrollRef,
  lowPower = false,
}: {
  scrollRef: React.MutableRefObject<number>;
  lowPower?: boolean;
}) {
  return (
    <Canvas
      dpr={lowPower ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 1.2, 6.5], fov: 55, near: 0.1, far: 100 }}
      gl={{ antialias: !lowPower, alpha: true, powerPreference: "high-performance" }}
      performance={{ min: 0.5 }}
    >
      <color attach="background" args={["#05060d"]} />
      <fog attach="fog" args={["#05060d", 8, 28]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[5, 4, 5]} intensity={1.2} color={ACCENT} />
      <pointLight position={[-6, -2, -3]} intensity={0.7} color="#60a5fa" />
      <Suspense fallback={null}>
        <Starfield count={lowPower ? 400 : 1200} />
        <GlobeSystem scrollRef={scrollRef} />
        <FlightRig scrollRef={scrollRef} />
        {!lowPower && (
          <EffectComposer multisampling={0}>
            <Bloom
              intensity={0.9}
              luminanceThreshold={0.25}
              luminanceSmoothing={0.5}
              mipmapBlur
            />
            <Vignette eskil={false} offset={0.15} darkness={0.85} />
          </EffectComposer>
        )}
      </Suspense>
    </Canvas>
  );
}


