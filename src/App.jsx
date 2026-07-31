import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import SmoothScroll from './components/SmoothScroll';
import SectionTransition from './components/SectionTransition';

function App() {
  return (
    <SmoothScroll>
      <div className="min-h-screen relative bg-secondary selection:bg-primary/30 selection:text-white cursor-none">
        <CustomCursor />
      
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />
        <SectionTransition />
        <Services />
        <SectionTransition />
        <About />
        <SectionTransition />
        <Portfolio />
        <SectionTransition />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
    </SmoothScroll>
  );
}

export default App;
