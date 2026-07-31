import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { usePerformance } from '../hooks/usePerformance';

// Lazy loading the heavy 3D particle field
const ParticleField = React.lazy(() => import('./ParticleField'));

const GenerativeBackground = () => {
  const { isLowEnd } = usePerformance();

  return (
    <div className="absolute inset-0 overflow-hidden w-full h-full pointer-events-none -z-10">
      {/* Fallback & Camada base */}
      <div className="absolute inset-0 bg-cyber-grid opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/80 via-transparent to-secondary/80 z-10" />
      
      {/* WebGL Layer apenas se não for mobile/device fraco */}
      {!isLowEnd && (
        <Canvas 
          camera={{ position: [0, 0, 5], fov: 60 }} 
          dpr={[1, 1.5]} // Limitar DPR para performance
          gl={{ antialias: false, powerPreference: 'high-performance' }}
          className="absolute inset-0"
        >
          <Suspense fallback={null}>
            <ParticleField count={2000} />
            <ambientLight intensity={0.5} />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
};

export default GenerativeBackground;
