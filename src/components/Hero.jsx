import React from 'react';

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-32 px-4 md:px-16 grid-bg overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-surface pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="relative z-10 max-w-[1280px] mx-auto text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-card border border-white/10 mb-8">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
          <span className="text-label-sm font-label text-secondary uppercase tracking-widest">Sistema Online v2.5</span>
        </div>
        
        <h1 className="text-[32px] md:text-headline-xl font-display font-extrabold text-on-surface mb-6 max-w-4xl tracking-tighter uppercase">
          Construindo a <br className="hidden md:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Próxima Geração</span> de SaaS
        </h1>
        
        <p className="text-body-lg font-sans text-on-surfaceVariant max-w-2xl mb-12">
          Arquitetamos plataformas escaláveis e de alta performance para empresas inovadoras. Construímos o motor que impulsiona o seu futuro digital.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-label text-label-sm uppercase tracking-widest rounded transition-all duration-300 hover:scale-105 glow-border">
            Iniciar Sequência
          </a>
          <a href="#services" className="w-full sm:w-auto px-8 py-4 bg-surface-lighter text-on-surface font-label text-label-sm uppercase tracking-widest rounded border border-white/10 hover:border-primary/50 hover:bg-surface-card transition-all duration-300">
            Ver Infraestrutura
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
