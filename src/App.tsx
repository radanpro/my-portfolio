import { ParticleBackground } from './components/ParticleBackground';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Toaster } from './components/ui/sonner';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white overflow-x-hidden">
      <ParticleBackground />
      <Navigation />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <footer className="relative z-10 border-t border-gray-800 py-8 px-4 text-center">
        <div className="max-w-6xl mx-auto">
          <p className="text-gray-500">
            © 2025 ABDULRAHMAN Radan. Built with passion for data and AI.
          </p>
        </div>
      </footer>

      <Toaster position="bottom-right" />
    </div>
  );
}
