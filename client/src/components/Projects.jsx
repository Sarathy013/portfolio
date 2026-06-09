import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import SectionWrapper from './SectionWrapper';

const projectsData = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-featured MERN stack e-commerce application with Redux state management, Stripe payment integration, and an admin dashboard.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
    category: "Full Stack",
    github: "https://github.com",
    demo: "https://example.com"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative Kanban-style task management tool built with React, Firebase real-time database, and Tailwind CSS.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Firebase", "Tailwind", "Framer Motion"],
    category: "Frontend",
    github: "https://github.com",
    demo: "https://example.com"
  },
  {
    id: 3,
    title: "Real-time Chat App",
    description: "A real-time messaging application using Socket.io, Node.js, and React. Features include private messaging, typing indicators, and read receipts.",
    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Socket.io", "Node.js", "Express"],
    category: "Full Stack",
    github: "https://github.com",
    demo: "https://example.com"
  },
  {
    id: 4,
    title: "Weather Dashboard",
    description: "A beautiful weather dashboard that fetches data from the OpenWeather API, featuring dynamic backgrounds based on weather conditions.",
    image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["JavaScript", "HTML/CSS", "REST API", "Chart.js"],
    category: "Frontend",
    github: "https://github.com",
    demo: "https://example.com"
  },
  {
    id: 5,
    title: "RESTful Blog API",
    description: "A robust backend API for a blogging platform with JWT authentication, role-based access control, and comprehensive documentation.",
    image: "https://images.unsplash.com/photo-1555066931-bf19f8fd1085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Node.js", "Express", "MongoDB", "JWT", "Swagger"],
    category: "Backend",
    github: "https://github.com",
    demo: "https://example.com"
  },
  {
    id: 6,
    title: "3D Product Viewer",
    description: "An interactive 3D product configurator built with React Three Fiber, allowing users to customize colors and materials in real-time.",
    image: "https://images.unsplash.com/photo-1618365908648-e71bd5716cba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Three.js", "R3F", "Zustand"],
    category: "Frontend",
    github: "https://github.com",
    demo: "https://example.com"
  }
];

const categories = ["All", "Frontend", "Backend", "Full Stack"];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projectsData.filter(
    (project) => activeCategory === "All" || project.category === activeCategory
  );

  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const rect = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
    currentTarget.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
  };

  return (
    <SectionWrapper 
      id="projects" 
      title="Featured Projects" 
      subtitle="A selection of my recent work. Explore the code or view the live demos."
    >
      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeCategory === category
                ? "bg-[var(--color-primary)] text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                : "bg-[var(--color-dark-800)] text-gray-400 hover:text-white hover:bg-[var(--color-dark-700)]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode='popLayout'>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4 }}
              onMouseMove={handleMouseMove}
              className="glass-card rounded-2xl overflow-hidden group flex flex-col h-full"
            >
              {/* Image Container with Hover Effect */}
              <div className="relative h-48 overflow-hidden z-10">
                <div className="absolute inset-0 bg-[var(--color-dark-900)]/20 group-hover:bg-transparent transition-colors duration-300 z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Hover Overlay Links */}
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 backdrop-blur-sm">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-[var(--color-dark-800)] flex items-center justify-center text-white hover:bg-[var(--color-primary)] hover:scale-110 transition-all shadow-lg"
                    aria-label="View Source Code"
                  >
                    <FaGithub size={20} />
                  </a>
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-[var(--color-dark-800)] flex items-center justify-center text-white hover:bg-[var(--color-accent)] hover:scale-110 transition-all shadow-lg"
                    aria-label="View Live Demo"
                  >
                    <FaExternalLinkAlt size={18} />
                  </a>
                </div>
              </div>

              {/* Content Container */}
              <div className="p-6 flex flex-col flex-grow relative z-10">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-[var(--color-primary-light)] transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xs font-semibold px-2 py-1 rounded bg-[var(--color-dark-700)] text-gray-300">
                    {project.category}
                  </span>
                </div>
                
                <p className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-[var(--color-dark-700)]">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="text-xs font-mono text-[var(--color-neon-blue)] bg-[var(--color-neon-blue)]/10 px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </SectionWrapper>
  );
}
