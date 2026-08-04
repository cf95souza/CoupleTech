import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Parallax = ({ children, speed = 1, className = "" }) => {
  const trigger = useRef();
  const target = useRef();

  useGSAP(() => {
    const y = window.innerHeight * speed * 0.1;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: trigger.current,
        scrub: true,
        start: "top bottom",
        end: "bottom top",
      }
    });

    timeline.fromTo(target.current, 
      { y: -y }, 
      { y: y, ease: "none" }
    );
  }, { dependencies: [speed], scope: trigger });

  return (
    <div ref={trigger} className={`overflow-hidden ${className}`}>
      <div ref={target} className="h-full w-full">
        {children}
      </div>
    </div>
  );
};

export default Parallax;
