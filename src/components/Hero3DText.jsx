import { Canvas, useFrame } from '@react-three/fiber';
import { MeshTransmissionMaterial, Float, Environment } from '@react-three/drei';
import { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';

function AbstractGlassShape() {
  const meshRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      const targetX = mouse.current.y * 0.4 + state.clock.getElapsedTime() * 0.1;
      const targetY = mouse.current.x * 0.4 + state.clock.getElapsedTime() * 0.15;
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetX, 0.05);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetY, 0.05);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={1.8}>
        {/* Reduced polygon count: 100,14 vs 128,16 — 25% fewer verts, no visible diff */}
        <torusKnotGeometry args={[1, 0.28, 100, 14]} />
        <MeshTransmissionMaterial
          backside
          samples={3}
          resolution={256}
          thickness={0.6}
          roughness={0.08}
          transmission={1}
          ior={1.4}
          chromaticAberration={0.06}
          anisotropy={0.2}
          distortion={0.12}
          distortionScale={0.3}
          temporalDistortion={0.05}
          clearcoat={1}
          clearcoatRoughness={0.1}
          color="#3B82F6"
        />
      </mesh>
    </Float>
  );
}

export default function Hero3D() {
  const containerRef = useRef(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        opacity: 0.8
      }}
    >
      <Canvas
        frameloop={isInView ? 'always' : 'never'}
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
        flat
        gl={{ antialias: false, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} color="#06B6D4" />
        <directionalLight position={[-10, -10, -10]} intensity={0.5} color="#3B82F6" />
        <Environment preset="city" />
        <AbstractGlassShape />
      </Canvas>
    </div>
  );
}

