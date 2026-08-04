import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Menu, X, ArrowRight } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [isClosing, setIsClosing] = useState(false);

  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const indicatorRef = useRef(null);
  const linksContainerRef = useRef(null);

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

  useGSAP(() => {
    gsap.from(".nav-logo", { opacity: 0, x: -20, duration: 0.6 });
    gsap.from(".nav-link", { opacity: 0, y: -10, duration: 0.5, stagger: 0.1 });
    gsap.from(".nav-btn", { opacity: 0, scale: 0.8, duration: 0.5, delay: 0.4 });
  }, { scope: navRef });

  useLayoutEffect(() => {
    if (linksContainerRef.current && indicatorRef.current) {
      const activeIndex = navLinks.findIndex(l => l.id === activeSection);
      if (activeIndex !== -1) {
        const links = linksContainerRef.current.querySelectorAll('.nav-link');
        const activeLink = links[activeIndex];
        if (activeLink) {
          gsap.to(indicatorRef.current, {
            x: activeLink.offsetLeft,
            width: activeLink.offsetWidth,
            opacity: 1,
            duration: 0.4,
            ease: "power3.out"
          });
        }
      }
    }
  }, [activeSection, navLinks]);

  useGSAP(() => {
    if (mobileMenuOpen && !isClosing && mobileMenuRef.current) {
      gsap.fromTo(mobileMenuRef.current,
        { opacity: 0, y: -20, filter: 'blur(10px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.4, ease: "power2.out" }
      );
    }
  }, [mobileMenuOpen, isClosing]);

  const closeMobileMenu = () => {
    setIsClosing(true);
    if (mobileMenuRef.current) {
      gsap.to(mobileMenuRef.current, {
        opacity: 0,
        y: -20,
        filter: 'blur(10px)',
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          setMobileMenuOpen(false);
          setIsClosing(false);
        }
      });
    } else {
      setMobileMenuOpen(false);
      setIsClosing(false);
    }
  };

  const toggleMobileMenu = () => {
    if (mobileMenuOpen) {
      closeMobileMenu();
    } else {
      setMobileMenuOpen(true);
    }
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'py-4 bg-secondary/60 backdrop-blur-3xl border-b border-primary/20 shadow-[0_10px_40px_rgba(0,0,0,0.5)]' 
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="nav-logo flex items-center gap-3 group cursor-default">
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
        </div>

        {/* Desktop Links */}
        <div ref={linksContainerRef} className="hidden md:flex items-center gap-2 relative">
          <div 
            ref={indicatorRef}
            className="absolute top-1 bottom-1 left-0 bg-primary/10 border border-primary/30 rounded-md pointer-events-none opacity-0"
            style={{ width: 0 }}
          />
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-link relative px-4 py-2 text-[10px] font-mono uppercase tracking-[0.2em] transition-colors group z-10 ${
                activeSection === link.id ? 'text-primary font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="relative z-10">{link.name}</span>
            </a>
          ))}
          
          <a
            href="#contato"
            className="nav-btn ml-4 btn-premium py-2 px-6 text-[10px] font-mono uppercase tracking-[0.2em] flex items-center gap-2 group border border-primary/50 hover:bg-primary/10 transition-all rounded"
          >
            Conectar_
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 group-hover:text-primary transition-all" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-primary hover:text-primary-light transition-colors relative z-50"
          onClick={toggleMobileMenu}
        >
          {mobileMenuOpen && !isClosing ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        ref={mobileMenuRef}
        className={`absolute top-full left-0 right-0 bg-secondary/95 backdrop-blur-3xl border-b border-primary/20 shadow-2xl ${mobileMenuOpen ? 'block' : 'hidden'}`}
      >
        <div className="flex flex-col p-8 gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-xs font-mono uppercase tracking-widest transition-colors ${
                activeSection === link.id ? 'text-primary' : 'text-slate-400 hover:text-white'
              }`}
              onClick={closeMobileMenu}
            >
              <span className="mr-2 opacity-50">{">"}</span> {link.name}
            </a>
          ))}
          <a 
            href="#contato"
            onClick={closeMobileMenu}
            className="btn-premium mt-4 w-full py-4 text-xs font-mono uppercase tracking-widest cyber-border text-center border border-primary/40 bg-primary/5"
          >
            Iniciar Transmissão_
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
