import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  const shapes = [
    { size: 60, x: '10%', y: '20%', delay: 0, duration: 8, color: 'rgba(24, 144, 255, 0.1)' },
    { size: 100, x: '80%', y: '10%', delay: 2, duration: 10, color: 'rgba(82, 196, 26, 0.1)' },
    { size: 40, x: '50%', y: '70%', delay: 4, duration: 7, color: 'rgba(250, 173, 20, 0.1)' },
    { size: 80, x: '20%', y: '80%', delay: 1, duration: 12, color: 'rgba(255, 77, 79, 0.08)' },
    { size: 120, x: '70%', y: '60%', delay: 3, duration: 9, color: 'rgba(114, 46, 209, 0.08)' },
  ];

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            left: shape.x,
            top: shape.y,
            width: shape.size,
            height: shape.size,
            backgroundColor: shape.color,
            borderRadius: '50%',
            filter: 'blur(1px)',
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}