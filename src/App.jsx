import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Cursor from "./components/Cursor"; 
import CommandPalette from "./components/CommandPalette"; // <-- Import it
import LiveStats from "./components/LiveStats";
import CodingChallenges from "./components/CodingChallenges";

function App() {
  return (
    <div className="bg-background min-h-screen text-white cursor-none md:cursor-auto">
      <Cursor />
      <CommandPalette /> {/* <-- Add it here */}
      <Navbar />
      <Hero />
      <LiveStats />
      <CodingChallenges />
      <TechStack />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;