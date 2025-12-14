import { motion } from "framer-motion";
import { ExternalLink, Trophy, Target, Code, Database, Terminal } from "lucide-react";

const CodingChallenges = () => {
  
  // ------------------------------------------------------
  // SIMPLE CONFIGURATION
  // Just update your usernames below.
  // ------------------------------------------------------
  const PROFILES = [
    {
      platform: "LeetCode",
      username: "piyush_rana9548",
      url: "https://leetcode.com/piyush_rana9548",
      icon: <Code size={28} />,
      color: "text-yellow-500",
      borderHover: "hover:border-yellow-500/50",
      description: "My primary platform for practicing Data Structures & Algorithms. I solve problems daily to sharpen my logic and optimization skills."
    },
    {
      platform: "HackerRank",
      username: "panwarpiyush653",
      url: "https://www.hackerrank.com/panwarpiyush653",
      icon: <Trophy size={28} />,
      color: "text-green-500",
      borderHover: "hover:border-green-500/50",
      description: "I use HackerRank to test my proficiency in specific languages like JavaScript and C++, and to practice SQL queries in a rigorous environment."
    },
    {
      platform: "Code Studio",
      username: "piyushpanwar",
      url: "https://www.codingninjas.com/studio/profile/piyushpanwar",
      icon: <Target size={28} />,
      color: "text-orange-500",
      borderHover: "hover:border-orange-500/50",
      description: "Coding Ninjas' platform where I participate in weekend contests and follow structured guided paths for interview preparation."
    }
  ];

  return (
    <section id="cp-stats" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Competitive Programming</h2>
          <p className="text-secondary max-w-xl mx-auto">
            I am actively involved in the coding community across multiple platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROFILES.map((profile, index) => (
            <div 
              key={index} 
              className={`bg-surface border border-white/10 rounded-xl p-6 ${profile.borderHover} transition-colors group flex flex-col h-full`}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className={`text-xl font-bold text-white group-hover:${profile.color.replace('text-', 'text-')} transition-colors`}>
                    {profile.platform}
                  </h3>
                  <p className="text-xs text-secondary">@{profile.username}</p>
                </div>
                <div className={profile.color}>
                  {profile.icon}
                </div>
              </div>

              {/* Description instead of fake stats */}
              <p className="text-sm text-secondary leading-relaxed mb-6 flex-grow">
                {profile.description}
              </p>

              <a 
                href={profile.url} 
                target="_blank" 
                rel="noreferrer" 
                className="mt-auto flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors"
              >
                View Profile <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingChallenges;