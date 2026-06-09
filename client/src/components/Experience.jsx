import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FaGraduationCap, FaBriefcase, FaCertificate } from 'react-icons/fa';
import SectionWrapper from './SectionWrapper';

const experienceData = [
  {
    id: 1,
    type: 'intent',
    title: ' Full Stack Developer',
    organization: 'Wiztech Automation solution.',
    date: '2025-2026',
    description: 'Lead developer for a microservices-based SaaS platform. Improved application performance by 40% and mentored junior developers.',
    technologies: ['React', 'Node.js', 'AWS', 'MongoDB']
  },
  {
    id: 2,
    type: 'internship',
    title: 'Frontend Engineer',
    organization: 's-logix Solutions ',
    date: '2024 - 2026',
    description: 'Developed responsive web applications for enterprise clients. Implemented complex state management and interactive dashboards.',
    technologies: ['Vue.js', 'Vuex', 'SCSS', 'REST API']
  },
  {
    id: 3,
    type: 'certification',
    title: ' Full stack, MERN Stack ,Frontend Developer',
    organization: 'Full stack, MERN Stack ,Frontend Developer',
    date: '2024 - 2026',
    description: 'Validated expertise in developing and maintaining AWS-based applications.',
    technologies: ['EC2', 'S3', 'DynamoDB', 'Lambda']
  },
  {
    id: 4,
    type: 'Education',
    title: 'B.E. Computer Science',
    organization: 'Anna University',
    date: '2023 - 2027',
    description: 'Specialized in Software Engineering and Database Systems.',
    technologies: ['Algorithms', 'Data Structures', 'C++', 'Java']
  }
];

const TimelineIcon = ({ type }) => {
  switch (type) {
    case 'work': return <FaBriefcase />;
    case 'education': return <FaGraduationCap />;
    case 'certification': return <FaCertificate />;
    default: return <FaBriefcase />;
  }
};

const TimelineItem = ({ data, index }) => {
  const isEven = index % 2 === 0;
  
  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const rect = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
    currentTarget.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
  };

  return (
    <div className={`relative flex items-center justify-between md:justify-normal w-full mb-20 md:mb-24 ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
      
      {/* Spacer for alternating layout on desktop */}
      <div className="hidden md:block w-5/12" />

      {/* Center Dot & Icon */}
      <motion.div 
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="timeline-dot flex items-center justify-center text-white text-xs"
        style={{ width: '40px', height: '40px', left: 'auto', right: 'auto' }} // Override CSS defaults for this layout
      >
        <TimelineIcon type={data.type} />
      </motion.div>

      {/* Content Card */}
      <motion.div 
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`w-full md:w-5/12 ml-12 md:ml-0 ${isEven ? 'md:pr-12' : 'md:pl-12'}`}
      >
        <div 
          onMouseMove={handleMouseMove}
          className="glass-card p-6 rounded-2xl relative group"
        >
          {/* Arrow pointing to timeline */}
          <div className={`hidden md:block absolute top-6 w-0 h-0 border-y-8 border-y-transparent ${isEven ? 'right-[-16px] border-l-[16px] border-l-[rgba(99,102,241,0.15)]' : 'left-[-16px] border-r-[16px] border-r-[rgba(99,102,241,0.15)] group-hover:border-r-[rgba(99,102,241,0.4)]'} transition-colors duration-400`} />
          
          {/* Mobile Arrow */}
          <div className="md:hidden absolute top-6 left-[-16px] w-0 h-0 border-y-8 border-y-transparent border-r-[16px] border-r-[rgba(99,102,241,0.15)] transition-colors duration-400" />

          <div className="relative z-10">
            <div className="flex flex-col gap-1 mb-4">
              <span className="text-[var(--color-primary-light)] text-sm font-mono tracking-wider">{data.date}</span>
              <h3 className="text-xl font-bold text-white">{data.title}</h3>
              <span className="text-gray-400 font-medium">{data.organization}</span>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              {data.description}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {data.technologies.map(tech => (
                <span key={tech} className="text-xs px-2 py-1 bg-[var(--color-dark-800)] text-gray-300 rounded">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <SectionWrapper 
      id="experience" 
      title="My Journey" 
      subtitle="Experience, education, and certifications that have shaped my career."
      className="bg-[var(--color-dark-900)]/50"
    >
      <div className="relative max-w-5xl mx-auto pt-10" ref={ref}>
        {/* Animated Timeline Line */}
        <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-[var(--color-dark-700)]">
          <motion.div 
            className="absolute top-0 w-full bg-gradient-to-b from-[var(--color-neon-blue)] via-[var(--color-primary)] to-transparent"
            style={{ height: '100%', scaleY, transformOrigin: 'top' }}
          />
        </div>

        {/* Timeline Items */}
        <div className="flex flex-col relative z-10">
          {experienceData.map((item, index) => (
            <TimelineItem key={item.id} data={item} index={index} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
