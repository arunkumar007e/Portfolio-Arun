
import React, { useEffect, Suspense, lazy } from 'react';
import { ReactLenis } from '@studio-freight/react-lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Hobbies from './components/Hobbies';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import ChatBot from './components/ChatBot';

const AeroShards = lazy(() => import('./components/AeroShards'));

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <ReactLenis root options={{ lerp: 0.05, smoothWheel: true }}>
      <div className="min-h-screen selection:bg-[var(--color-silver-gray)] selection:text-black overflow-x-hidden">

        <CustomCursor />

        {/* Animated Background */}
        <div
          className="fixed inset-0 z-0 pointer-events-none"
          style={{ backgroundColor: '#0a0810' }}
        >
          <Suspense fallback={null}>
            <AeroShards
              backgroundColor="#0a0810"
              shardColor="#896ABD"
              accentColor="#A855F7"
              placement="full"
              flow="stream"
              material="pearl"
              detail="balanced"
              interaction="repel"
              density={0.8}
              shardSize={0.95}
              glow={0.7}
              bloom={0.22}
              grain={0.025}
              chromaticAberration={0.0015}
              edgeSoftness={1.4}
            />
          </Suspense>
        </div>

        <Navbar />

        {/* Main Content */}
        <main className="relative z-10 w-full">
          <Hero />
          <TechStack />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
          <Achievements />
          <Hobbies />
          <Contact />
        </main>

        {/* Footer */}
        <footer className="relative z-10 py-8 text-center text-gray-500 border-t border-[var(--color-glass-border)] glass rounded-t-3xl mt-12 w-full backdrop-blur-xl">
          <p>
            © {new Date().getFullYear()} Arunkumar S. · Portfolio content
          </p>
        </footer>

        <ChatBot />

      </div>
    </ReactLenis>
  );
}

export default App;
