import React, { Suspense, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Layout, Database, Smartphone, Globe, BarChart3, Cloud, ArrowRight } from 'lucide-react';
import TiltCard from './TiltCard';
import { usePerformance } from '../hooks/usePerformance';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MiniParticles = React.lazy(() => import('./MiniParticles'));

const services = [
  {
    icon: Globe,
    title: 'Interfaces High-End',
    desc: 'Desenvolvimento de ecossistemas web com foco em performance extrema e design de vanguarda.',
    color: 'bg-primary/20 text-primary'
  },
  {
    icon: Layout,
    title: 'Arquiteturas Escaláveis',
    desc: 'Engenharia de sistemas robustos e dashboards inteligentes para automação de fluxos críticos.',
    color: 'bg-accent/20 text-accent'
  },
  {
    icon: Smartphone,
    title: 'Mobile Experience',
    desc: 'Desenvolvimento de aplicações nativas e PWA que expandem os limites da interação mobile.',
    color: 'bg-primary/20 text-primary'
  },
  {
    icon: Database,
    title: 'Integração de Dados',
    desc: 'Conexão de infraestruturas complexas e APIs com segurança de dados de última geração.',
    color: 'bg-accent/20 text-accent'
  },
  {
    icon: Cloud,
    title: 'Infraestrutura Cloud',
    desc: 'Sistemas distribuídos em nuvem com alta disponibilidade e protocolos de redundância.',
    color: 'bg-primary/20 text-primary'
  },
  {
    icon: BarChart3,
    title: 'Neural SEO',
    desc: 'Otimização de algoritmos para dominância de mercado e visibilidade orgânica absoluta.',
    color: 'bg-accent/20 text-accent'
  }
];

const Services = () => {
  const { isLowEnd } = usePerformance();
  const sectionRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".services-header",
        start: "top 80%",
        once: true
      }
    });

    tl.fromTo(".services-tag", { opacity: 0 }, { opacity: 1, duration: 0.8 });
    tl.fromTo(".services-title", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.6");
    tl.fromTo(".services-desc", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.6");

    gsap.fromTo(".service-card", 
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 80%",
          once: true
        }
      }
    );
  }, { scope: sectionRef });

  return (
    <section id="servicos" ref={sectionRef} className="py-24 relative overflow-hidden bg-secondary">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-cyber-grid opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="services-header text-center mb-20">
          <div className="services-tag flex items-center justify-center gap-2 mb-4">
            <span className="h-[1px] w-8 bg-primary/40"></span>
            <span className="text-primary font-mono text-[10px] uppercase tracking-[0.3em]">Especialidades_Base</span>
            <span className="h-[1px] w-8 bg-primary/40"></span>
          </div>
          <h2 className="services-title text-4xl md:text-5xl font-display font-bold text-white mb-6 tracking-tighter">
            Soluções Tecnológicas <br />
            <span className="text-gradient">Engineered by 307tech.</span>
          </h2>
          <p className="services-desc text-slate-500 max-w-2xl mx-auto font-sans text-sm">
            Desenvolvemos infraestruturas digitais robustas com foco em escalabilidade e design centrado na experiência tecnológica.
          </p>
        </div>

        <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="service-card">
              <TiltCard className="h-full" intensity={12}>
                <div className="glass-card p-10 h-full group relative border border-white/5 hover:border-primary/20 overflow-hidden">
                  {/* Mini Particles Background */}
                  {!isLowEnd && (
                    <Suspense fallback={null}>
                      <MiniParticles color={i % 2 === 0 ? '#00D9FF' : '#8B5CF6'} count={25} />
                    </Suspense>
                  )}
                  
                  {/* ID Tag */}
                  <div className="absolute top-4 right-4 font-mono text-[8px] text-slate-700 tracking-tighter z-10">
                    ID: 00{i + 1} // SIS_SERVICO
                  </div>
                  
                  {/* Icon with hologram flicker */}
                  <div className={`w-14 h-14 rounded flex items-center justify-center mb-10 relative group-hover:scale-110 transition-transform duration-500 neon-box hologram ${service.color.replace('500', 'primary').replace('400', 'white')}`}>
                    <div className="absolute inset-0 bg-primary/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    <service.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors relative z-10" />
                  </div>
                  
                  {/* Title with glitch */}
                  <h3 
                    className="text-lg font-display font-bold text-white mb-4 tracking-tight group-hover:text-primary transition-colors glitch-text relative"
                    data-text={service.title.toUpperCase()}
                  >
                    {service.title.toUpperCase()}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-slate-500 text-xs leading-relaxed mb-10 font-sans group-hover:text-slate-400 transition-colors">
                    {service.desc}
                  </p>
                  
                  {/* CTA */}
                  <div className="flex items-center gap-3 text-[10px] font-mono font-bold text-primary uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-all">
                    <span className="w-4 h-[1px] bg-primary"></span>
                    EXECUTAR_ACAO
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
