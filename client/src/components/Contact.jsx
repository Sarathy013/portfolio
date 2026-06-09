import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm as useHookForm } from 'react-hook-form';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaPaperPlane } from 'react-icons/fa';
import { submitContact } from '../services/api';
import SectionWrapper from './SectionWrapper';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useHookForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      await submitContact(data);
      setSubmitStatus('success');
      reset();
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const rect = currentTarget.getBoundingClientRect();
    currentTarget.style.setProperty('--mouse-x', `${clientX - rect.left}px`);
    currentTarget.style.setProperty('--mouse-y', `${clientY - rect.top}px`);
  };

  return (
    <SectionWrapper 
      id="contact" 
      title="Get In Touch" 
      subtitle="Have a question or want to work together? Drop me a message!"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div 
            onMouseMove={handleMouseMove}
            className="glass-card p-8 rounded-3xl h-full"
          >
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <p className="text-gray-400 mb-8 leading-relaxed text-balance">
                I'm currently available for freelance work and full-time opportunities. 
                Whether you have a project to discuss or just want to say hi, my inbox is always open.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: FaEnvelope, title: "Email", value: "[sarathycse013@gmail.com]", link: "mailto:sarathycse013@gmail.com" },
                  { icon: FaPhone, title: "Phone", value: "9360777592", link: "tel:9360777592" },
                  { icon: FaMapMarkerAlt, title: "Location", value: "chennai, TamilNadu", link: null }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[var(--color-dark-800)] flex items-center justify-center text-[var(--color-primary)] text-xl shrink-0 border border-[var(--color-dark-700)]">
                      <item.icon />
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-500 uppercase tracking-wider mb-1">{item.title}</h4>
                      {item.link ? (
                        <a href={item.link} className="text-white hover:text-[var(--color-primary)] transition-colors text-lg font-medium">
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-white text-lg font-medium">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map/Decorative Element */}
              <div className="mt-10 h-48 rounded-2xl bg-[var(--color-dark-800)] relative overflow-hidden border border-[var(--color-dark-700)] group">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/20 to-[var(--color-accent)]/20 mix-blend-overlay group-hover:opacity-50 transition-opacity duration-500" />
                {/* Fallback pattern if no actual map */}
                <div className="w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '20px 20px' }} />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-4 h-4 bg-[var(--color-primary)] rounded-full animate-ping absolute" />
                  <div className="w-3 h-3 bg-[var(--color-accent)] rounded-full relative z-10" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <form 
            onSubmit={handleSubmit(onSubmit)} 
            onMouseMove={handleMouseMove}
            className="glass-card p-8 rounded-3xl"
          >
            <div className="relative z-10 space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
              
              {submitStatus === 'success' && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 mb-6">
                  Message sent successfully! I'll get back to you soon.
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 mb-6">
                  Failed to send message. Please try again later or contact me directly via email.
                </motion.div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm text-gray-400 pl-1">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    className={`w-full bg-[var(--color-dark-800)] border ${errors.name ? 'border-red-500' : 'border-[var(--color-dark-600)]'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors`}
                    placeholder="John Doe"
                    {...register("name", { required: "Name is required", maxLength: { value: 100, message: "Max 100 characters" } })}
                  />
                  {errors.name && <span className="text-xs text-red-500 pl-1">{errors.name.message}</span>}
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm text-gray-400 pl-1">Your Email</label>
                  <input
                    id="email"
                    type="email"
                    className={`w-full bg-[var(--color-dark-800)] border ${errors.email ? 'border-red-500' : 'border-[var(--color-dark-600)]'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors`}
                    placeholder="john@example.com"
                    {...register("email", { 
                      required: "Email is required", 
                      pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email address" } 
                    })}
                  />
                  {errors.email && <span className="text-xs text-red-500 pl-1">{errors.email.message}</span>}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm text-gray-400 pl-1">Subject</label>
                <input
                  id="subject"
                  type="text"
                  className={`w-full bg-[var(--color-dark-800)] border ${errors.subject ? 'border-red-500' : 'border-[var(--color-dark-600)]'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors`}
                  placeholder="Project Inquiry"
                  {...register("subject", { required: "Subject is required" })}
                />
                {errors.subject && <span className="text-xs text-red-500 pl-1">{errors.subject.message}</span>}
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm text-gray-400 pl-1">Message</label>
                <textarea
                  id="message"
                  rows="5"
                  className={`w-full bg-[var(--color-dark-800)] border ${errors.message ? 'border-red-500' : 'border-[var(--color-dark-600)]'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-primary)] transition-colors resize-none`}
                  placeholder="Tell me about your project..."
                  {...register("message", { required: "Message is required", maxLength: 5000 })}
                ></textarea>
                {errors.message && <span className="text-xs text-red-500 pl-1">{errors.message.message}</span>}
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full btn-primary flex justify-center items-center gap-2 py-4 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <FaPaperPlane /> Send Message
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
