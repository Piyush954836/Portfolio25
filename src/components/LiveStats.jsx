import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Star, GitFork, Users, Code, Loader } from "lucide-react";

const LiveStats = () => {
  // Replace this with your actual GitHub username
  const USERNAME = "Piyush954836"; 
  
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(`https://api.github.com/users/${USERNAME}`);
        const data = await response.json();
        setStats(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching GitHub stats:", error);
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="py-20 flex justify-center text-primary">
        <Loader className="animate-spin" size={40} />
      </div>
    );
  }

  return (
    <section id="stats" className="py-20 px-6 bg-surface/30 border-y border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          
          {/* Left Side: Profile Card */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full md:w-1/3 bg-background border border-white/10 p-8 rounded-2xl shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Github size={120} />
            </div>
            
            <div className="flex items-center gap-4 mb-6">
                <img 
                    src={stats.avatar_url} 
                    alt="Profile" 
                    className="w-20 h-20 rounded-full border-2 border-primary" 
                />
                <div>
                    <h3 className="text-xl font-bold">{stats.name || stats.login}</h3>
                    <p className="text-secondary text-sm">@{stats.login}</p>
                </div>
            </div>

            <p className="text-gray-400 mb-6 text-sm italic">"{stats.bio || "Building cool things..."}"</p>

            <div className="grid grid-cols-2 gap-4">
                <StatItem icon={<Code size={16} />} label="Repos" value={stats.public_repos} />
                <StatItem icon={<Users size={16} />} label="Followers" value={stats.followers} />
            </div>
          </motion.div>

          {/* Right Side: Contribution Graph & Activity */}
          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.5 }}
             className="w-full md:w-2/3"
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="text-primary">Live</span> Coding Activity
            </h3>
            
            {/* Real-time Contribution Graph via Third-Party API */}
            <div className="bg-background border border-white/10 p-4 rounded-xl mb-6 overflow-hidden">
                <p className="text-xs text-secondary mb-4">My contributions over the last year</p>
                <img 
                    src={`https://ghchart.rshah.org/${stats.primary ? stats.primary : "38bdf8"}/${USERNAME}`} 
                    alt="GitHub Contribution Graph"
                    className="w-full"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="bg-surface p-4 rounded-xl border border-white/5 flex items-center justify-between">
                   <div>
                       <p className="text-xs text-secondary mb-1">Total Stars Earned</p>
                       <p className="text-2xl font-bold text-yellow-400">
                        {/* Note: Standard API doesn't give total stars directly without iterating repos, 
                            so we hardcode or use a different endpoint. For now, let's assume a static placeholder or fetch later. 
                            To keep it simple: */}
                            12+
                       </p>
                   </div>
                   <Star className="text-yellow-400 opacity-20" size={40} />
               </div>
               
               <a 
                 href={stats.html_url} 
                 target="_blank" 
                 rel="noreferrer"
                 className="bg-primary/10 hover:bg-primary/20 transition-colors p-4 rounded-xl border border-primary/20 flex items-center justify-center gap-2 text-primary font-bold cursor-pointer"
               >
                   Visit GitHub Profile <Github size={18} />
               </a>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Helper Component for small stats
const StatItem = ({ icon, label, value }) => (
    <div className="bg-surface/50 p-3 rounded-lg flex items-center gap-3">
        <div className="text-primary">{icon}</div>
        <div>
            <p className="text-xs text-secondary">{label}</p>
            <p className="font-bold">{value}</p>
        </div>
    </div>
);

export default LiveStats;