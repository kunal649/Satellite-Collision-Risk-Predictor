import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { BufferGeometry, Vector3 } from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const DISPLAY = 4.2;

function Controls() {
  const { camera, gl } = useThree();
  const controls = useRef(null);
  useEffect(() => {
    const next = new OrbitControls(camera, gl.domElement);
    next.enableDamping = true;
    next.target.set(0, 0, 0);
    controls.current = next;
    return () => next.dispose();
  }, [camera, gl]);
  useFrame(() => controls.current?.update());
  return null;
}

function Segment({ from, to, color }) {
  const geometry = useMemo(() => {
    return new BufferGeometry().setFromPoints([
      new Vector3(...from),
      new Vector3(...to),
    ]);
  }, [from, to]);
  return (
    <line geometry={geometry}>
      <lineBasicMaterial color={color} />
    </line>
  );
}

function Ring() {
  const geometry = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 96; i += 1) {
      const angle = (i / 96) * Math.PI * 2;
      points.push(new Vector3(Math.cos(angle) * 3.2, 0, Math.sin(angle) * 3.2));
    }
    return new BufferGeometry().setFromPoints(points);
  }, []);
  return (
    <line geometry={geometry}>
      <lineBasicMaterial color="#cfcdc4" />
    </line>
  );
}

function Encounter({ event }) {
  const raw = [event.r, event.n, event.t];
  const meters = Math.hypot(event.r, event.t, event.n) || 1;
  const fit = DISPLAY / meters;
  const chaser = raw.map((value) => value * fit);
  const speed = Math.hypot(event.vr, event.vt, event.vn) || 1;
  const tip = [
    chaser[0] + (event.vr / speed) * 2.2,
    chaser[1] + (event.vn / speed) * 2.2,
    chaser[2] + (event.vt / speed) * 2.2,
  ];
  const color = event.prediction === "HIGH RISK" ? "#cf2d56" : "#1f8a65";

  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshStandardMaterial color="#26251e" />
      </mesh>
      <mesh position={chaser}>
        <sphereGeometry args={[0.36, 32, 32]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={chaser}>
        <sphereGeometry args={[0.72, 24, 24]} />
        <meshStandardMaterial color={color} transparent opacity={0.16} />
      </mesh>
      <Segment from={[0, 0, 0]} to={chaser} color="#807d72" />
      <Segment from={chaser} to={tip} color={color} />
      <Segment from={[-6, 0, 0]} to={[6, 0, 0]} color="#a09c92" />
      <Segment from={[0, -6, 0]} to={[0, 6, 0]} color="#a09c92" />
      <Segment from={[0, 0, -6]} to={[0, 0, 6]} color="#a09c92" />
      <Ring />
    </group>
  );
}

export function EncounterScene({ event }) {
  return (
    <Canvas camera={{ position: [6.2, 4.4, 6.2], fov: 45 }} dpr={[1, 2]}>
      <color attach="background" args={["#fafaf7"]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[6, 8, 4]} intensity={1.05} />
      <Encounter event={event} />
      <Controls />
    </Canvas>
  );
}
