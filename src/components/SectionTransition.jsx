import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const SectionTransition = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(".pulse-node-1", 
      { top: "-10%" },
      { top: "110%", duration: 2.5, repeat: -1, ease: "none" }
    );
    
    gsap.fromTo(".pulse-node-2", 
      { top: "-10%" },
      { top: "110%", duration: 3, repeat: -1, ease: "none", delay: 1 }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative w-full h-32 overflow-hidden bg-secondary flex items-center justify-center">
      {/* Data stream vertical line */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-primary/80 to-transparent" />
      
      {/* Pulse nodes moving through the line */}
      <div 
        className="pulse-node-1 absolute left-1/2 -translate-x-1/2 w-1.5 h-6 bg-primary shadow-[0_0_15px_rgba(0,217,255,1)] rounded-full"
      />

      <div 
        className="pulse-node-2 absolute left-1/2 -translate-x-1/2 w-1 h-3 bg-accent shadow-[0_0_10px_rgba(139,92,246,1)] rounded-full"
      />
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />
      
      {/* Center glowing node */}
      <div className="w-4 h-4 bg-secondary border border-primary/50 rounded-full z-10 flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-primary/80 rounded-full animate-pulse" />
      </div>
    </div>
  );
};

export default SectionTransition;
