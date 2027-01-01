"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  isMobile: boolean;
  scrollProgress: number;
  xray?: boolean;
}

function ChromeSculpture({ isMobile, scrollProgress, xray = false }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.LineSegments>(null);
  const ringARef = useRef<THREE.Group>(null);
  const ringBRef = useRef<THREE.Group>(null);
  const lightARef = useRef<THREE.PointLight>(null);
  const lightBRef = useRef<THREE.PointLight>(null);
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
        isMobile ? 0.9 : 1.15,
        isMobile ? 0.24 : 0.3,
        isMobile ? 64 : 128,
        isMobile ? 12 : 24,
        2,
        3
      ),
    [isMobile]
  );

  // Store rest positions for desktop Liquid Chrome ripple warp (disabled on mobile for 60 FPS)
  const basePositions = useMemo(() => {
    if (isMobile) return null;
    const pos = knotGeometry.attributes.position;
    return new Float32Array(pos.array);
  }, [isMobile, knotGeometry]);

  const ringAGeometry = useMemo(
    () => new THREE.TorusGeometry(isMobile ? 1.72 : 2.12, 0.018, 16, 128),
    [isMobile]
  );

  const ringBGeometry = useMemo(
    () => new THREE.TorusGeometry(isMobile ? 2.1 : 2.58, 0.012, 16, 128),
    [isMobile]
  );

  const cageGeometry = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(isMobile ? 1.48 : 1.82, 1);
    const edges = new THREE.EdgesGeometry(ico);
    ico.dispose();
    return edges;
  }, [isMobile]);

  const shards = useMemo(
    () =>
      [
        { pos: [-2.5, 1.38, -0.5] as [number, number, number], s: 0.16, c: "#4B8DFF" },
        { pos: [2.72, -1.0, 0.25] as [number, number, number], s: 0.13, c: "#8A5CFF" },
        { pos: [-1.82, -1.65, 0.85] as [number, number, number], s: 0.1, c: "#E4ECFF" },
        { pos: [1.95, 1.72, -1.0] as [number, number, number], s: 0.14, c: "#4B8DFF" },
        { pos: [0.3, 2.35, -1.35] as [number, number, number], s: 0.09, c: "#8A5CFF" },
      ],
    []
  );

  useEffect(() => {
    return () => {
      knotGeometry.dispose();
      ringAGeometry.dispose();
      ringBGeometry.dispose();
      cageGeometry.dispose();
    };
  }, [knotGeometry, ringAGeometry, ringBGeometry, cageGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetRotY =
        pointer.current.x * 0.48 + scrollProgress * Math.PI * 1.25 + t * 0.13;
      const targetRotX = -pointer.current.y * 0.3 + scrollProgress * 0.6;
      const targetScale =
        (isMobile ? 0.84 : 1.02) * (1 - scrollProgress * 0.14);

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
        isMobile ? 0.32 : -0.05 - scrollProgress * 0.68,
        dt * 3.0
      );
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, dt * 3.0)
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.z += dt * 0.15;

      // #2 Liquid Chrome vertex ripple runs on desktop only so mobile stays silky 60 FPS
      if (basePositions) {
        const posAttr = knotGeometry.attributes.position as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const warpAmp =
          0.02 +
          Math.min(
            0.026,
            Math.hypot(pointer.current.x, pointer.current.y) * 0.018
          ) +
          scrollProgress * 0.014;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = basePositions[i];
          const by = basePositions[i + 1];
          const bz = basePositions[i + 2];
          const wave =
            Math.sin(bx * 2.4 + t * 1.8 + pointer.current.x * 1.8) *
            Math.cos(by * 2.1 - t * 1.4 + pointer.current.y * 1.8);
          const factor = 1 + wave * warpAmp;
          arr[i] = bx * factor;
          arr[i + 1] = by * factor;
          arr[i + 2] = bz * factor;
        }
        posAttr.needsUpdate = true;
      }
    }

    if (cageRef.current) {
      cageRef.current.rotation.y = -t * 0.09;
      cageRef.current.rotation.x = Math.sin(t * 0.25) * 0.16;
    }

    if (ringARef.current) {
      ringARef.current.rotation.x = Math.PI * 0.38 + Math.sin(t * 0.38) * 0.2;
      ringARef.current.rotation.y = t * 0.26;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x = -Math.PI * 0.32 + Math.cos(t * 0.32) * 0.18;
      ringBRef.current.rotation.z = -t * 0.2;
    }

    // Smooth atmospheric rim light oscillation
    if (lightARef.current) {
      lightARef.current.position.x = -4.2 + Math.sin(t * 0.45) * 1.4;
      lightARef.current.position.y = 2.0 + Math.cos(t * 0.35) * 0.9;
    }
    if (lightBRef.current) {
      lightBRef.current.position.x = 4.2 + Math.cos(t * 0.4) * 1.4;
      lightBRef.current.position.y = -2.0 + Math.sin(t * 0.3) * 0.9;
    }

    // Subtle pointer-reactive camera parallax
    const camTargetX = pointer.current.x * 0.45;
    const camTargetY = pointer.current.y * 0.28;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camTargetX, dt * 2.2);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camTargetY, dt * 2.2);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <pointLight
        ref={lightARef}
        position={[-4, 2, 3]}
        intensity={22}
        color="#4B8DFF"
        distance={16}
        decay={2}
      />
      <pointLight
        ref={lightBRef}
        position={[4, -2, 2]}
        intensity={20}
        color="#8A5CFF"
        distance={16}
        decay={2}
      />

      <Float speed={1.55} rotationIntensity={0.18} floatIntensity={0.42}>
        <group
          ref={groupRef}
          position={[isMobile ? 0 : 1.25, isMobile ? 0.32 : -0.05, 0]}
          scale={isMobile ? 0.84 : 1.02}
        >
      {/* Main sculpted liquid chrome torus knot (lightweight material on mobile) */}
          <mesh ref={coreRef} geometry={knotGeometry}>
            {isMobile ? (
              <meshStandardMaterial
                color={xray ? "#4B8DFF" : "#d9e2f5"}
                emissive={xray ? "#4B8DFF" : "#182848"}
                emissiveIntensity={xray ? 0.55 : 0.22}
                metalness={0.92}
                roughness={0.18}
                wireframe={xray}
              />
            ) : (
              <meshPhysicalMaterial
                color={xray ? "#4B8DFF" : "#dfe6f5"}
                emissive={xray ? "#4B8DFF" : "#000000"}
                emissiveIntensity={xray ? 0.55 : 0}
                metalness={0.97}
                roughness={0.1}
                clearcoat={1}
                clearcoatRoughness={0.06}
                iridescence={0.78}
                iridescenceIOR={1.4}
                envMapIntensity={1.6}
                wireframe={xray}
              />
            )}
          </mesh>

          {/* Subtle faceted outer halo cage */}
          <lineSegments ref={cageRef} geometry={cageGeometry}>
            <lineBasicMaterial
              color="#4B8DFF"
              transparent
              opacity={0.18}
              depthWrite={false}
            />
          </lineSegments>

          {/* Inner glowing plasma wireframe core */}
          <mesh>
            <icosahedronGeometry args={[isMobile ? 0.34 : 0.44, 2]} />
            <meshStandardMaterial
              color="#4B8DFF"
              emissive="#4B8DFF"
              emissiveIntensity={1.85}
              roughness={0.2}
              metalness={0.4}
              wireframe
            />
          </mesh>

          {/* Orbital Ring A + glowing node marker */}
          <group ref={ringARef}>
            <mesh geometry={ringAGeometry}>
              <meshStandardMaterial
                color="#9bc0ff"
                emissive="#4B8DFF"
                emissiveIntensity={0.58}
                metalness={0.94}
                roughness={0.18}
              />
            </mesh>
            <mesh position={[isMobile ? 1.72 : 2.12, 0, 0]}>
              <sphereGeometry args={[0.055, 16, 16]} />
              <meshBasicMaterial color="#9CC7FF" />
            </mesh>
          </group>

          {/* Orbital Ring B + glowing node marker */}
          <group ref={ringBRef}>
            <mesh geometry={ringBGeometry}>
              <meshStandardMaterial
                color="#c9b4ff"
                emissive="#8A5CFF"
                emissiveIntensity={0.52}
                metalness={0.92}
                roughness={0.22}
              />
            </mesh>
            <mesh position={[isMobile ? -2.1 : -2.58, 0, 0]}>
              <sphereGeometry args={[0.048, 16, 16]} />
              <meshBasicMaterial color="#C8B0FF" />
            </mesh>
          </group>

          {/* Floating metallic accent shards */}
          {shards.map((shard, idx) => (
            <Float
              key={idx}
              speed={1.7 + idx * 0.28}
              rotationIntensity={1.2}
              floatIntensity={0.55}
            >
              <mesh position={shard.pos} scale={shard.s}>
                <octahedronGeometry args={[1, 0]} />
                <meshPhysicalMaterial
                  color={shard.c}
                  emissive={shard.c}
                  emissiveIntensity={0.5}
                  metalness={0.9}
                  roughness={0.14}
                  clearcoat={1}
                />
              </mesh>
            </Float>
          ))}
        </group>
      </Float>
    </>
  );
}

