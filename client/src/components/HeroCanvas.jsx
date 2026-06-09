import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Preload, Float, Environment, ContactShadows, Stars } from '@react-three/drei';
import * as THREE from 'three';
import useMousePosition from '../hooks/useMousePosition';

// A stylized laptop geometry since we don't have an external GLTF model loaded
const LaptopModel = () => {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t / 4) / 4;
    groupRef.current.rotation.z = Math.sin(t / 4) / 8;
    groupRef.current.position.y = Math.sin(t / 1.5) / 10;
  });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* Base */}
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[3.2, 0.1, 2.2]} />
        <meshStandardMaterial color="#2a2a4a" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Keyboard area */}
      <mesh position={[0, 0.01, 0.2]}>
        <boxGeometry args={[2.8, 0.01, 1.2]} />
        <meshStandardMaterial color="#151525" />
      </mesh>
      
      {/* Trackpad */}
      <mesh position={[0, 0.01, 0.9]}>
        <boxGeometry args={[0.8, 0.01, 0.5]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>

      {/* Screen Lid */}
      <group position={[0, 0, -1.1]} rotation={[0.3, 0, 0]}>
        {/* Back of lid */}
        <mesh position={[0, 1.1, -0.05]}>
          <boxGeometry args={[3.2, 2.2, 0.1]} />
          <meshStandardMaterial color="#2a2a4a" metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* Screen */}
        <mesh position={[0, 1.1, 0.01]}>
          <boxGeometry args={[3.0, 2.0, 0.01]} />
          <meshBasicMaterial color="#0a0a0f" />
        </mesh>
        
        {/* Glowing code lines on screen */}
        <mesh position={[-1.2, 1.8, 0.02]}>
          <planeGeometry args={[0.8, 0.05]} />
          <meshBasicMaterial color="#6366f1" />
        </mesh>
        <mesh position={[-1.0, 1.6, 0.02]}>
          <planeGeometry args={[1.2, 0.05]} />
          <meshBasicMaterial color="#a855f7" />
        </mesh>
        <mesh position={[-1.1, 1.4, 0.02]}>
          <planeGeometry args={[1.0, 0.05]} />
          <meshBasicMaterial color="#00d4ff" />
        </mesh>
      </group>
    </group>
  );
};

// Tech Icons orbiting the laptop
const TechIcon = ({ color, radius, speed, offset, size, iconText }) => {
  const ref = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.position.x = Math.sin(t * speed + offset) * radius;
    ref.current.position.z = Math.cos(t * speed + offset) * radius;
    ref.current.position.y = Math.sin(t * speed * 2 + offset) * 0.5;
    
    // Always face camera
    ref.current.lookAt(0, 0, 5);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} wireframe />
    </mesh>
  );
};

// Particles wrapping the scene
const ParticleField = () => {
  const particlesCount = 250;
  const mouse = useMousePosition();
  
  const positions = useMemo(() => {
    const pos = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
    }
    return pos;
  }, []);

  const ref = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.04;
    ref.current.rotation.x = Math.sin(t * 0.02) * 0.08;
    
    // Add subtle drift responding to mouse coordinates
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, mouse.normalizedX * 0.5, 0.05);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, mouse.normalizedY * 0.5, 0.05);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#818cf8" transparent opacity={0.65} sizeAttenuation />
    </points>
  );
};

const Scene = () => {
  const mouse = useMousePosition();
  const cameraGroup = useRef();

  // Subtle camera movement based on mouse
  useFrame(() => {
    if (cameraGroup.current) {
      cameraGroup.current.position.x = THREE.MathUtils.lerp(cameraGroup.current.position.x, mouse.normalizedX * 1.5, 0.05);
      cameraGroup.current.position.y = THREE.MathUtils.lerp(cameraGroup.current.position.y, mouse.normalizedY * 1.5, 0.05);
    }
  });

  return (
    <group ref={cameraGroup}>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <LaptopModel />
      </Float>

      {/* Orbiting Tech Nodes */}
      <TechIcon color="#61dafb" radius={2.5} speed={0.4} offset={0} size={0.15} /> {/* React */}
      <TechIcon color="#68a063" radius={3.0} speed={0.3} offset={Math.PI / 2} size={0.2} /> {/* Node */}
      <TechIcon color="#4db33d" radius={2.8} speed={0.5} offset={Math.PI} size={0.12} /> {/* Mongo */}
      <TechIcon color="#00d4ff" radius={3.5} speed={0.2} offset={(Math.PI * 3) / 2} size={0.18} /> {/* Tailwind */}

      <ParticleField />
      
      {/* Backdrop stars for depth */}
      <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      
      {/* Ground shadow */}
      <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} far={4} />
      
      <Environment preset="city" />
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#818cf8" />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#a855f7" />
    </group>
  );
};

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 2]} // Optimize for performance vs quality
      gl={{ antialias: false, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
