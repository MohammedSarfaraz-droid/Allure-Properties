import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LogoMark from './LogoMark';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(() => {
    return !sessionStorage.getItem('allure-loaded');
  });

  useEffect(() => {
    if (!visible) return;

    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('allure-loaded', '1');
    }, 1250);

    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, delay: 1.0 }}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#F5F3EE',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <LogoMark size={40} fillColor="#2C4A3E" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            style={{
              fontFamily: 'Libre Baskerville, Georgia, serif',
              fontStyle: 'italic',
              fontSize: '16px',
              color: '#1A1A18',
              marginTop: '16px',
              letterSpacing: '0.02em',
            }}
          >
            Allure Properties Group
          </motion.p>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 64 }}
            transition={{ duration: 0.3, delay: 0.6, ease: 'easeOut' }}
            style={{
              height: '1px',
              backgroundColor: '#C9B99A',
              marginTop: '12px',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
