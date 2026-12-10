
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';

function LiquidSculpture() {
  const group = useRef<THREE.Group | null>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (!group.current) return;

    pointer.current.x = THREE.MathUtils.lerp(
      pointer.current.x,
      state.pointer.x * 0.18,
      2 * delta
    );

    pointer.current.y = THREE.MathUtils.lerp(
      pointer.current.y,
      state.pointer.y * 0.12,
      2 * delta
    );

    group.current.rotation.y += delta * 0.075;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      pointer.current.y,
      1.4 * delta
    );

    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      -pointer.current.x * 0.25,
      1.4 * delta
    );
  });

  return (
    <group ref={group}>
      <Float speed={1.05} rotationIntensity={0.12} floatIntensity={0.22}>
        {/* Main liquid sculpture */}
        <mesh castShadow>
          <torusKnotGeometry args={[1.08, 0.34, 260, 48, 2, 5]} />
          <meshPhysicalMaterial
            color="#f4fbff"
            metalness={0.42}
            roughness={0.09}
            transmission={0.28}
            thickness={1.8}
            ior={1.42}
            iridescence={1}
            iridescenceIOR={1.5}
            iridescenceThicknessRange={[120, 650]}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={2.2}
          />
        </mesh>

        {/* Outer chrome ring */}
        <mesh rotation={[0.85, 0.2, 0.4]} scale={0.82}>
          <torusGeometry args={[1.3, 0.105, 32, 180]} />
          <meshPhysicalMaterial
            color="#5B91A3"
            metalness={0.82}
            roughness={0.13}
            clearcoat={1}
            iridescence={0.75}
          />
        </mesh>

        {/* Inner mint ring */}
        <mesh rotation={[1.15, 0.8, 0.1]} scale={0.94}>
          <torusGeometry args={[1.42, 0.055, 24, 180]} />
          <meshPhysicalMaterial
            color="#CFEAE0"
            metalness={0.68}
            roughness={0.1}
            clearcoat={1}
          />
        </mesh>

        {/* Central dark core */}
        <mesh position={[0, 0, 0.08]} scale={0.48}>
          <icosahedronGeometry args={[1, 5]} />
          <meshPhysicalMaterial
            color="#2F4A63"
            metalness={0.86}
            roughness={0.12}
            clearcoat={1}
          />
        </mesh>
      </Float>

      {/* Floating particles */}
      <Float speed={1.4} rotationIntensity={0.45} floatIntensity={0.55}>
        {Array.from({ length: 7 }, (_, index) => {
          const angle = (index / 7) * Math.PI * 2;

          return (
            <mesh
              key={index}
              position={[
                Math.cos(angle) * 1.58,
                Math.sin(angle) * 1.12,
                -0.35 + (index % 2) * 0.22,
              ]}
              scale={0.055 + (index % 3) * 0.018}
            >
              <icosahedronGeometry args={[1, 2]} />
              <meshStandardMaterial
                color={index % 2 ? '#5B91A3' : '#CFEAE0'}
                metalness={0.35}
                roughness={0.25}
              />
            </mesh>
          );
        })}
      </Float>
    </group>
  );
}

function SceneContents() {
  return (
    <>
      {/* Ambient illumination */}
      <ambientLight intensity={1.35} />

      {/* Main studio lights */}
      <directionalLight
        position={[4, 5, 5]}
        intensity={2.7}
        color="#ffffff"
      />

      <directionalLight
        position={[-4, 2, 3]}
        intensity={2.2}
        color="#CFEAE0"
      />

      <directionalLight
        position={[0, -3, 4]}
        intensity={1.8}
        color="#ffffff"
      />

      {/* Colored reflections */}
      <pointLight
        position={[-3, 1, 3]}
        intensity={30}
        color="#5B91A3"
      />

      <pointLight
        position={[3, -2, 2]}
        intensity={24}
        color="#ff9aa9"
      />

      <pointLight
        position={[0, 3, -2]}
        intensity={20}
        color="#CFEAE0"
      />
      <pointLight
        position={[2, 2, 4]}
        intensity={18}
        color="#ff6b9d"
      />

      <LiquidSculpture />

      <ContactShadows
        position={[0, -1.7, 0]}
        opacity={0.18}
        scale={5.5}
        blur={3}
        far={4}
      />
    </>
  );
}

export default function HeroScene() {
  return (
    <div
      className="hero-canvas"
      aria-label="Interactive iridescent three-dimensional Taskora sculpture"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.3], fov: 39 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <SceneContents />
      </Canvas>
    </div>
  );
}
