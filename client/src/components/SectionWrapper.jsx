import { motion } from 'framer-motion';

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const fadeIn = (direction, type, delay, duration) => ({
  hidden: {
    x: direction === 'left' ? 100 : direction === 'right' ? -100 : 0,
    y: direction === 'up' ? 100 : direction === 'down' ? -100 : 0,
    opacity: 0,
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      type,
      delay,
      duration,
      ease: 'easeOut',
    },
  },
});

export default function SectionWrapper({ children, id, className = '', title, subtitle }) {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className={`section-padding relative z-10 ${className}`}
      id={id}
    >
      <div className="container-custom">
        {title && (
          <motion.div variants={fadeIn('up', 'spring', 0.2, 1)}>
            <h2 className="section-title">
              {title.split(' ').map((word, i) => (
                <span key={i} className={i % 2 !== 0 ? 'gradient-text' : 'text-white'}>
                  {word}{' '}
                </span>
              ))}
            </h2>
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </motion.div>
        )}
        {children}
      </div>
    </motion.section>
  );
}
