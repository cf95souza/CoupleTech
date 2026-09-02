import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

const Artifact = () => {
  const outerRef = useRef();
  const innerRef = useRef();

  useFrame((state) => {
    if (!outerRef.current || !innerRef.current) return;
    
    // Base rotation
    outerRef.current.rotation.x += 0.001;
    outerRef.current.rotation.y += 0.002;
    
    innerRef.current.rotation.x -= 0.002;
    innerRef.current.rotation.y -= 0.003;

    // Scroll-linked rotation
    const scrollY = window.scrollY;
    const scrollFactor = scrollY * 0.001;
    
    outerRef.current.rotation.z = scrollFactor;
    innerRef.current.rotation.z = -scrollFactor * 1.5;
    
    // Slight pulsate
    const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.05;
    outerRef.current.scale.setScalar(1 + pulse);
  });

  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1.5}>
      {/* Outer Wireframe Shell */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshBasicMaterial 
          color="#7B2CBF" 
          wireframe={true} 
          transparent={true} 
          opacity={0.15} 
        />
      </mesh>
      
      {/* Inner Core */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.8, 0]} />
        <meshBasicMaterial 
          color="#00F0FF" 
          wireframe={true} 
          transparent={true} 
          opacity={0.4} 
        />
      </mesh>
    </Float>
  );
};

const InteractiveArtifact3D = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center opacity-40">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <Artifact />
      </Canvas>
    </div>
  );
};

export default InteractiveArtifact3D;
