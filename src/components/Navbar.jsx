import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { FileText, Command, Menu, X } from 'lucide-react';
import ResumeModal from './ResumeModal';

const Navbar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // Mobile menu state
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIsMac(navigator.platform.toUpperCase().indexOf('MAC') >= 0);
    }
  }, []);

  const navLinks = [
    { name: 'Home', to: 'home' },
    { name: 'Stats', to: 'stats' },
    { name: 'CP', to: 'cp-stats' },
    { name: 'Tech', to: 'tech' },
    { name: 'Projects', to: 'projects' },
    { name: 'Contact', to: 'contact' }
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* Logo */}
          <Link to="home" smooth={true} duration={500} className="cursor-pointer z-50">
             <h1 className="text-2xl font-bold text-primary tracking-tighter hover:opacity-80 transition-opacity">
               Piyush's Portfolio
             </h1>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <ul className="flex gap-6 text-sm font-medium text-secondary">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.to} 
                    smooth={true} 
                    duration={500}
                    className="cursor-pointer hover:text-primary transition-colors"
                    offset={-50}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="w-px h-6 bg-white/10"></div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs text-secondary bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 cursor-default">
                <Command size={12} />
                <span>{isMac ? '⌘' : 'Ctrl'} + K</span>
              </div>

              <button 
                onClick={() => setIsResumeOpen(true)}
                className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary hover:text-background transition-all"
              >
                <FileText size={16} />
                <span>Resume</span>
              </button>
            </div>
          </div>

          {/* Mobile Toggle Button */}
          <div className="md:hidden flex items-center gap-4">
             <button 
                onClick={() => setIsResumeOpen(true)}
                className="p-2 bg-primary/10 text-primary rounded-full"
              >
                <FileText size={18} />
              </button>
              <button 
                onClick={toggleMenu}
                className="text-primary p-2 focus:outline-none z-50"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-0 h-screen bg-background/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center md:hidden"
            >
              <ul className="flex flex-col items-center gap-8 text-xl font-semibold text-secondary">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.to} 
                      smooth={true} 
                      duration={500}
                      onClick={toggleMenu} // Close menu on click
                      className="cursor-pointer hover:text-primary transition-colors"
                      offset={-50}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-primary origin-left"
          style={{ scaleX }}
        />
      </nav>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
};

export default Navbar;