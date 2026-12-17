import { motion, useScroll } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import '../styles/animations.css';

// Thin bar at the top that shows how far the page is scrolled
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />;
}

// Soft fade each time the page changes
export function PageFade({ children }) {
  const { pathname } = useLocation();
  return (
    <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {children}
    </motion.div>
  );
}
