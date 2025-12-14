import { motion } from "framer-motion";
import { Link } from "react-scroll"; // Import Link for smooth scrolling
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
      
      <div className="max-w-4xl mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-primary font-medium tracking-wide uppercase">Hello, I'm Piyush Panwar</span>
          <h1 className="text-5xl md:text-7xl font-bold mt-4 mb-6 leading-tight">
            Building digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">experiences that matter.</span>
          </h1>
          <p className="text-secondary text-lg max-w-2xl mx-auto mb-8">
            A Full Stack Developer specializing in React, Node.js, and modern UI/UX. 
            I transform complex problems into beautiful, accessible interfaces.
          </p>
          
          <div className="flex gap-4 justify-center items-center">
            
            {/* Functional 'View Projects' Button */}
            <Link 
              to="projects" 
              smooth={true} 
              duration={500} 
              offset={-50}
              className="cursor-pointer bg-primary text-background px-8 py-3 rounded-full font-bold hover:bg-white transition-all flex items-center gap-2"
            >
              View Projects <ArrowRight size={18} />
            </Link>
            
            {/* Social Icons - Update hrefs with your real links */}
            <div className="flex gap-6 items-center px-4">
              <a 
                href="https://github.com/Piyush954836" 
                target="_blank" 
                rel="noreferrer" 
                className="text-secondary hover:text-white transition-colors"
                title="GitHub"
              >
                <Github size={24} />
              </a>
              <a 
                href="https://www.linkedin.com/in/piyush-panwar-298ab52b7" 
                target="_blank" 
                rel="noreferrer" 
                className="text-secondary hover:text-white transition-colors"
                title="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
