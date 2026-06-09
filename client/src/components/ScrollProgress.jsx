import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 z-[100] transform origin-left bg-gradient-to-r from-[var(--color-neon-blue)] via-[var(--color-primary)] to-[var(--color-neon-pink)] shadow-[0_0_10px_var(--color-primary)]"
      style={{ scaleX }}
    />
  );
}
