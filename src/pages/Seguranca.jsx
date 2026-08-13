import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, ShieldCheck, Lock, FileKey2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Seguranca = () => {
  return (
    <div className="min-h-screen relative bg-surface selection:bg-primary/30 selection:text-white">
      <Navbar />
      
      <main className="pt-32 pb-24 px-4 md:px-16 max-w-[1280px] mx-auto text-on-surfaceVariant">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-primary-light transition-colors font-label text-label-sm uppercase tracking-widest mb-8 group relative z-10">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Voltar ao Início
        </Link>
        
        {/* Hero Section */}
        <div className="relative mb-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-red-500/10 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-card border border-red-500/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              <span className="text-label-sm font-label text-red-400 uppercase tracking-widest">Acesso Blindado</span>
            </div>
            <h1 className="text-[40px] md:text-headline-xl font-display font-black text-on-surface uppercase tracking-tight mb-4">Segurança Corporativa & Compliance</h1>
            <p className="text-body-lg font-sans text-on-surfaceVariant max-w-2xl mx-auto">
              Proteção de dados em nível bancário e conformidade estrita com regulações globais para manter seu sistema impenetrável.
            </p>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="glass-panel p-8 rounded-xl glow-border">
            <Lock className="w-10 h-10 text-red-400 mb-6" />
            <h3 className="text-body-lg font-display font-bold text-on-surface mb-3">Criptografia & Autenticação</h3>
            <p className="text-body-md mb-6">
              Dados criptografados em trânsito e em repouso. Implementação de fluxos OIDC e MFA para acessos.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> End-to-End Encryption</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> JWT / OAuth 2.0</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> KMS Management</li>
            </ul>
          </div>
          
          <div className="glass-panel p-8 rounded-xl glow-border">
            <ShieldCheck className="w-10 h-10 text-red-400 mb-6" />
            <h3 className="text-body-lg font-display font-bold text-on-surface mb-3">Auditoria de Código</h3>
            <p className="text-body-md mb-6">
              O código passa por varreduras automatizadas antes de ir para produção, bloqueando injeções e vulnerabilidades conhecidas (OWASP Top 10).
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> SAST / DAST</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Dependabot Alerts</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> WAF Integrado</li>
            </ul>
          </div>

          <div className="glass-panel p-8 rounded-xl glow-border">
            <FileKey2 className="w-10 h-10 text-red-400 mb-6" />
            <h3 className="text-body-lg font-display font-bold text-on-surface mb-3">Compliance Regulatória</h3>
            <p className="text-body-md mb-6">
              Modelamos o banco de dados e os processos da sua empresa para estarem estritamente dentro da lei.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> LGPD (Brasil)</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> GDPR (Europa)</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> HIPAA Ready</li>
            </ul>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default Seguranca;
