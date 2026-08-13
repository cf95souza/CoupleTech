import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Box, CheckCircle, Database, Layers } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Arquitetura = () => {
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
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="relative z-10 text-center">
            <h1 className="text-[40px] md:text-headline-xl font-display font-black text-on-surface uppercase tracking-tight mb-4">Arquitetura de Alta Fidelidade</h1>
            <p className="text-body-lg font-sans text-on-surfaceVariant max-w-2xl mx-auto">
              Desenvolvimento orientado a domínio e padrões de projeto avançados para garantir que sua plataforma seja construída sobre alicerces inabaláveis.
            </p>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="glass-panel p-8 rounded-xl glow-border">
            <Layers className="w-10 h-10 text-primary mb-6" />
            <h3 className="text-headline-md font-display font-bold text-on-surface mb-4">Frontend Escalável</h3>
            <p className="text-body-md mb-6">
              Interfaces reativas focadas em performance e acessibilidade. Utilizamos arquiteturas baseadas em componentes independentes para garantir manutenção simplificada e escalabilidade em times grandes.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-secondary" /> React, Next.js e TypeScript</li>
              <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-secondary" /> Design Systems Modulares</li>
              <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-secondary" /> Micro-frontends Corporativos</li>
            </ul>
          </div>
          
          <div className="glass-panel p-8 rounded-xl glow-border">
            <Database className="w-10 h-10 text-primary mb-6" />
            <h3 className="text-headline-md font-display font-bold text-on-surface mb-4">Sistemas Backend</h3>
            <p className="text-body-md mb-6">
              APIs construídas para suportar milhares de requisições por segundo. Aplicamos microsserviços e Event-Driven Architecture (EDA) para fluxos de dados massivos.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-secondary" /> Node.js, Go e Python</li>
              <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-secondary" /> Bancos Relacionais e NoSQL</li>
              <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-secondary" /> Filas de Mensageria (Kafka/RabbitMQ)</li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link to="/#contact" className="inline-block px-8 py-4 bg-primary text-white font-label text-label-sm uppercase tracking-widest rounded transition-all duration-300 hover:scale-105 glow-border">
            Falar com um Arquiteto
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Arquitetura;
