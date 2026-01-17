import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import useScrollReveal from './hooks/useScrollReveal';

const App: React.FC = () => {
  useScrollReveal();

  return (
    <>
      <ParticleBackground />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Footer />
    </>
  );
};

export default App;
