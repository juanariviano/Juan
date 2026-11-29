import Navigation from "./components/layout/Navigation";
import Hero from "./components/sections/Hero";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Hackathons from "./components/sections/hackathons/Hackathons";
import About from "./components/sections/About";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import WallDecor from "./components/decor/WallDecor";
import PencilCursor from "./components/decor/PencilCursor";

function App() {
  return (
    <div className="paper-bg relative min-h-[100dvh] w-full overflow-x-clip text-nb-ink">
      <WallDecor />
      <PencilCursor />
      <Navigation />
      <main className="relative z-[1]">
        <Hero />
        <Experience />
        <Projects />
        <Hackathons />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
