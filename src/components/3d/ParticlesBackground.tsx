'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function ParticleSphere() {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate random positions and colors for 2,500 particles
  const [positions, colors] = useMemo(() => {
    const count = 1500;
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);

    const primaryColor = new THREE.Color('#3b82f6'); // Electric Blue
    const accentColor = new THREE.Color('#38bdf8');  // Cyan Accent
    const baseColor = new THREE.Color('#1e293b');    // Deep Muted blue

    for (let i = 0; i < count; i++) {
      // Spherical distribution
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      
      // Radius of sphere
      const r = 4.0 + Math.random() * 3.5; 

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      // Color interpolation for chromatic depth
      let mixedColor = baseColor;
      const rand = Math.random();
      if (rand > 0.7) {
        mixedColor = primaryColor.clone().lerp(accentColor, Math.random());
      } else if (rand > 0.4) {
        mixedColor = baseColor.clone().lerp(primaryColor, Math.random());
      }

      cols[i * 3] = mixedColor.r;
      cols[i * 3 + 1] = mixedColor.g;
      cols[i * 3 + 2] = mixedColor.b;
    }

    return [pos, cols];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;

    // Slow automatic rotation
    pointsRef.current.rotation.y += 0.0008;
    pointsRef.current.rotation.x += 0.0003;

    // Interactive mouse rotation (smooth lag interpolation)
    const targetX = state.pointer.x * 0.25;
    const targetY = -state.pointer.y * 0.25;

    pointsRef.current.rotation.y += (targetX - pointsRef.current.rotation.y) * 0.05;
    pointsRef.current.rotation.x += (targetY - pointsRef.current.rotation.x) * 0.05;

    // Breathing scale oscillation (sine wave)
    const time = state.clock.getElapsedTime();
    pointsRef.current.scale.setScalar(1.0 + Math.sin(time * 0.5) * 0.03);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        sizeAttenuation={true}
        vertexColors={true}
        transparent={true}
        opacity={0.65}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function ParticlesBackground() {
  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none bg-[#050816] overflow-hidden">
      {/* Aurora backdrop blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-primary/10 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-accent/5 rounded-full filter blur-[120px] pointer-events-none" />

      {/* R3F Canvas */}
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.5} />
        <ParticleSphere />
      </Canvas>
    </div>
  );
}
