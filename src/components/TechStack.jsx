const techs = ["React", "JavaScript", "TypeScript", "Tailwind CSS", "Node.js", "Supabase", "Git", "MongoDB"];

const TechStack = () => {
  return (
    <section id="tech" className="py-20 bg-surface/50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-center text-3xl font-bold mb-12">Technologies I Use</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {techs.map((tech, index) => (
            <div key={index} className="bg-background border border-white/5 p-4 rounded-xl text-center hover:border-primary/50 transition-colors">
              <span className="font-semibold text-secondary">{tech}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;