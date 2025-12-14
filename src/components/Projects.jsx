import { ExternalLink, Github } from "lucide-react";
import { Tilt } from 'react-tilt'; 
import { motion } from "framer-motion";

const projects = [
  {
    title: "VidhyaShare",
    desc: "A community-driven platform for exchanging skills that features real-time market value analysis and AI-powered assessment tools.",
    tech: ["React", "Node.js", "Supabase"],
    image: "/vidhyashare.png", // Ensure this file is in your 'public' folder
    liveLink: "https://vidhya-share.vercel.app/", // Replace with actual link
    repoLink: "https://github.com/Piyush954836/VidhyaShare" // Replace with actual link
  },
  {
    title: "Book My Ambulance (BMA)",
    desc: "A location-based emergency response platform enabling users to book ambulances instantly and track them in real-time.",
    tech: ["Node.js", "Leaflet.js", "MongoDB"],
    image: "/bma.png", 
    liveLink: "https://book-my-ambulance.onrender.com/",
    repoLink: "https://github.com/Piyush954836/Book-My-Ambulance"
  },
  {
    title: "Smart Internship Portal",
    desc: "An intelligent recruitment platform connecting students with employers through automated matching and streamlined application tracking.",
    tech: ["EJS", "JavaScript", "MongoDB"],
    image: "/internship.png",
    liveLink: "https://smart-internship.onrender.com",
    repoLink: "https://github.com/Piyush954836/Smart-Internship"
  },
];

const defaultOptions = {
	reverse:        false,
	max:            15,
	perspective:    1000,
	scale:          1.02,
	speed:          1000,
	transition:     true,
	axis:           null,
	reset:          true,
	easing:         "cubic-bezier(.03,.98,.52,.99)",
}

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           className="mb-12 text-center"
        >
            <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
            <p className="text-secondary">A selection of my recent work.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Tilt key={index} options={defaultOptions} className="h-full">
              <div className="h-full group bg-surface rounded-2xl p-5 border border-white/5 cursor-default hover:border-primary/50 transition-colors flex flex-col">
                
                {/* Project Image */}
                <div className="relative overflow-hidden rounded-xl mb-5 h-48">
                    <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                            e.target.src = "https://via.placeholder.com/400x300/1e293b/38bdf8?text=Project+Image"; // Fallback if image not found
                        }}
                    />
                    
                    {/* Overlay Links on Hover */}
                    <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                        <a 
                            href={project.repoLink} 
                            target="_blank" 
                            rel="noreferrer"
                            className="p-3 bg-white/10 rounded-full hover:bg-white/20 text-white transition-colors"
                            title="View Code"
                        >
                            <Github size={20} />
                        </a>
                        <a 
                            href={project.liveLink} 
                            target="_blank" 
                            rel="noreferrer"
                            className="p-3 bg-primary/20 text-primary rounded-full hover:bg-primary/30 transition-colors"
                            title="Live Demo"
                        >
                            <ExternalLink size={20} />
                        </a>
                    </div>
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-secondary text-sm mb-4 leading-relaxed flex-grow">
                    {project.desc}
                </p>
                
                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((t) => (
                    <span key={t} className="text-[10px] uppercase tracking-wider bg-white/5 text-secondary px-3 py-1 rounded-full border border-white/5">
                        {t}
                    </span>
                  ))}
                </div>
                
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;