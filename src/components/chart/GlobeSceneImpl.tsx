import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { WAYPOINTS, latLonToXYZ } from "@/data/waypoints";

type Props = { activeIndex: number; progress: number; paused: boolean };

const R = 1;               // globe radius
const ARC_LIFT = 1.16;     // route lifts above surface

/* ─────────── great-circle route via slerp ─────────── */
function buildRoute() {
  const nodes = WAYPOINTS.map((wp) => {
    const [x, y, z] = latLonToXYZ(wp.coord[0], wp.coord[1], R);
    return new THREE.Vector3(x, y, z);
  });

  const pts: THREE.Vector3[] = [];
  const segStep = 40;
  for (let i = 0; i < nodes.length - 1; i++) {
    const a = nodes[i].clone().normalize();
    const b = nodes[i + 1].clone().normalize();
    const omega = Math.acos(THREE.MathUtils.clamp(a.dot(b), -1, 1));
    for (let s = 0; s <= segStep; s++) {
      const t = s / segStep;
      let v: THREE.Vector3;
      if (omega < 1e-4) {
        v = a.clone().lerp(b, t);
      } else {
        const s1 = Math.sin((1 - t) * omega) / Math.sin(omega);
        const s2 = Math.sin(t * omega) / Math.sin(omega);
        v = a.clone().multiplyScalar(s1).add(b.clone().multiplyScalar(s2));
      }
      const lift = ARC_LIFT + Math.sin(t * Math.PI) * 0.06;
      v.multiplyScalar(lift);
      pts.push(v);
    }
  }
  return { curve: new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0), nodes };
}

/* ─────────── Fibonacci sphere dots (chart-style "landmass" stipple) ─────────── */
function fibonacciSphere(n: number, radius: number): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    pts.push(
      new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).multiplyScalar(
        radius
      )
    );
  }
  return pts;
}

/* ─────────── plane glyph geometry (fuselage + wings + tail) ─────────── */
function usePlaneGeometry() {
  return useMemo(() => {
    const geos: THREE.BufferGeometry[] = [];
    const fuselage = new THREE.CylinderGeometry(0.008, 0.005, 0.09, 8);
    fuselage.rotateX(Math.PI / 2);
    geos.push(fuselage);

    // nose cone
    const nose = new THREE.ConeGeometry(0.008, 0.02, 8);
    nose.rotateX(Math.PI / 2);
    nose.translate(0, 0, 0.055);
    geos.push(nose);

    // main wings (swept)
    const wing = new THREE.BoxGeometry(0.09, 0.002, 0.022);
    wing.translate(0, 0, -0.005);
    geos.push(wing);

    // horizontal stabilizer
    const stab = new THREE.BoxGeometry(0.035, 0.0018, 0.012);
    stab.translate(0, 0, -0.038);
    geos.push(stab);

    // vertical tail
    const tail = new THREE.BoxGeometry(0.0018, 0.014, 0.014);
    tail.translate(0, 0.007, -0.036);
    geos.push(tail);

    // merge without BufferGeometryUtils dep — just return a group instead
    return geos;
  }, []);
}

export function GlobeSceneImpl({ activeIndex, progress, paused }: Props) {
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={paused ? "demand" : "always"}
      camera={{ position: [0, 0.15, 3.2], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={[0x0e1420]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 3, 5]} intensity={0.9} color={0xffffff} />
      <directionalLight position={[-5, -2, -3]} intensity={0.25} color={0xb8296b} />
      <Stars radius={40} depth={30} count={1200} factor={2} saturation={0} fade speed={0.3} />
      <Scene activeIndex={activeIndex} progress={progress} />
    </Canvas>
  );
}

