import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FileText, Command } from 'lucide-react';
import ResumeModal from './ResumeModal';

const Navbar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    // Safe check for window/navigator presence
    if (typeof window !== 'undefined') {
        setIsMac(navigator.platform.toUpperCase().indexOf('MAC') >= 0);
    }
  }, []);

  // Updated Navigation Links to match new sections
  const navLinks = [
    { name: 'Home', to: 'home' },
    { name: 'Stats', to: 'stats' },     // Links to GitHub Live Stats
    { name: 'CP', to: 'cp-stats' },     // Links to Competitive Programming
    { name: 'Tech', to: 'tech' },
    { name: 'Projects', to: 'projects' },
    { name: 'Contact', to: 'contact' }
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* Logo */}
          <Link to="home" smooth={true} duration={500} className="cursor-pointer">
             <h1 className="text-2xl font-bold text-primary tracking-tighter hover:opacity-80 transition-opacity">
                Port.folio
             </h1>
          </Link>
          
          <div className="flex items-center gap-6">
            {/* Desktop Navigation */}
            <ul className="hidden md:flex gap-6 text-sm font-medium text-secondary">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.to} 
                    smooth={true} 
                    duration={500}
                    className="cursor-pointer hover:text-primary transition-colors"
                    offset={-50} // Adjusts scroll position so headers aren't hidden
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Separator */}
            <div className="hidden md:block w-px h-6 bg-white/10"></div>

            {/* Actions Group */}
            <div className="flex items-center gap-4">
              
              {/* Command Palette Hint */}
              <div 
                className="hidden md:flex items-center gap-2 text-xs text-secondary bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 cursor-default hover:border-primary/50 transition-colors"
                title="Open Command Menu"
              >
                <Command size={12} />
                <span>{isMac ? '⌘' : 'Ctrl'} + K</span>
              </div>

              {/* Resume Button */}
              <button 
                onClick={() => setIsResumeOpen(true)}
                className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary hover:text-background transition-all"
              >
                <FileText size={16} />
                <span>Resume</span>
              </button>
            </div>
          </div>
        </div>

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