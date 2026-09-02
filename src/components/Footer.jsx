import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="relative z-10 bg-[#131314] dark:bg-[#0e0e0f] border-t border-white/5 w-full px-4 md:px-16 py-12">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-start gap-6">
        <div className="mb-8 md:mb-0">
          <span className="text-headline-md font-display font-black text-on-surface uppercase tracking-tighter">COUPLE TECH</span>
          <p className="text-label-sm font-label text-on-surfaceVariant mt-2 max-w-xs">Engenharia de alta performance para a web moderna.</p>
        </div>
        
        <div className="flex flex-wrap gap-12">
          <div>
            <h5 className="text-label-sm font-label text-on-surface font-bold uppercase tracking-widest mb-4">Divisões</h5>
            <ul className="space-y-2">
              <li><Link className="text-label-sm font-label text-on-surfaceVariant hover:text-primary transition-colors" to="/arquitetura">Arquitetura</Link></li>
              <li><Link className="text-label-sm font-label text-on-surfaceVariant hover:text-primary transition-colors" to="/infraestrutura">Infraestrutura</Link></li>
              <li><Link className="text-label-sm font-label text-on-surfaceVariant hover:text-primary transition-colors" to="/seguranca">Segurança</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-label-sm font-label text-on-surface font-bold uppercase tracking-widest mb-4">Conectar</h5>
            <ul className="space-y-2">
              <li><Link className="text-label-sm font-label text-on-surfaceVariant hover:text-primary transition-colors" to="/status">Status do Sistema</Link></li>
              <li><a className="text-label-sm font-label text-on-surfaceVariant hover:text-primary transition-colors" href="/#contact">Iniciar Contato</a></li>
              <li><Link to="/login" className="text-[10px] font-label text-on-surfaceVariant/10 hover:text-primary transition-colors uppercase tracking-widest mt-4 inline-block">Área Restrita</Link></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="max-w-[1280px] mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-label-sm font-label text-on-surfaceVariant/50">
        <span>© {new Date().getFullYear()} Couple Tech. Todos os direitos reservados.</span>
        <div className="flex gap-4 mt-4 md:mt-0">
          <Link className="hover:text-primary transition-colors" to="/privacy">Protocolo de Privacidade</Link>
          <Link className="hover:text-primary transition-colors" to="/terms">Termos de Serviço</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
