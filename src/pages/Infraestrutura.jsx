import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, CloudLightning, Activity, Settings2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Infraestrutura = () => {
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
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-secondary/15 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="relative z-10 text-center">
            <h1 className="text-[40px] md:text-headline-xl font-display font-black text-on-surface uppercase tracking-tight mb-4">Infraestrutura Cloud Nativa</h1>
            <p className="text-body-lg font-sans text-on-surfaceVariant max-w-2xl mx-auto">
              Implementação de ambientes DevOps focados em resiliência, escalabilidade automática e entrega contínua sem tempo de inatividade.
            </p>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="glass-panel p-8 rounded-xl glow-border">
            <CloudLightning className="w-10 h-10 text-secondary mb-6" />
            <h3 className="text-body-lg font-display font-bold text-on-surface mb-3">Auto-scaling & Kubernetes</h3>
            <p className="text-body-md mb-6">
              Orquestração de contêineres que reagem automaticamente a picos de tráfego, garantindo que o sistema nunca caia.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> AWS (EKS)</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> GCP (GKE)</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Multi-region Clusters</li>
            </ul>
          </div>
          
          <div className="glass-panel p-8 rounded-xl glow-border">
            <Settings2 className="w-10 h-10 text-secondary mb-6" />
            <h3 className="text-body-lg font-display font-bold text-on-surface mb-3">CI/CD Pipelines</h3>
            <p className="text-body-md mb-6">
              Automatizamos testes e deploys para que novos recursos entrem em produção rapidamente, com Zero Downtime.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> GitHub Actions</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Docker & Terraform</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Blue-Green Deployments</li>
            </ul>
          </div>

          <div className="glass-panel p-8 rounded-xl glow-border">
            <Activity className="w-10 h-10 text-secondary mb-6" />
            <h3 className="text-body-lg font-display font-bold text-on-surface mb-3">Observabilidade</h3>
            <p className="text-body-md mb-6">
              Telemetria total. Monitoramento de logs, métricas e tracing distribuído para identificar gargalos em tempo real.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Grafana & Prometheus</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Datadog</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Alertas Automatizados</li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link to="/#contact" className="inline-block px-8 py-4 bg-surface-lighter border border-white/10 text-white font-label text-label-sm uppercase tracking-widest rounded transition-all duration-300 hover:bg-surface-card hover:border-secondary">
            Requisitar Avaliação de Infraestrutura
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Infraestrutura;
