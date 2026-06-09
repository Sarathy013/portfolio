import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaDownload } from 'react-icons/fa';
import HeroCanvas from './HeroCanvas';

const ROLES = ['Full Stack Developer', 'MERN Stack Expert', 'React Developer', 'UI/UX Enthusiast'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect logic
  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let typingSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && displayText === currentRole) {
      setTimeout(() => setIsDeleting(true), 2000); // Pause at end of word
      return;
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayText((prev) =>
        isDeleting ? currentRole.substring(0, prev.length - 1) : currentRole.substring(0, prev.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden bg-[var(--color-dark-900)]">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <HeroCanvas />
      </div>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-dark-900)]/50 to-[var(--color-dark-900)] z-1" />

      {/* Content */}
      <div className="relative z-10 container-custom h-full flex flex-col justify-center items-start pt-20 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl pointer-events-auto"
        >
          <motion.h3 
            className="text-[var(--color-neon-blue)] font-mono text-xl mb-4 tracking-widest"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            Hi, my name is
          </motion.h3>
          
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-4 tracking-tighter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <span className="text-[var(--color-neon-blue)]">Sarathy</span>
          </motion.h1>
          
          <motion.h2 
            className="text-3xl md:text-5xl font-bold text-gray-300 mb-8 h-12 md:h-16 flex items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            I'm a <span className="ml-2 text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary-light)] to-[var(--color-neon-blue)] font-extrabold inline-block">{displayText}</span>
            <span className="inline-block w-[3px] h-[35px] md:h-[45px] bg-[var(--color-neon-blue)] ml-1 shadow-[0_0_8px_var(--color-neon-blue)] animate-[typing-cursor_1s_infinite]" />
          </motion.h2>

          <motion.p 
            className="text-lg text-gray-400 mb-10 max-w-xl text-balance"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            I build exceptional, highly interactive, and scalable digital experiences. 
            Focused on crafting clean code and modern designs that solve real problems.
          </motion.p>

          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <button onClick={scrollToContact} className="btn-primary">
              Hire Me
            </button>
            <a href="/Resume_sarathy_C.pdf" target="_blank" rel="noopener noreferrer" className="btn-outline">
              <FaDownload className="mr-2" /> Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            className="flex gap-8 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            {[
              { icon: FaGithub, link: "https://github.com/Sarathy013" },
              { icon: FaLinkedin, link: "https://www.linkedin.com/in/sarathy-c" },
              { icon: FaTwitter, link: "https://twitter.com/" },
            ].map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[var(--color-primary)] hover:scale-110 transition-all text-2xl"
              >
                <social.icon />
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-xs tracking-[0.2em] text-gray-500 uppercase mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 w-full h-1/2 bg-[var(--color-primary)]"
            animate={{ y: [0, 48] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
