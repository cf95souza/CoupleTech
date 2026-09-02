import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fallback / Default project just in case the DB is empty
  const defaultProject = {
    id: 'default',
    title: 'Projeto: Vanguard',
    description: 'Uma reformulação arquitetônica completa para uma plataforma de logística de alto volume. Implementamos um motor de rastreamento em tempo real e um backend em microsserviços, reduzindo a latência em 40% e aumentando a capacidade de usuários simultâneos em 300%.',
    metric1_value: '40%',
    metric1_label: 'Redução de Latência',
    metric2_value: '300%',
    metric2_label: 'Aumento de Capacidade',
    image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
    live_url: '#'
  };

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data, error } = await supabase
          .from('portfolio_projects')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.error("Error fetching projects:", error);
        } else if (data && data.length > 0) {
          setProjects(data);
        }
      } catch (err) {
        console.error("Unexpected error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const displayProjects = projects.length > 0 ? projects : [defaultProject];

  if (loading) {
    return (
      <section id="portfolio" className="py-24 px-4 md:px-16 bg-surface flex justify-center items-center min-h-[500px]">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
      </section>
    );
  }

  return (
    <section id="portfolio" className="py-24 px-4 md:px-16 bg-surface">
      <div className="max-w-[1280px] mx-auto space-y-32">
        {displayProjects.map((project, index) => {
          // Alternar o layout: Projetos ímpares (index 0, 2) têm a imagem na direita, projetos pares (1, 3) na esquerda.
          const isImageRight = index % 2 === 0;

          return (
            <div key={project.id} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className={`order-2 ${isImageRight ? 'lg:order-1' : 'lg:order-2'}`}>
                <h2 className="text-[32px] md:text-headline-lg font-display font-bold text-on-surface mb-6 uppercase tracking-tight">
                  {project.title}
                </h2>
                <p className="text-body-lg font-sans text-on-surfaceVariant mb-8">
                  {project.description}
                </p>
                <div className="grid grid-cols-2 gap-6 mb-10">
                  <div className="border-l-2 border-primary pl-4">
                    <div className="text-headline-md font-display text-primary font-bold">{project.metric1_value}</div>
                    <div className="text-label-sm font-label text-on-surfaceVariant uppercase">{project.metric1_label}</div>
                  </div>
                  <div className="border-l-2 border-primary pl-4">
                    <div className="text-headline-md font-display text-primary font-bold">{project.metric2_value}</div>
                    <div className="text-label-sm font-label text-on-surfaceVariant uppercase">{project.metric2_label}</div>
                  </div>
                </div>
                {project.live_url && project.live_url !== '#' ? (
                  <a 
                    href={project.live_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-secondary hover:text-secondary-light transition-colors text-label-sm font-label uppercase tracking-widest group"
                  >
                    <span>Visitar Projeto</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                ) : (
                  <button className="flex items-center gap-2 text-secondary hover:text-secondary-light transition-colors text-label-sm font-label uppercase tracking-widest group opacity-50 cursor-not-allowed">
                    <span>Projeto Interno</span>
                  </button>
                )}
              </div>
              
              <div className={`order-1 ${isImageRight ? 'lg:order-2' : 'lg:order-1'} rounded-xl overflow-hidden border border-white/10 relative group h-[400px] md:h-[500px]`}>
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
                <div 
                  className="w-full h-full bg-cover bg-center bg-no-repeat opacity-80 group-hover:opacity-100 transform group-hover:scale-105 transition-all duration-700"
                  style={{ backgroundImage: `url(${project.image_url})` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Portfolio;
