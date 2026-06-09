import { motion } from 'framer-motion';
import { FaLaptopCode, FaServer, FaMobileAlt, FaDatabase, FaPaintBrush, FaRocket } from 'react-icons/fa';
import SectionWrapper from './SectionWrapper';

const servicesData = [
  {
    icon: FaLaptopCode,
    title: "Frontend Development",
    description: "Building responsive, accessible, and high-performance user interfaces using React, Vue, or modern vanilla JavaScript.",
    color: "#6366f1" // primary
  },
  {
    icon: FaServer,
    title: "Backend Architecture",
    description: "Designing robust and scalable server-side applications, RESTful APIs, and microservices using Node.js and Express.",
    color: "#a855f7" // accent
  },
  {
    icon: FaDatabase,
    title: "Database Design",
    description: "Modeling data and optimizing queries for both SQL (PostgreSQL) and NoSQL (MongoDB) database systems.",
    color: "#00d4ff" // neon blue
  },
  {
    icon: FaMobileAlt,
    title: "Responsive Design",
    description: "Creating fluid layouts that work flawlessly across all devices, from large desktop monitors to small mobile screens.",
    color: "#ff00ea" // neon pink
  },
  {
    icon: FaPaintBrush,
    title: "UI/UX Implementation",
    description: "Translating complex Figma designs into pixel-perfect code with smooth animations and interactive elements.",
    color: "#818cf8" // primary light
  },
  {
    icon: FaRocket,
    title: "Performance Optimization",
    description: "Improving core web vitals, reducing load times, and optimizing React applications for maximum speed.",
    color: "#c084fc" // accent light
  }
];

const ServiceCard = ({ icon: Icon, title, description, color, index }) => {
  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const rect = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
    currentTarget.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      className="glass-card p-8 rounded-2xl group relative overflow-hidden h-full flex flex-col"
    >
      {/* Background glow effect on hover */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(circle at center, ${color} 0%, transparent 70%)` }}
      />
      
      {/* Icon */}
      <div className="mb-6 relative z-10">
        <div 
          className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-2"
          style={{ 
            backgroundColor: `${color}20`, // 20% opacity
            color: color,
            border: `1px solid ${color}40`
          }}
        >
          <Icon />
        </div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 flex-grow">
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
          {title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          {description}
        </p>
      </div>
      
      {/* Decorative line */}
      <div 
        className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 ease-out"
        style={{ backgroundColor: color }}
      />
    </motion.div>
  );
};

export default function Services() {
  return (
    <SectionWrapper 
      id="services" 
      title="What I Do" 
      subtitle="Comprehensive solutions for your digital needs, from concept to deployment."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {servicesData.map((service, index) => (
          <ServiceCard 
            key={index} 
            index={index}
            {...service} 
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
