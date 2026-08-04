import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const RevealText = ({ text, className, delay = 0, ...props }) => {
  const words = text.split(" ");
  const containerRef = useRef();

  useGSAP(() => {
    gsap.from(".reveal-word", {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom-=100px",
        once: true
      },
      y: "100%",
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.1,
      delay: delay
    });
  }, { scope: containerRef });

  return (
    <h1
      ref={containerRef}
      className={className}
      {...props}
    >
      {words.map((word, index) => (
        <span key={index} className="inline-block overflow-hidden mr-[0.25em] py-1">
          <span className="inline-block reveal-word">
            {word}
          </span>
        </span>
      ))}
    </h1>
  );
};

export default RevealText;
