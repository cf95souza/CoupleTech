import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Magnetic = ({ children, strength = 0.5 }) => {
  const ref = useRef(null);
  const xTo = useRef();
  const yTo = useRef();

  const { contextSafe } = useGSAP(() => {
    xTo.current = gsap.quickTo(ref.current, "x", { duration: 0.8, ease: "elastic.out(1, 0.3)" });
    yTo.current = gsap.quickTo(ref.current, "y", { duration: 0.8, ease: "elastic.out(1, 0.3)" });
  }, { scope: ref });

  const handleMouseMove = contextSafe((e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * strength;
    const y = (clientY - (top + height / 2)) * strength;
    xTo.current(x);
    yTo.current(y);
  });

  const handleMouseLeave = contextSafe(() => {
    xTo.current(0);
    yTo.current(0);
  });

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};

export default Magnetic;
