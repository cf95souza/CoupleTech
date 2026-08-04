import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Code, Globe, Send, ArrowUp, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Footer = () => {
  const footerRef = useRef(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useGSAP(() => {
    gsap.from(".footer-brand", {
      scrollTrigger: { trigger: ".footer-content", start: "top 90%", once: true },
      opacity: 0, y: 20, duration: 0.8
    });
    
    gsap.from(".footer-desc", {
      scrollTrigger: { trigger: ".footer-content", start: "top 90%", once: true },
      opacity: 0, duration: 0.8, delay: 0.1
    });

    gsap.from(".footer-social", {
      scrollTrigger: { trigger: ".footer-content", start: "top 90%", once: true },
      opacity: 0, scale: 0.8, duration: 0.6, stagger: 0.1, delay: 0.2
    });

    gsap.from(".footer-nav", {
      scrollTrigger: { trigger: ".footer-content", start: "top 90%", once: true },
      opacity: 0, y: 20, duration: 0.8, delay: 0.3
    });

    gsap.from(".footer-docs", {
      scrollTrigger: { trigger: ".footer-content", start: "top 90%", once: true },
      opacity: 0, y: 20, duration: 0.8, delay: 0.4
    });
  }, { scope: footerRef });

  return (
    <footer ref={footerRef} className="bg-secondary pt-32 pb-12 relative overflow-hidden">
      {/* Background Generativo Simplificado (Wave/Glows) */}
      <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />
      
      {/* Ondas Generativas */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
      <div className="absolute top-0 left-1/4 right-1/4 h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 opacity-30" />
      <div className="absolute top-0 left-1/2 right-1/4 h-[300px] bg-violet/20 blur-[100px] rounded-full pointer-events-none -translate-y-1/2 opacity-20" />
      
      <div className="footer-content max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="md:col-span-2">
            <div className="footer-brand flex items-center gap-3 mb-8 group cursor-default">
              <div className="w-10 h-10 bg-primary/10 border border-primary/40 rounded flex items-center justify-center font-mono font-bold text-primary shadow-[0_0_15px_rgba(0,217,255,0.2)] relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative z-10">3</span>
              </div>
              <span className="text-2xl font-display font-bold tracking-tighter text-white group-hover:text-primary transition-colors duration-300">
                307<span className="text-primary hover-glitch inline-block">tech</span>
              </span>
            </div>
            
            <p className="footer-desc text-slate-400 max-w-sm mb-10 leading-relaxed text-sm font-sans">
              Projetando o futuro da web através de arquiteturas digitais avançadas, experiências 3D e engenharia de precisão.
            </p>
            
            <div className="flex gap-4">
              {[Code, Globe, Send].map((Icon, i) => (
                <button 
                  key={i}
                  className="footer-social relative w-12 h-12 rounded bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 hover:text-primary overflow-hidden group"
                >
                  {/* Hover Ripple */}
                  <span className="absolute inset-0 bg-primary/20 rounded scale-0 group-hover:scale-100 transition-transform duration-300 ease-out origin-center rounded-full" />
                  <Icon className="w-5 h-5 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                </button>
              ))}
            </div>
          </div>

          <div className="footer-nav">
            <h4 className="text-[10px] font-mono font-bold text-white uppercase tracking-[0.3em] mb-8 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
              Indice_Navegacao
            </h4>
            <ul className="space-y-4">
              {['Início', 'Serviços', 'Sobre', 'Portfólio', 'Contato'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-slate-500 hover:text-primary transition-colors text-xs font-mono uppercase tracking-widest relative group inline-block overflow-hidden">
                    <span className="relative z-10">{item}</span>
                    <span className="absolute left-0 bottom-0 w-full h-[1px] bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-docs">
            <h4 className="text-[10px] font-mono font-bold text-white uppercase tracking-[0.3em] mb-8 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-violet/50" />
              Documentos_Sistema
            </h4>
            <ul className="space-y-4">
              {['Privacidade', 'Termos_Uso', 'Cookies', 'API_v3.0'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-500 hover:text-white transition-colors text-xs font-mono uppercase tracking-widest relative group inline-block overflow-hidden">
                    <span className="relative z-10">{item}</span>
                    <span className="absolute left-0 bottom-0 w-full h-[1px] bg-white/50 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Base */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-8">
            <p className="text-slate-600 text-[10px] font-mono tracking-widest uppercase">
              &copy; {new Date().getFullYear()} 307TECH_SYSTEM_v3.0 // DIREITOS_RESERVADOS
            </p>
            
            {/* System Status Elaborado */}
            <div className="flex items-center gap-3 text-[10px] font-mono px-3 py-1.5 rounded-full bg-primary/5 border border-primary/20 shadow-[0_0_15px_rgba(0,217,255,0.1)]">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </div>
              <span className="text-primary uppercase tracking-[0.2em] font-bold">CORE_SYSTEM_ONLINE</span>
              <Zap className="w-3 h-3 text-primary animate-pulse ml-1" />
            </div>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-4 text-[10px] font-mono font-bold text-slate-500 hover:text-primary transition-all group uppercase tracking-[0.2em]"
          >
            Voltar_ao_Topo
            <div className="w-12 h-12 rounded border border-white/10 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/10 transition-all shadow-[0_0_0_rgba(0,217,255,0)] group-hover:shadow-[0_0_20px_rgba(0,217,255,0.3)]">
              <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
