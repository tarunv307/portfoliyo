import { MotionConfig } from 'framer-motion';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { LaptopScene } from './components/LaptopScene';
import { GitHubProjects } from './components/GitHubProjects';
import { Skills } from './components/Skills';
import { Achievements } from './components/Achievements';
import { About } from './components/About';
import { Contact } from './components/Contact';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-cream-50 text-ink-900">
        <Navigation />

        <main>
          <Hero />
          <LaptopScene />
          <GitHubProjects />
          <Skills />
          <Achievements />
          <About />
        </main>

        <Contact />
      </div>
    </MotionConfig>
  );
}

export default App;