function Scene({ activeIndex, progress }: { activeIndex: number; progress: number }) {
  const globeGroup = useRef<THREE.Group>(null);
  const plane = useRef<THREE.Group>(null);
  const activeMarker = useRef<THREE.Mesh>(null);

  const { curve, nodes } = useMemo(() => buildRoute(), []);
  const routePoints = useMemo(() => curve.getPoints(320), [curve]);
  const routeGeom = useMemo(
    () => new THREE.BufferGeometry().setFromPoints(routePoints),
    [routePoints]
  );

  const landDots = useMemo(() => {
    const pts = fibonacciSphere(1400, R * 1.002);
    const geom = new THREE.BufferGeometry().setFromPoints(pts);
    return geom;
  }, []);

  const graticuleGeom = useMemo(() => {
    // meridians + parallels as line segments
    const segs: THREE.Vector3[] = [];
    const steps = 64;
    // parallels
    for (const lat of [-60, -30, 0, 30, 60]) {
      const phi = ((90 - lat) * Math.PI) / 180;
      for (let i = 0; i < steps; i++) {
        const t1 = (i / steps) * Math.PI * 2;
        const t2 = ((i + 1) / steps) * Math.PI * 2;
        const r = Math.sin(phi) * R * 1.001;
        const y = Math.cos(phi) * R * 1.001;
        segs.push(new THREE.Vector3(Math.cos(t1) * r, y, Math.sin(t1) * r));
        segs.push(new THREE.Vector3(Math.cos(t2) * r, y, Math.sin(t2) * r));
      }
    }
    // meridians every 30°
    for (let mLon = 0; mLon < 360; mLon += 30) {
      const theta = (mLon * Math.PI) / 180;
      for (let i = 0; i < steps; i++) {
        const p1 = (i / steps) * Math.PI;
        const p2 = ((i + 1) / steps) * Math.PI;
        const a = new THREE.Vector3(
          Math.sin(p1) * Math.cos(theta),
          Math.cos(p1),
          Math.sin(p1) * Math.sin(theta)
        ).multiplyScalar(R * 1.001);
        const b = new THREE.Vector3(
          Math.sin(p2) * Math.cos(theta),
          Math.cos(p2),
          Math.sin(p2) * Math.sin(theta)
        ).multiplyScalar(R * 1.001);
        segs.push(a, b);
      }
    }
    return new THREE.BufferGeometry().setFromPoints(segs);
  }, []);

  const planeGeos = usePlaneGeometry();

  // Target quaternion for globe: rotate so active waypoint sits ~upper-right.
  const targetQuat = useRef(new THREE.Quaternion());
  const idleQuat = useRef(new THREE.Quaternion());
  const combined = useRef(new THREE.Quaternion());

  useFrame((_, dt) => {
    const wp = WAYPOINTS[activeIndex] ?? WAYPOINTS[0];
    const [x, y, z] = latLonToXYZ(wp.coord[0], wp.coord[1], 1);
    const from = new THREE.Vector3(x, y, z).normalize();
    // Point active fix at a natural "9 o'clock" viewpoint (slight tilt).
    const to = new THREE.Vector3(-0.35, 0.25, 0.9).normalize();
    targetQuat.current.setFromUnitVectors(from, to);

    // idle drift
    idleQuat.current.setFromAxisAngle(new THREE.Vector3(0, 1, 0), performance.now() * 0.00003);
    combined.current.multiplyQuaternions(idleQuat.current, targetQuat.current);

    if (globeGroup.current) {
      const k = 1 - Math.pow(0.0008, dt);
      globeGroup.current.quaternion.slerp(combined.current, k);
    }

    if (plane.current) {
      const t = THREE.MathUtils.clamp(progress, 0.0001, 0.999);
      const p = curve.getPoint(t);
      const tan = curve.getTangent(t).normalize();
      plane.current.position.copy(p);
      const up = p.clone().normalize();
      const m = new THREE.Matrix4().lookAt(new THREE.Vector3(0, 0, 0), tan.negate(), up);
      plane.current.quaternion.setFromRotationMatrix(m);
    }

    if (activeMarker.current) {
      const s = 1 + Math.sin(performance.now() * 0.004) * 0.15;
      activeMarker.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={globeGroup}>
      {/* outer atmosphere */}
      <mesh scale={1.09}>
        <sphereGeometry args={[R, 48, 48]} />
        <meshBasicMaterial color={0x1e6e8c} transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>
      <mesh scale={1.04}>
        <sphereGeometry args={[R, 48, 48]} />
        <meshBasicMaterial color={0x2a5f8f} transparent opacity={0.12} side={THREE.BackSide} />
      </mesh>

      {/* ocean sphere */}
      <mesh>
        <sphereGeometry args={[R * 0.995, 96, 96]} />
        <meshStandardMaterial color={0x0b1220} roughness={1} metalness={0} />
      </mesh>

      {/* stippled land dots — chart-style landmass texture */}
      <points>
        <primitive object={landDots} attach="geometry" />
        <pointsMaterial
          color={0x8fa4b8}
          size={0.012}
          sizeAttenuation
          transparent
          opacity={0.55}
        />
      </points>

      {/* graticule (meridians + parallels) */}
      <lineSegments>
        <primitive object={graticuleGeom} attach="geometry" />
        <lineBasicMaterial color={0x3b4b60} transparent opacity={0.55} />
      </lineSegments>

      {/* great-circle route */}
      <line>
        <primitive object={routeGeom} attach="geometry" />
        <lineBasicMaterial color={0xb8296b} transparent opacity={0.95} />
      </line>

      {/* dashed shadow route on the surface */}
      <line>
        <primitive
          object={
            new THREE.BufferGeometry().setFromPoints(
              routePoints.map((p) => p.clone().normalize().multiplyScalar(R * 1.001))
            )
          }
          attach="geometry"
        />
        <lineDashedMaterial color={0xb8296b} dashSize={0.02} gapSize={0.02} opacity={0.35} transparent />
      </line>

      {/* waypoint markers — concentric chart rings */}
      {nodes.map((n, i) => {
        const isActive = i === activeIndex;
        const p = n.clone().multiplyScalar(ARC_LIFT);
        const up = p.clone().normalize();
        const q = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 0, 1),
          up
        );
        return (
          <group key={WAYPOINTS[i].id} position={p} quaternion={q}>
            {/* inner filled */}
            <mesh>
              <circleGeometry args={[isActive ? 0.014 : 0.009, 24]} />
              <meshBasicMaterial color={isActive ? 0xb8296b : 0xe4e7e4} />
            </mesh>
            {/* mid ring */}
            <mesh>
              <ringGeometry args={[0.02, 0.028, 32]} />
              <meshBasicMaterial
                color={isActive ? 0xb8296b : 0xa8b4c4}
                transparent
                opacity={isActive ? 1 : 0.7}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* outer ring — pulses on active */}
            <mesh ref={isActive ? activeMarker : undefined}>
              <ringGeometry args={[0.038, 0.045, 40]} />
              <meshBasicMaterial
                color={isActive ? 0xb8296b : 0x5c6672}
                transparent
                opacity={isActive ? 0.75 : 0.35}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        );
      })}

      {/* plane glyph */}
      <group ref={plane}>
        {planeGeos.map((g, i) => (
          <mesh key={i} geometry={g}>
            <meshStandardMaterial
              color={0xffffff}
              emissive={0xb8296b}
              emissiveIntensity={0.35}
              roughness={0.4}
              metalness={0.2}
            />
          </mesh>
        ))}
        {/* contrail behind the plane */}
        <mesh position={[0, 0, -0.08]}>
          <coneGeometry args={[0.004, 0.12, 8, 1, true]} />
          <meshBasicMaterial color={0xb8296b} transparent opacity={0.35} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}
