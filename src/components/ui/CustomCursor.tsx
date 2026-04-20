import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener('change', update);

    if (!media.matches) {
      return () => media.removeEventListener('change', update);
    }

    const handleMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleHoverIn = (e: MouseEvent) => {
      const target = e.target as Element;
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]')
      ) {
        setIsHovering(true);
      }
    };

    const handleHoverOut = () => setIsHovering(false);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseover', handleHoverIn);
    window.addEventListener('mouseout', handleHoverOut);

    return () => {
      media.removeEventListener('change', update);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleHoverIn);
      window.removeEventListener('mouseout', handleHoverOut);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 10000,
          x: position.x - 4,
          y: position.y - 4,
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: '#1A1A18',
        }}
        animate={{ opacity: isHovering ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 10000,
          x: position.x - 16,
          y: position.y - 16,
          width: 32,
          height: 32,
          borderRadius: '50%',
          border: '1.5px solid #2C4A3E',
          backgroundColor: 'transparent',
        }}
        animate={{ opacity: isHovering ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
