import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  const navLinks = [
    { name: 'Início', href: '#inicio', id: 'inicio' },
    { name: 'Serviços', href: '#servicos', id: 'servicos' },
    { name: 'Sobre', href: '#sobre', id: 'sobre' },
    { name: 'Portfólio', href: '#portfolio', id: 'portfolio' },
    { name: 'Contato', href: '#contato', id: 'contato' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Detecção de seção ativa
      const sections = navLinks.map(link => document.getElementById(link.id)).filter(Boolean);
      let currentSection = 'inicio';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
          currentSection = section.id;
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'py-4 bg-secondary/60 backdrop-blur-3xl border-b border-primary/20 shadow-[0_10px_40px_rgba(0,0,0,0.5)]' 
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 group cursor-default"
        >
          {/* Logo 3D Animado */}
          <div className="relative w-10 h-10 flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/20 border border-primary/40 rounded group-hover:rotate-180 transition-transform duration-700 ease-in-out" />
            <div className="absolute inset-0 border border-violet/40 rounded group-hover:-rotate-180 transition-transform duration-700 ease-in-out rotate-45" />
            <span className="relative z-10 font-mono font-bold text-primary group-hover:text-white transition-colors duration-300">
              3
            </span>
          </div>
          <span className="text-xl font-display font-bold tracking-tighter text-white">
            307<span className="text-primary hover-glitch inline-block">tech</span>
          </span>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative px-4 py-2 text-[10px] font-mono uppercase tracking-[0.2em] transition-colors group ${
                activeSection === link.id ? 'text-primary font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              {activeSection === link.id && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute inset-0 bg-primary/10 border border-primary/30 rounded-md"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{link.name}</span>
            </motion.a>
          ))}
          
          <motion.a
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            href="#contato"
            className="ml-4 btn-premium py-2 px-6 text-[10px] font-mono uppercase tracking-[0.2em] flex items-center gap-2 group border border-primary/50 hover:bg-primary/10 transition-all rounded"
          >
            Conectar_
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 group-hover:text-primary transition-all" />
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-primary hover:text-primary-light transition-colors relative z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            className="absolute top-full left-0 right-0 bg-secondary/95 backdrop-blur-3xl border-b border-primary/20 shadow-2xl"
          >
            <div className="flex flex-col p-8 gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-xs font-mono uppercase tracking-widest transition-colors ${
                    activeSection === link.id ? 'text-primary' : 'text-slate-400 hover:text-white'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="mr-2 opacity-50">{">"}</span> {link.name}
                </a>
              ))}
              <a 
                href="#contato"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-premium mt-4 w-full py-4 text-xs font-mono uppercase tracking-widest cyber-border text-center border border-primary/40 bg-primary/5"
              >
                Inciar Transmissão_
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
