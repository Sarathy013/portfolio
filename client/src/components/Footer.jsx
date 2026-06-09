import { FaGithub, FaLinkedin, FaTwitter, FaHeart, FaArrowUp } from 'react-icons/fa';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[var(--color-dark-900)] pt-20 pb-10 border-t border-[var(--color-dark-700)] z-10 overflow-hidden">
      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-50" />
      
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[200px] bg-[var(--color-primary)]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          {/* Logo / Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <a 
              href="#hero" 
              onClick={(e) => { e.preventDefault(); scrollToTop(); }}
              className="text-2xl font-bold tracking-tighter"
            >
              <span className="gradient-text">Sarathy</span>
              <span className="text-white">.dev</span>
            </a>
            <p className="text-gray-400 text-sm">Building digital experiences that matter.</p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {['About', 'Projects', 'Services', 'Experience'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Socials & Top Button */}
          <div className="flex items-center gap-6">
            <div className="flex gap-4">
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
                  className="w-10 h-10 rounded-full bg-[var(--color-dark-800)] flex items-center justify-center text-gray-400 hover:bg-[var(--color-primary)] hover:text-white hover:-translate-y-1 transition-all"
                >
                  <social.icon />
                </a>
              ))}
            </div>
            
            <button 
              onClick={scrollToTop}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] flex items-center justify-center text-white hover:shadow-[0_0_15px_rgba(99,102,241,0.5)] hover:-translate-y-1 transition-all"
              aria-label="Scroll to top"
            >
              <FaArrowUp />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[var(--color-dark-700)] gap-4">
          <p className="text-gray-500 text-sm flex items-center gap-1">
            © {currentYear} Sarathy Connect with <FaHeart className="text-red-500 mx-1" /> you and build ith you.          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-[var(--color-primary-light)] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--color-primary-light)] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
