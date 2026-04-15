import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    const handleMouseOver = (e) => {
      if (['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName) || e.target.closest('a') || e.target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    
    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorX = useSpring(-100, springConfig);
  const cursorY = useSpring(-100, springConfig);
  const glowX = useSpring(-100, { damping: 40, stiffness: 200, mass: 1 });
  const glowY = useSpring(-100, { damping: 40, stiffness: 200, mass: 1 });

  useEffect(() => {
    cursorX.set(mousePosition.x);
    cursorY.set(mousePosition.y);
    glowX.set(mousePosition.x);
    glowY.set(mousePosition.y);
  }, [mousePosition, cursorX, cursorY, glowX, glowY]);

  // If mobile, hide custom cursor entirely
  if (typeof window !== 'undefined' && window.innerWidth < 768) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-5 h-5 rounded-full border-[1.5px] z-[9999] pointer-events-none flex items-center justify-center -translate-x-1/2 -translate-y-1/2 transition-colors duration-300 ease-out"
        animate={{
          scale: isHovering ? 1.8 : 1,
          borderColor: isHovering ? 'rgba(139, 90, 51, 1)' : 'rgba(74, 44, 29, 0.6)',
          backgroundColor: isHovering ? 'rgba(139, 90, 51, 0.15)' : 'transparent',
        }}
        style={{ x: cursorX, y: cursorY }}
      >
        <motion.div 
           className="w-1.5 h-1.5 bg-[#4A2C1D] rounded-full"
           animate={{ scale: isHovering ? 0 : 1, opacity: isHovering ? 0 : 1 }}
        />
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 w-32 h-32 blur-3xl rounded-full z-[9998] pointer-events-none -translate-x-1/2 -translate-y-1/2 mix-blend-multiply opacity-40 transition-colors"
        animate={{
            scale: isHovering ? 1.5 : 1,
            backgroundColor: isHovering ? 'rgba(139, 90, 51, 0.4)' : 'rgba(212, 175, 55, 0.2)',
        }}
        style={{ x: glowX, y: glowY }}
      />
    </>
  );
};

export default CustomCursor;
