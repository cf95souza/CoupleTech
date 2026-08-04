import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const cursorRef = useRef(null);
  const mainSquareRef = useRef(null);
  const outerGlowRef = useRef(null);
  const xTo = useRef();
  const yTo = useRef();

  useGSAP(() => {
    gsap.set(cursorRef.current, { x: window.innerWidth / 2, y: window.innerHeight / 2 });
    xTo.current = gsap.quickTo(cursorRef.current, "x", { duration: 0.4, ease: "power3" });
    yTo.current = gsap.quickTo(cursorRef.current, "y", { duration: 0.4, ease: "power3" });
  }, { scope: cursorRef });

  useGSAP(() => {
    if (isHovering) {
      gsap.to(mainSquareRef.current, { rotate: 45, scale: 1.5, borderColor: 'rgba(0, 217, 255, 1)', duration: 0.3 });
      gsap.to(outerGlowRef.current, { opacity: 0.2, scale: 1, duration: 0.3 });
    } else {
      gsap.to(mainSquareRef.current, { rotate: 0, scale: 1, borderColor: 'rgba(0, 217, 255, 0.5)', duration: 0.3 });
      gsap.to(outerGlowRef.current, { opacity: 0, scale: 0.5, duration: 0.3 });
    }
  }, [isHovering]);

  useGSAP(() => {
    const moveCursor = (e) => {
      if (xTo.current && yTo.current) {
        xTo.current(e.clientX);
        yTo.current(e.clientY);
      }
    };

    const handleHover = (e) => {
      const target = e.target;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('cursor-pointer');
      
      setIsHovering(isClickable);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleHover);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleHover);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      <div ref={cursorRef} className="absolute top-0 left-0">
        {/* Main Square Cursor */}
        <div
          ref={mainSquareRef}
          className="absolute w-5 h-5 border border-primary/50 flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
        >
          <div className="w-1 h-1 bg-primary rounded-full" />
        </div>

        {/* Trailing Crosshair */}
        <div className="absolute w-8 h-8 opacity-20 -translate-x-1/2 -translate-y-1/2">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-2 bg-primary" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-2 bg-primary" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[1px] w-2 bg-primary" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 h-[1px] w-2 bg-primary" />
        </div>

        {/* Outer Glow */}
        <div
          ref={outerGlowRef}
          className="absolute w-20 h-20 bg-primary rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2 opacity-0 scale-50"
        />
      </div>
    </div>
  );
};

export default CustomCursor;
