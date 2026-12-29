"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  isMobile: boolean;
  scrollProgress: number;
}

function ChromeSculpture({ isMobile, scrollProgress }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { camera } = useThree();

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const knotGeometry = useMemo(
    () =>
      new THREE.TorusKnotGeometry(
        isMobile ? 0.92 : 1.12,
        isMobile ? 0.27 : 0.32,
        isMobile ? 128 : 196,
        isMobile ? 24 : 36,
        2,
        3
      ),
    [isMobile]
  );

  const ringAGeometry = useMemo(
    () => new THREE.TorusGeometry(isMobile ? 1.68 : 2.05, 0.016, 16, 128),
    [isMobile]
  );

  const ringBGeometry = useMemo(
    () => new THREE.TorusGeometry(isMobile ? 2.05 : 2.52, 0.011, 16, 128),
    [isMobile]
  );

  const shards = useMemo(
    () =>
      [
        { pos: [-2.4, 1.35, -0.6] as [number, number, number], s: 0.16, c: "#4B8DFF" },
        { pos: [2.65, -0.95, 0.2] as [number, number, number], s: 0.13, c: "#8A5CFF" },
        { pos: [-1.75, -1.6, 0.9] as [number, number, number], s: 0.11, c: "#C7D8FF" },
        { pos: [1.9, 1.65, -1.1] as [number, number, number], s: 0.14, c: "#4B8DFF" },
      ],
    []
  );

  useEffect(() => {
    return () => {
      knotGeometry.dispose();
      ringAGeometry.dispose();
      ringBGeometry.dispose();
    };
  }, [knotGeometry, ringAGeometry, ringBGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetRotY = pointer.current.x * 0.42 + scrollProgress * Math.PI * 1.15 + t * 0.12;
      const targetRotX = -pointer.current.y * 0.26 + scrollProgress * 0.55;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 3.0
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 3.0
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        isMobile ? 0.35 : -0.05 - scrollProgress * 0.5,
        dt * 3.0
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.z += dt * 0.14;
    }
    if (ringARef.current) {
      ringARef.current.rotation.x = Math.PI * 0.38 + Math.sin(t * 0.4) * 0.18;
      ringARef.current.rotation.y = t * 0.22;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x = -Math.PI * 0.32 + Math.cos(t * 0.35) * 0.16;
      ringBRef.current.rotation.z = -t * 0.18;
    }

    // Subtle camera parallax
    const camTargetX = pointer.current.x * 0.38;
    const camTargetY = pointer.current.y * 0.22;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camTargetX, dt * 2.2);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camTargetY, dt * 2.2);
    camera.lookAt(0, 0, 0);
  });

  return (
    <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.45}>
      <group
        ref={groupRef}
        position={[isMobile ? 0 : 1.15, isMobile ? 0.35 : -0.05, 0]}
        scale={isMobile ? 0.82 : 1.0}
      >
        {/* Main sculpted chrome torus knot */}
        <mesh ref={coreRef} geometry={knotGeometry} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#d8deeb"
            metalness={0.96}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.65}
            iridescenceIOR={1.35}
            envMapIntensity={1.45}
          />
        </mesh>

        {/* Inner glowing plasma core */}
        <mesh>
          <icosahedronGeometry args={[isMobile ? 0.34 : 0.42, 2]} />
          <meshStandardMaterial
            color="#4B8DFF"
            emissive="#4B8DFF"
            emissiveIntensity={1.7}
            roughness={0.2}
            metalness={0.4}
            wireframe
          />
        </mesh>

        {/* Orbital Ring A */}
        <mesh ref={ringARef} geometry={ringAGeometry}>
          <meshStandardMaterial
            color="#8ab4ff"
            emissive="#4B8DFF"
            emissiveIntensity={0.55}
            metalness={0.92}
            roughness={0.2}
          />
        </mesh>

        {/* Orbital Ring B */}
        <mesh ref={ringBRef} geometry={ringBGeometry}>
          <meshStandardMaterial
            color="#bfa6ff"
            emissive="#8A5CFF"
            emissiveIntensity={0.48}
            metalness={0.9}
            roughness={0.24}
          />
        </mesh>

        {/* Floating accent shards */}
        {shards.map((shard, idx) => (
          <Float
            key={idx}
            speed={1.8 + idx * 0.3}
            rotationIntensity={1.2}
            floatIntensity={0.6}
          >
            <mesh position={shard.pos} scale={shard.s}>
              <octahedronGeometry args={[1, 0]} />
              <meshPhysicalMaterial
                color={shard.c}
                emissive={shard.c}
                emissiveIntensity={0.45}
                metalness={0.88}
                roughness={0.15}
                clearcoat={1}
              />
            </mesh>
          </Float>
        ))}
      </group>
    </Float>
  );
}

function ParticleField({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const blue = new THREE.Color("#4B8DFF");
    const violet = new THREE.Color("#8A5CFF");
    const white = new THREE.Color("#E5ECFF");

    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random spread for crisp hydration & zero flicker
      const seed = i + 1;
      const r = 3.2 + ((Math.sin(seed * 12.9898) * 43758.5453) % 1 + 1) % 1 * 6.8;
      const theta = (((Math.sin(seed * 78.233) * 43758.5453) % 1 + 1) % 1) * Math.PI * 2;
      const phi = Math.acos(
        2 * (((Math.sin(seed * 45.164) * 43758.5453) % 1 + 1) % 1) - 1
      );

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = r * Math.cos(phi) - 1.5;

      const mixColor = i % 3 === 0 ? blue : i % 3 === 1 ? violet : white;
      col[i * 3] = mixColor.r;
      col[i * 3 + 1] = mixColor.g;
      col[i * 3 + 2] = mixColor.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, [positions, colors]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (pointsRef.current) {
      pointsRef.current.rotation.y += dt * 0.032;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.06;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HeroScene({ isMobile, scrollProgress }: SceneProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.4] : [1, 2]}
      camera={{ position: [0, 0, isMobile ? 6.8 : 6.0], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      aria-hidden="true"
    >
      <fog attach="fog" args={["#050505", 7, 17]} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[5, 6, 4]} intensity={1.8} color="#eef3ff" />
      <pointLight position={[-4, 2, 3]} intensity={18} color="#4B8DFF" distance={14} decay={2} />
      <pointLight position={[4, -2, 2]} intensity={16} color="#8A5CFF" distance={14} decay={2} />

      {/* Procedural studio HDR environment for crisp chrome reflections */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="ring"
          intensity={2.4}
          position={[0, 8, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={12}
          color="#a8c9ff"
        />
        <Lightformer
          form="rect"
          intensity={3.0}
          position={[-8, 2, 4]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[10, 6, 1]}
          color="#4B8DFF"
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          position={[8, -2, 4]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[10, 6, 1]}
          color="#8A5CFF"
        />
        <Lightformer
          form="circle"
          intensity={2.2}
          position={[0, -6, 6]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={8}
          color="#f5f5f5"
        />
      </Environment>

      <ChromeSculpture isMobile={isMobile} scrollProgress={scrollProgress} />
      <ParticleField count={isMobile ? 160 : 380} />
    </Canvas>
  );
}
