import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import About from '../components/About';
import Portfolio from '../components/Portfolio';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import DivisionsBanner from '../components/DivisionsBanner';
import InteractiveArtifact3D from '../components/InteractiveArtifact3D';

const Home = () => {
  return (
    <div className="min-h-screen relative bg-surface selection:bg-primary/30 selection:text-white">
      {/* 3D Scroll Artifact */}
      <InteractiveArtifact3D />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <DivisionsBanner />
        <About />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
