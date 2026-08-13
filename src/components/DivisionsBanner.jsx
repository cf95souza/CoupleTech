import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, CloudLightning, ShieldCheck, ArrowRight } from 'lucide-react';

const DivisionsBanner = () => {
  const divisions = [
    {
      name: 'Arquitetura',
      path: '/arquitetura',
      icon: <Layers className="w-6 h-6 text-primary group-hover:text-white transition-colors" />,
      color: 'hover:bg-primary',
      borderColor: 'border-primary/20 hover:border-primary'
    },
    {
      name: 'Infraestrutura',
      path: '/infraestrutura',
      icon: <CloudLightning className="w-6 h-6 text-secondary group-hover:text-white transition-colors" />,
      color: 'hover:bg-secondary',
      borderColor: 'border-secondary/20 hover:border-secondary'
    },
    {
      name: 'Segurança',
      path: '/seguranca',
      icon: <ShieldCheck className="w-6 h-6 text-red-400 group-hover:text-white transition-colors" />,
      color: 'hover:bg-red-500',
      borderColor: 'border-red-500/20 hover:border-red-500'
    }
  ];

  return (
    <section className="w-full border-y border-white/5 bg-surface-card/30 backdrop-blur-md relative z-20">
      <div className="max-w-[1280px] mx-auto px-4 md:px-16 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left shrink-0">
            <h3 className="text-label-sm font-label uppercase tracking-widest text-on-surfaceVariant">
              Explorar Divisões
            </h3>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-end gap-4 w-full">
            {divisions.map((div, idx) => (
              <Link 
                key={idx}
                to={div.path}
                className={`flex items-center gap-3 px-6 py-3 rounded-full border bg-surface/50 transition-all duration-300 group ${div.borderColor} ${div.color}`}
              >
                {div.icon}
                <span className="font-display font-semibold text-on-surface group-hover:text-white transition-colors">
                  {div.name}
                </span>
                <ArrowRight className="w-4 h-4 text-on-surfaceVariant group-hover:text-white group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DivisionsBanner;
