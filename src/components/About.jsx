import React from 'react';
import { PenTool, Code2, Cloud } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 px-4 md:px-16 bg-[#0e0e0f] grid-bg">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-headline-md font-display text-on-surface uppercase tracking-tight mb-4">O Motor da Couple Tech</h2>
          <p className="text-body-md font-sans text-on-surfaceVariant">Nossa abordagem sistemática de engenharia de software.</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-6">
          {/* Step 1 */}
          <div className="flex-1 glass-panel p-8 rounded-xl border-t-2 border-t-transparent hover:border-t-primary transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="text-headline-xl font-display font-black text-primary">01</span>
            </div>
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <PenTool className="text-secondary w-6 h-6" />
              <h4 className="text-body-lg font-display font-semibold text-on-surface uppercase">Design & Arquitetura</h4>
            </div>
            <p className="text-body-md font-sans text-on-surfaceVariant relative z-10">
              Projetamos todo o sistema, priorizando escalabilidade, segurança e fluxo de dados antes de escrever qualquer linha de código.
            </p>
          </div>
          
          {/* Step 2 */}
          <div className="flex-1 glass-panel p-8 rounded-xl border-t-2 border-t-transparent hover:border-t-primary transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="text-headline-xl font-display font-black text-primary">02</span>
            </div>
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <Code2 className="text-secondary w-6 h-6" />
              <h4 className="text-body-lg font-display font-semibold text-on-surface uppercase">Desenvolvimento & Iteração</h4>
            </div>
            <p className="text-body-md font-sans text-on-surfaceVariant relative z-10">
              Execução ágil com revisões rigorosas de código e testes automatizados para garantir uma implementação de alta fidelidade da arquitetura.
            </p>
          </div>
          
          {/* Step 3 */}
          <div className="flex-1 glass-panel p-8 rounded-xl border-t-2 border-t-transparent hover:border-t-primary transition-all duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="text-headline-xl font-display font-black text-primary">03</span>
            </div>
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <Cloud className="text-secondary w-6 h-6" />
              <h4 className="text-body-lg font-display font-semibold text-on-surface uppercase">Deploy & Monitoramento</h4>
            </div>
            <p className="text-body-md font-sans text-on-surfaceVariant relative z-10">
              Pipelines de deploy CI/CD contínuos combinados com telemetria e alertas abrangentes para estabilidade pós-lançamento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
