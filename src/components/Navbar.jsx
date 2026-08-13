import React from 'react';
import { Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="bg-surface/60 backdrop-blur-xl dark:bg-surface-container-lowest/60 docked full-width top-0 sticky border-b border-white/10 shadow-2xl z-50">
      <div className="flex justify-between items-center w-full px-4 md:px-16 py-4 max-w-[1280px] mx-auto">
        <div className="flex items-center gap-2">
          <a href="/" className="flex items-center gap-2">
            <span className="text-headline-md font-display font-black tracking-tighter text-on-surface uppercase">
              COUPLE TECH
            </span>
          </a>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a className="text-primary font-bold border-b-2 border-primary pb-1 text-label-sm font-label uppercase tracking-widest hover:text-primary transition-colors duration-300" href="/#services">
            Especialidades
          </a>
          <a className="text-on-surfaceVariant/80 font-medium text-label-sm font-label uppercase tracking-widest hover:text-primary transition-colors duration-300" href="/#portfolio">
            Projetos
          </a>
          <a className="text-on-surfaceVariant/80 font-medium text-label-sm font-label uppercase tracking-widest hover:text-primary transition-colors duration-300" href="/#about">
            Processo
          </a>
        </nav>
        <div className="flex items-center gap-4">
          <a href="/#contact" className="hidden md:flex items-center gap-2 px-6 py-2 bg-primary-dark/20 text-primary-light rounded font-label text-label-sm uppercase tracking-widest hover:bg-primary hover:text-white transition-all duration-300 glow-border">
            Iniciar Projeto
          </a>
          <button className="md:hidden text-on-surface hover:text-primary transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
