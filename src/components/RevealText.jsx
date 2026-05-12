import React from 'react';
import { motion } from 'framer-motion';

const RevealText = ({ text, className, delay = 0, ...props }) => {
  const words = text.split(" ");

  return (
    <motion.h1
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      {...props}
    >
      {words.map((word, index) => (
        <span key={index} className="inline-block overflow-hidden mr-[0.25em] py-1">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "100%", opacity: 0 },
              visible: { 
                y: 0, 
                opacity: 1,
                transition: {
                  duration: 0.8,
                  ease: [0.33, 1, 0.68, 1],
                  delay: delay + (index * 0.1)
                }
              }
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
};

export default RevealText;