function ParticleLayer({
  count,
  radiusMin,
  radiusMax,
  size,
  speed,
  opacity,
  seedOffset = 0,
}: {
  count: number;
  radiusMin: number;
  radiusMax: number;
  size: number;
  speed: number;
  opacity: number;
  seedOffset?: number;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const blue = new THREE.Color("#4B8DFF");
    const violet = new THREE.Color("#8A5CFF");
    const white = new THREE.Color("#EEF3FF");

    for (let i = 0; i < count; i++) {
      const seed = i + 1 + seedOffset;
      const frac = (n: number) => ((Math.sin(n) * 43758.5453) % 1 + 1) % 1;
      const r = radiusMin + frac(seed * 12.9898) * (radiusMax - radiusMin);
      const theta = frac(seed * 78.233) * Math.PI * 2;
      const phi = Math.acos(2 * frac(seed * 45.164) - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = r * Math.cos(phi) - 1.4;

      const mixColor = i % 3 === 0 ? blue : i % 3 === 1 ? violet : white;
      col[i * 3] = mixColor.r;
      col[i * 3 + 1] = mixColor.g;
      col[i * 3 + 2] = mixColor.b;
    }

    return { positions: pos, colors: col };
  }, [count, radiusMin, radiusMax, seedOffset]);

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
      pointsRef.current.rotation.y += dt * speed;
      pointsRef.current.rotation.x =
        Math.sin(state.clock.getElapsedTime() * 0.12) * 0.06;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={size}
        vertexColors
        transparent
        opacity={opacity}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HeroScene({
  isMobile,
  scrollProgress,
  xray = false,
}: SceneProps) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.2] : [1, 1.75]}
      camera={{ position: [0, 0, isMobile ? 6.8 : 6.0], fov: 42 }}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: isMobile ? "low-power" : "high-performance",
      }}
      aria-hidden="true"
    >
      <fog attach="fog" args={["#050505", 7.2, 18]} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[5, 6, 4]} intensity={2.0} color="#eef4ff" />

      {/* Procedural studio HDR environment for crisp chrome reflections */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="ring"
          intensity={2.8}
          position={[0, 8, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={12}
          color="#a8c9ff"
        />
        <Lightformer
          form="rect"
          intensity={3.4}
          position={[-8, 2, 4]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[10, 6, 1]}
          color="#4B8DFF"
        />
        <Lightformer
          form="rect"
          intensity={3.0}
          position={[8, -2, 4]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[10, 6, 1]}
          color="#8A5CFF"
        />
        <Lightformer
          form="circle"
          intensity={2.4}
          position={[0, -6, 6]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={8}
          color="#ffffff"
        />
      </Environment>

      <ChromeSculpture
        isMobile={isMobile}
        scrollProgress={scrollProgress}
        xray={xray}
      />

      {/* Near crisp electric sparks */}
      <ParticleLayer
        count={isMobile ? 42 : 180}
        radiusMin={2.9}
        radiusMax={6.2}
        size={0.042}
        speed={0.036}
        opacity={0.85}
      />
      {/* Deep atmospheric dust (desktop only) */}
      {!isMobile && (
        <ParticleLayer
          count={160}
          radiusMin={5.8}
          radiusMax={11.2}
          size={0.025}
          speed={-0.018}
          opacity={0.45}
          seedOffset={400}
        />
      )}
    </Canvas>
  );
}
