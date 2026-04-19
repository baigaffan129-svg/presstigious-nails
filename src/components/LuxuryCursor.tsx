import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';

export default function LuxuryCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const [hoverState, setHoverState] = useState<'default' | 'button' | 'image' | 'text'>('default');

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer')
      ) {
        setHoverState('button');
      } else if (target.tagName === 'IMG' || target.closest('.glass-card')) {
        setHoverState('image');
      } else if (target.tagName === 'H1' || target.tagName === 'H2') {
        setHoverState('text');
      } else {
        setHoverState('default');
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  const variants = {
    default: { width: 16, height: 16, backgroundColor: 'rgba(255, 255, 255, 1)' },
    button: { width: 64, height: 64, backgroundColor: 'rgba(255, 255, 255, 0.2)', backdropFilter: 'blur(4px)' },
    image: { width: 80, height: 80, backgroundColor: 'rgba(217, 184, 255, 0.4)', backdropFilter: 'blur(8px)' },
    text: { width: 40, height: 40, backgroundColor: 'rgba(255, 255, 255, 1)' },
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] mix-blend-difference hidden lg:flex items-center justify-center overflow-hidden"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
        variants={variants}
        animate={hoverState}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {hoverState === 'image' && <span className="text-[10px] text-white font-bold tracking-widest uppercase mix-blend-exclusion">View</span>}
      </motion.div>
    </>
  );
}
