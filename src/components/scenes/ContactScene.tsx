"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

function ContactSculpture({ xray = false }: { xray?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const ringGeo = useMemo(() => new THREE.TorusGeometry(2.15, 0.045, 24, 128), []);
  const innerRingGeo = useMemo(
    () => new THREE.TorusGeometry(1.55, 0.02, 16, 96),
    []
  );

  useEffect(() => {
    return () => {
      ringGeo.dispose();
      innerRingGeo.dispose();
    };
  }, [ringGeo, innerRingGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        t * 0.16 + pointer.current.x * 0.35,
        dt * 2.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        Math.sin(t * 0.22) * 0.22 - pointer.current.y * 0.22,
        dt * 2.5
      );
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.35}>
      <group ref={groupRef}>
        <mesh geometry={ringGeo}>
          <meshPhysicalMaterial
            color={xray ? "#4B8DFF" : "#d8e0f2"}
            emissive={xray ? "#4B8DFF" : "#000000"}
            emissiveIntensity={xray ? 0.5 : 0}
            metalness={0.96}
            roughness={0.14}
            clearcoat={1}
            iridescence={0.65}
            envMapIntensity={1.4}
            wireframe={xray}
          />
        </mesh>
        <mesh geometry={innerRingGeo} rotation={[Math.PI / 2.4, 0.3, 0]}>
          <meshStandardMaterial
            color="#8A5CFF"
            emissive="#8A5CFF"
            emissiveIntensity={0.65}
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.72, 0]} />
          <meshPhysicalMaterial
            color="#4B8DFF"
            emissive="#4B8DFF"
            emissiveIntensity={0.38}
            metalness={0.92}
            roughness={0.12}
            clearcoat={1}
            wireframe
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function ContactScene({ xray = false }: { xray?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.8], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.25} />
      <pointLight position={[-3, 2, 3]} intensity={16} color="#4B8DFF" distance={14} decay={2} />
      <pointLight position={[3, -2, 2]} intensity={16} color="#8A5CFF" distance={14} decay={2} />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="ring"
          intensity={2.4}
          position={[0, 6, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={10}
          color="#a8c9ff"
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          position={[-6, 0, 3]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[8, 5, 1]}
          color="#8A5CFF"
        />
      </Environment>
      <ContactSculpture xray={xray} />
    </Canvas>
  );
}
