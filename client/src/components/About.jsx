import { motion } from 'framer-motion';
import { FaCode, FaServer, FaDatabase } from 'react-icons/fa';
import SectionWrapper from './SectionWrapper';
import useCountUp from '../hooks/useCountUp';

const CounterItem = ({ end, label, suffix = '+' }) => {
  const { count, ref } = useCountUp(end, 2000, true);

  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const rect = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
    currentTarget.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
  };

  return (
    <div 
      className="glass-card p-6 rounded-2xl text-center" 
      ref={ref}
      onMouseMove={handleMouseMove}
    >
      <div className="text-4xl font-black gradient-text mb-2 relative z-10">
        {count}
        {suffix}
      </div>
      <div className="text-sm font-medium text-gray-400 uppercase tracking-wider relative z-10">{label}</div>
    </div>
  );
};

const SkillBadge = ({ icon: Icon, title, description }) => {
  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const rect = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
    currentTarget.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      onMouseMove={handleMouseMove}
      className="glass-card flex items-start gap-4 p-4 rounded-xl"
    >
      <div className="p-3 rounded-lg bg-[var(--color-dark-700)] text-[var(--color-primary)] text-xl relative z-10">
        <Icon />
      </div>
      <div className="relative z-10">
        <h4 className="font-bold text-white mb-1">{title}</h4>
        <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

export default function About() {
  return (
    <SectionWrapper 
      id="about" 
      title="About Me" 
      subtitle="Passionate about creating modern, scalable, and user-centric web applications. Bridging the gap between design and engineering."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Image / Visual */}
        <motion.div 
          className="lg:col-span-5 relative"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative z-10 w-full aspect-square max-w-md mx-auto rounded-3xl overflow-hidden glass p-2 neon-border group">
            <div className="w-full h-full rounded-2xl overflow-hidden relative bg-[var(--color-dark-800)]">
              {/* Replace with actual image */}
              <img 
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Sarat - Full Stack Developer" 
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-900)] to-transparent opacity-60" />
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              className="absolute -bottom-6 -right-6 glass-light px-6 py-4 rounded-2xl flex items-center gap-4 border border-[var(--color-glass-border)] shadow-2xl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center text-white font-bold text-xl">
                2+
              </div>
              <div>
                <div className="font-bold text-white">Years of</div>
                <div className="text-sm text-gray-400">Experience</div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column: Text & Stats */}
        <motion.div 
          className="lg:col-span-7 space-y-8"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="space-y-4">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Designing with logic, <span className="gradient-text">coding with passion.</span>
            </h3>
            <p className="text-gray-400 leading-relaxed text-lg text-balance">
              Hello! I'm Sarathy, a Full-Stack Developer with a strong focus on the MERN stack. 
              I enjoy taking complex problems and turning them into simple, beautiful, and intuitive interface designs. 
              When I'm not pushing pixels or writing code, you'll find me exploring new web technologies or contributing to open-source projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SkillBadge 
              icon={FaCode} 
              title="Frontend Development" 
              description="React, Tailwind, Framer Motion, Three.js"
            />
            <SkillBadge 
              icon={FaServer} 
              title="Backend Architecture" 
              description="Node.js, Express, RESTful APIs, "
            />
            <SkillBadge 
              icon={FaDatabase} 
              title="Database Management" 
              description="MongoDB, supabase, Firebase"
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-[var(--color-dark-700)]">
            <CounterItem end={30} label="Projects" />
            <CounterItem end={20} label="Clients" />
            <CounterItem end={5} label="Awards" />
            <CounterItem end={100} label="Commits" suffix="k+" />
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
