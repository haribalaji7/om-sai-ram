import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, Text3D, Float, Environment } from '@react-three/drei';

function BuddyText() {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.15;
      meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.05;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={2}>
      <Center>
        <Text3D
          ref={meshRef}
          font="https://unpkg.com/three@0.150.0/examples/fonts/droid/droid_sans_bold.typeface.json"
          size={2.5}
          height={0.4}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.06}
          bevelSize={0.04}
          bevelOffset={0}
          bevelSegments={5}
        >
          Buddy
          <meshStandardMaterial 
            color="#b45a2e" 
            roughness={0.15} 
            metalness={0.85} 
          />
        </Text3D>
      </Center>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, opacity: 0.8, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Canvas camera={{ position: [0, 0, 9] }}>
        <Suspense fallback={null}>
          <ambientLight intensity={1.2} />
          <directionalLight position={[10, 10, 10]} intensity={2.5} />
          <spotLight position={[-10, 10, 10]} intensity={1.5} color="#ece5dc" />
          <BuddyText />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
