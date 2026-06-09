import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[var(--color-dark-900)]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Outer rotating ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-t-2 border-r-2 border-[var(--color-neon-blue)] shadow-[0_0_15px_var(--color-neon-blue)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Inner rotating ring (opposite direction) */}
        <motion.div
          className="absolute inset-4 rounded-full border-b-2 border-l-2 border-[var(--color-primary)] shadow-[0_0_15px_var(--color-primary)]"
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Center logo text */}
        <motion.div
          className="text-2xl font-bold text-[var(--color-neon-blue)]"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
        >
          S
        </motion.div>
      </div>
      
      <motion.div 
        className="mt-8 text-sm font-medium tracking-[0.3em] text-gray-400 uppercase"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        Loading Experience
      </motion.div>
    </motion.div>
  );
}
