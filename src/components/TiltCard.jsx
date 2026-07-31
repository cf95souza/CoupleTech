import React, { useRef, useState } from 'react';

const TiltCard = ({ children, className = '', intensity = 15 }) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('');
  const [shinePosition, setShinePosition] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -intensity;
    const rotateY = ((x - centerX) / centerX) * intensity;

    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
    setShinePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setIsHovering(false);
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={`relative ${className}`}
      style={{
        transform,
        transition: isHovering ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
        transformStyle: 'preserve-3d',
      }}
    >
      {children}

      {/* Shine gradient overlay */}
      <div
        className="absolute inset-0 rounded-xl pointer-events-none z-20 opacity-0 transition-opacity duration-300"
        style={{
          opacity: isHovering ? 0.15 : 0,
          background: `radial-gradient(circle at ${shinePosition.x}% ${shinePosition.y}%, rgba(0,217,255,0.6) 0%, transparent 60%)`,
        }}
      />

      {/* Neon border glow on hover */}
      <div
        className="absolute inset-0 rounded-xl pointer-events-none z-10 opacity-0 transition-opacity duration-500"
        style={{
          opacity: isHovering ? 1 : 0,
          boxShadow: '0 0 20px rgba(0,217,255,0.15), inset 0 0 20px rgba(0,217,255,0.03)',
        }}
      />
    </div>
  );
};

export default TiltCard;
