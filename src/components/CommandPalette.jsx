import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { 
  Github, Linkedin, Mail, User, Code, Home, Laptop, 
  Trophy, Activity, Target 
} from "lucide-react";

const CommandPalette = () => {
  const [open, setOpen] = useState(false);

  // 1. Toggle the menu when ⌘K or Ctrl+K is pressed
  useEffect(() => {
    const down = (e) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  // 2. Helper to run actions and close the menu
  const runCommand = (command) => {
    setOpen(false);
    command();
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Global Command Menu"
      className="fixed inset-0 z-[99] bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setOpen(false)} // Close when clicking background
    >
      <div 
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
        className="w-full max-w-lg bg-surface border border-white/10 rounded-xl shadow-2xl overflow-hidden"
      >
        {/* Search Input */}
        <Command.Input 
          placeholder="Type a command or search..."
          className="w-full bg-transparent border-none p-4 text-lg text-white placeholder:text-secondary focus:outline-none border-b border-white/5"
        />

        {/* Results List */}
        <Command.List className="p-2 max-h-[300px] overflow-y-auto custom-scrollbar">
          <Command.Empty className="p-4 text-center text-secondary text-sm">
            No results found.
          </Command.Empty>

          {/* Navigation Section */}
          <Command.Group heading="Navigation" className="text-xs text-secondary font-medium mb-2 px-2 mt-2">
            <Item icon={<Home size={16}/>} text="Go Home" action={() => document.getElementById('home').scrollIntoView({ behavior: 'smooth' })} runCommand={runCommand} />
            <Item icon={<Activity size={16}/>} text="Live Stats" action={() => document.getElementById('stats').scrollIntoView({ behavior: 'smooth' })} runCommand={runCommand} />
            <Item icon={<Trophy size={16}/>} text="Competitive Programming" action={() => document.getElementById('cp-stats').scrollIntoView({ behavior: 'smooth' })} runCommand={runCommand} />
            <Item icon={<Code size={16}/>} text="View Tech Stack" action={() => document.getElementById('tech').scrollIntoView({ behavior: 'smooth' })} runCommand={runCommand} />
            <Item icon={<Laptop size={16}/>} text="See Projects" action={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })} runCommand={runCommand} />
            <Item icon={<User size={16}/>} text="Contact Me" action={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })} runCommand={runCommand} />
          </Command.Group>

          {/* Social Links */}
          <Command.Group heading="Social" className="text-xs text-secondary font-medium mb-2 px-2 mt-4">
            <Item icon={<Github size={16}/>} text="GitHub" action={() => window.open('https://github.com/your-username', '_blank')} runCommand={runCommand} />
            <Item icon={<Linkedin size={16}/>} text="LinkedIn" action={() => window.open('https://linkedin.com/in/your-username', '_blank')} runCommand={runCommand} />
          </Command.Group>

          {/* Coding Profiles (New) */}
          <Command.Group heading="Coding Profiles" className="text-xs text-secondary font-medium mb-2 px-2 mt-4">
             <Item icon={<Code size={16}/>} text="LeetCode Profile" action={() => window.open('https://leetcode.com/piyush_rana9548', '_blank')} runCommand={runCommand} />
             <Item icon={<Trophy size={16}/>} text="HackerRank Profile" action={() => window.open('https://www.hackerrank.com/panwarpiyush653', '_blank')} runCommand={runCommand} />
             <Item icon={<Target size={16}/>} text="Code Studio Profile" action={() => window.open('https://www.codingninjas.com/studio/profile/piyushpanwar', '_blank')} runCommand={runCommand} />
          </Command.Group>
          
          {/* Actions */}
          <Command.Group heading="Actions" className="text-xs text-secondary font-medium mb-2 px-2 mt-4">
             <Item 
                icon={<Mail size={16}/>} 
                text="Copy Email Address" 
                action={() => {
                    navigator.clipboard.writeText("your.email@example.com"); // Update this with your real email
                    alert("Email copied to clipboard!");
                }} 
                runCommand={runCommand} 
             />
          </Command.Group>

        </Command.List>

        <div className="p-2 border-t border-white/5 text-[10px] text-secondary flex justify-end gap-2">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
        </div>
      </div>
    </Command.Dialog>
  );
};

// Helper Component for List Items
const Item = ({ icon, text, action, runCommand }) => {
  return (
    <Command.Item
      onSelect={() => runCommand(action)}
      className="flex items-center gap-3 p-3 rounded-lg text-sm text-gray-300 hover:bg-white/5 hover:text-white cursor-pointer aria-selected:bg-white/10 aria-selected:text-white transition-all"
    >
      {icon}
      <span>{text}</span>
    </Command.Item>
  );
};

export default CommandPalette;