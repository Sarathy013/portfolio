import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import SectionWrapper from './SectionWrapper';

const testimonialsData = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO at TechStart",
    content: "Sarat transformed our vision into a stunning reality. The attention to detail and performance optimization significantly improved our user engagement. A truly exceptional full-stack developer.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Product Manager",
    content: "Working with Sarat was a breeze. They don't just write code; they understand business needs and translate them into scalable technical solutions. Highly recommended for complex projects.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Design Lead",
    content: "As a designer, I'm extremely particular about how my designs are implemented. Sarat is one of the few developers who can perfectly execute complex UI/UX designs with smooth animations.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for right, -1 for left

  // Auto-slide
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const rect = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
    currentTarget.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, type: "spring", stiffness: 300, damping: 30 }
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.5 }
    })
  };

  return (
    <SectionWrapper 
      id="testimonials" 
      title="Client Testimonials" 
      subtitle="Don't just take my word for it. Here's what people I've worked with have to say."
    >
      <div className="relative max-w-4xl mx-auto h-[400px] md:h-[300px]">
        {/* Navigation Buttons */}
        <button 
          onClick={handlePrev}
          className="absolute left-0 md:-left-12 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[var(--color-dark-800)] text-white flex items-center justify-center hover:bg-[var(--color-primary)] transition-colors shadow-lg"
        >
          <FaChevronLeft />
        </button>
        <button 
          onClick={handleNext}
          className="absolute right-0 md:-right-12 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[var(--color-dark-800)] text-white flex items-center justify-center hover:bg-[var(--color-primary)] transition-colors shadow-lg"
        >
          <FaChevronRight />
        </button>

        {/* Slides */}
        <div className="relative w-full h-full overflow-hidden px-8 md:px-0">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 flex items-center justify-center"
            >
              <div 
                onMouseMove={handleMouseMove}
                className="glass-card p-8 md:p-12 rounded-3xl w-full relative"
              >
                <div className="relative z-10 flex flex-col items-center text-center">
                  <FaQuoteLeft className="absolute top-0 left-0 text-4xl text-[var(--color-primary)] opacity-20" />
                  
                  {/* Rating Stars */}
                  <div className="flex gap-1 text-[#fbbf24] mb-6 mt-4">
                    {[...Array( testimonialsData[currentIndex].rating )].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>

                  <p className="text-lg md:text-xl text-gray-300 italic mb-8 relative z-10 leading-relaxed text-balance">
                    "{testimonialsData[currentIndex].content}"
                  </p>

                  <div className="flex items-center gap-4">
                    <img 
                      src={testimonialsData[currentIndex].image} 
                      alt={testimonialsData[currentIndex].name}
                      className="w-14 h-14 rounded-full border-2 border-[var(--color-primary)] object-cover"
                    />
                    <div className="text-left">
                      <h4 className="font-bold text-white">{testimonialsData[currentIndex].name}</h4>
                      <p className="text-sm text-[var(--color-primary-light)]">{testimonialsData[currentIndex].role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {testimonialsData.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'w-8 bg-[var(--color-primary)]' : 'w-2 bg-[var(--color-dark-700)]'
              }`}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
