import React from 'react';
import { Terminal, Database, Rocket } from 'lucide-react';

const Services = () => {
  return (
    <section id="services" className="py-24 px-4 md:px-16 bg-[#0e0e0f] relative">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-headline-md font-display text-on-surface uppercase tracking-tight mb-4">Especialidades Essenciais</h2>
          <p className="text-body-md font-sans text-on-surfaceVariant">A base tecnológica das nossas soluções.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="glass-panel p-8 rounded-xl group hover:border-primary/50 transition-colors duration-300">
            <div className="w-12 h-12 bg-primary/10 rounded flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <Terminal className="text-primary w-8 h-8" />
            </div>
            <h3 className="text-body-lg font-display font-semibold text-on-surface mb-3">Arquitetura Frontend</h3>
            <p className="text-body-md text-on-surfaceVariant mb-6 h-20">Criamos interfaces reativas e de alta performance, projetadas para interações de dados complexas.</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-primary/15 text-primary text-label-sm font-label rounded-sm">React</span>
              <span className="px-3 py-1 bg-primary/15 text-primary text-label-sm font-label rounded-sm">TypeScript</span>
              <span className="px-3 py-1 bg-primary/15 text-primary text-label-sm font-label rounded-sm">Next.js</span>
            </div>
          </div>
          
          {/* Card 2 */}
          <div className="glass-panel p-8 rounded-xl group hover:border-primary/50 transition-colors duration-300">
            <div className="w-12 h-12 bg-primary/10 rounded flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <Database className="text-primary w-8 h-8" />
            </div>
            <h3 className="text-body-lg font-display font-semibold text-on-surface mb-3">Sistemas Backend</h3>
            <p className="text-body-md text-on-surfaceVariant mb-6 h-20">Desenvolvimento robusto de APIs e arquiteturas de microsserviços feitas para escalar sob alta carga.</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-primary/15 text-primary text-label-sm font-label rounded-sm">Node.js</span>
              <span className="px-3 py-1 bg-primary/15 text-primary text-label-sm font-label rounded-sm">Go</span>
              <span className="px-3 py-1 bg-primary/15 text-primary text-label-sm font-label rounded-sm">PostgreSQL</span>
            </div>
          </div>
          
          {/* Card 3 */}
          <div className="glass-panel p-8 rounded-xl group hover:border-primary/50 transition-colors duration-300">
            <div className="w-12 h-12 bg-primary/10 rounded flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
              <Rocket className="text-primary w-8 h-8" />
            </div>
            <h3 className="text-body-lg font-display font-semibold text-on-surface mb-3">Infraestrutura em Nuvem</h3>
            <p className="text-body-md text-on-surfaceVariant mb-6 h-20">Pipelines de deploy automatizados e ambientes em contêineres para lançamentos sem tempo de inatividade.</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-primary/15 text-primary text-label-sm font-label rounded-sm">Kubernetes</span>
              <span className="px-3 py-1 bg-primary/15 text-primary text-label-sm font-label rounded-sm">AWS</span>
              <span className="px-3 py-1 bg-primary/15 text-primary text-label-sm font-label rounded-sm">Docker</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
