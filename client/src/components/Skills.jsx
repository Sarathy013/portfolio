import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  SiReact, SiJavascript, SiHtml5, SiTailwindcss, SiVite, 
  SiFramer, SiThreedotjs, SiNodedotjs, SiExpress, SiMongodb, SiPostgresql,
  SiGit, SiGithub, SiPostman, SiDocker, SiVercel
} from 'react-icons/si';
import { FaCode } from 'react-icons/fa';
import SectionWrapper from './SectionWrapper';

const skillsData = [
  {
    category: "Frontend",
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB", level: 95 },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", level: 90 },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", level: 95 },
      { name: "HTML5/CSS3", icon: SiHtml5, color: "#E34F26", level: 90 },
      { name: "Three.js/R3F", icon: SiThreedotjs, color: "#FFFFFF", level: 75 },
      { name: "Framer Motion", icon: SiFramer, color: "#0055FF", level: 85 },
      { name: "Vite", icon: SiVite, color: "#646CFF", level: 80 },
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933", level: 85 },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF", level: 85 },
      { name: "REST APIs", icon: SiNodedotjs, color: "#FFFFFF", level: 90 }, // Using Node icon as placeholder
    ]
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248", level: 85 },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", level: 70 },
      { name: "Mongoose", icon: SiMongodb, color: "#880000", level: 85 }, // Using Mongo icon
    ]
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032", level: 90 },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF", level: 90 },
      { name: "VS Code", icon: FaCode, color: "#007ACC", level: 95 },
      { name: "Postman", icon: SiPostman, color: "#FF6C37", level: 85 },
      { name: "Docker", icon: SiDocker, color: "#2496ED", level: 60 },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF", level: 80 },
    ]
  }
];

const SkillCard = ({ name, icon: Icon, color, level, delay }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const rect = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
    currentTarget.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay }}
      onMouseMove={handleMouseMove}
      className="glass-card p-4 rounded-xl flex flex-col group"
    >
      <div className="flex items-center gap-3 mb-4 relative z-10">
        <div 
          className="text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
          style={{ color }}
        >
          <Icon />
        </div>
        <span className="font-semibold text-white group-hover:text-[var(--color-primary-light)] transition-colors">{name}</span>
      </div>
      
      <div className="w-full mt-auto relative z-10">
        <div className="flex justify-between text-xs mb-1 text-gray-400">
          <span>Proficiency</span>
          <span>{level}%</span>
        </div>
        <div className="skill-bar">
          <motion.div 
            className="skill-bar-fill"
            initial={{ width: 0 }}
            animate={inView ? { width: `${level}%` } : { width: 0 }}
            transition={{ duration: 1.5, delay: delay + 0.2, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default function Skills() {
  return (
    <SectionWrapper 
      id="skills" 
      title="My Skills" 
      subtitle="The tools, languages, and frameworks I use to build robust and scalable applications."
      className="bg-[var(--color-dark-900)]/50" // Slight background differentiation
    >
      <div className="space-y-16">
        {skillsData.map((categoryGroup, catIndex) => (
          <div key={categoryGroup.category}>
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-bold mb-6 flex items-center gap-4"
            >
              <span className="text-white">{categoryGroup.category}</span>
              <div className="h-px bg-[var(--color-dark-700)] flex-grow" />
            </motion.h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {categoryGroup.skills.map((skill, index) => (
                <SkillCard 
                  key={skill.name} 
                  {...skill} 
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
