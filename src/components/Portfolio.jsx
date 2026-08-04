import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ExternalLink, Code, Loader2, X, Rocket } from 'lucide-react';
import { supabase } from '../lib/supabase';
import TiltCard from './TiltCard';

gsap.registerPlugin(ScrollTrigger, Flip, useGSAP);

/* ───── Shimmer Skeleton ───── */
const ShimmerSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
    {[1, 2, 3, 4].map((i) => (
      <div key={i} className="aspect-video rounded-xl overflow-hidden relative bg-white/[0.03] border border-white/5">
        <div className="absolute inset-0 shimmer-loading" />
        <div className="absolute bottom-6 left-6 space-y-3">
          <div className="h-4 w-40 bg-white/5 rounded shimmer-loading" />
          <div className="h-3 w-24 bg-white/5 rounded shimmer-loading" />
        </div>
      </div>
    ))}
  </div>
);

/* ───── Flip Card ───── */
const FlipCard = ({ project, index, onSelect }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const cardRef = useRef();

  useGSAP(() => {
    gsap.to(cardRef.current, {
      rotateY: isFlipped ? 180 : 0,
      duration: 0.7,
      ease: "power2.out"
    });
  }, [isFlipped]);

  return (
    <div
      className="project-card aspect-video cursor-pointer"
      style={{ perspective: '1200px' }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      data-category={project.categoria ? project.categoria.toLowerCase() : ''}
    >
      <div
        ref={cardRef}
        className="relative w-full h-full"
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
          {/* ═══ FRONT — Image ═══ */}
          <div
            className="absolute inset-0 rounded-xl overflow-hidden border border-white/5 hover:border-primary/30 transition-colors bg-secondary"
            style={{ backfaceVisibility: 'hidden' }}
          >
            {!imageLoaded && <div className="absolute inset-0 shimmer-loading" />}
            <img
              src={project.imagem_url}
              alt={project.titulo}
              className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-60' : 'opacity-0'}`}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
            />
            {/* Tech overlay */}
            <div className="absolute top-4 left-4 font-mono text-[8px] text-primary/40">
              {project.nome || `CAPTURA_DADOS_00${index + 1}`} {/* ARQUIVO.SIS */}
            </div>
            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/30 to-transparent" />
            {/* Title always visible on front */}
            <div className="absolute bottom-6 left-6">
              <h3 className="text-xl font-display font-bold text-white uppercase tracking-tighter leading-none mb-2">
                {project.titulo}
              </h3>
              <div className="flex gap-2">
                {(project.tags || []).slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 border border-primary/20 bg-primary/5 text-[8px] font-mono text-primary uppercase tracking-widest"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ═══ BACK — Details ═══ */}
          <div
            className="absolute inset-0 rounded-xl overflow-hidden border border-primary/20 bg-surface-card/95 backdrop-blur-xl p-8 flex flex-col justify-between"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-primary/10 border border-primary/30 text-primary font-mono text-[9px] uppercase tracking-widest rounded">
                  {project.categoria}
                </span>
                <span className="text-slate-600 font-mono text-[8px] uppercase tracking-widest">
                  ID: 00{index + 1}
                </span>
              </div>
              <h3 className="text-lg font-display font-bold text-white uppercase tracking-tighter mb-3">
                {project.titulo}
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed font-sans line-clamp-3">
                {project.descricao || 'Projeto desenvolvido com tecnologias de ponta.'}
              </p>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(project);
                }}
                className="flex-1 btn-premium py-3 text-[10px] font-mono uppercase tracking-widest flex items-center justify-center gap-2 cyber-border"
              >
                <Rocket className="w-3 h-3" /> Explorar_
              </button>
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="w-12 h-12 btn-outline flex items-center justify-center rounded-lg"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
    </div>
  );
};

/* ───── Portfolio Section ───── */
const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('Todos');
  const [selectedProject, setSelectedProject] = useState(null);
  
  const sectionRef = useRef(null);
  const tabsContainerRef = useRef(null);
  const indicatorRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const filterStateRef = useRef(null);
  const modalRef = useRef(null);

  const categories = ['Todos', 'Web', 'Sistemas', 'App'];

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const { data, error: supabaseError } = await supabase
        .from('projects')
        .select('*')
        .order('ordem', { ascending: true });

      if (supabaseError) throw supabaseError;
      setProjects(data || []);
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError('Houve um erro ao sincronizar os dados do portfólio.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  useGSAP(() => {
    gsap.from(".portfolio-header-tag", {
      scrollTrigger: { trigger: ".portfolio-header", start: "top 80%", once: true },
      opacity: 0, duration: 0.8
    });
    gsap.from(".portfolio-header-title", {
      scrollTrigger: { trigger: ".portfolio-header", start: "top 80%", once: true },
      opacity: 0, y: 20, duration: 0.8
    });
  }, { scope: sectionRef });

  const handleFilterClick = (cat) => {
    if (cat === filter) return;
    if (cardsContainerRef.current) {
      filterStateRef.current = Flip.getState('.project-card');
    }
    setFilter(cat);
  };

  useLayoutEffect(() => {
    if (projects.length === 0 || loading || error) return;

    // Indicator Animation
    if (tabsContainerRef.current && indicatorRef.current) {
      const activeIndex = categories.indexOf(filter);
      const buttons = Array.from(tabsContainerRef.current.querySelectorAll('button'));
      const activeTab = buttons[activeIndex];
      if (activeTab) {
        gsap.to(indicatorRef.current, {
          x: activeTab.offsetLeft,
          width: activeTab.offsetWidth,
          duration: 0.4,
          ease: "power3.out"
        });
      }
    }

    // Flip Animation for cards
    if (cardsContainerRef.current) {
      const cards = gsap.utils.toArray('.project-card', cardsContainerRef.current);
      
      cards.forEach(card => {
        if (filter === 'Todos' || card.dataset.category === filter.toLowerCase()) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });

      if (filterStateRef.current) {
        Flip.from(filterStateRef.current, {
          duration: 0.5,
          ease: 'power3.out',
          scale: true,
          absolute: true,
          onEnter: elements => gsap.fromTo(elements, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.5 }),
          onLeave: elements => gsap.to(elements, { opacity: 0, scale: 0.8, duration: 0.5 })
        });
        filterStateRef.current = null;
      } else {
        // Initial load animation
        gsap.fromTo(cards.filter(c => c.style.display !== 'none'),
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
        );
      }
    }
  }, [filter, projects, loading, error]);

  const openModal = (project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    if (!modalRef.current) {
      setSelectedProject(null);
      return;
    }
    gsap.to(modalRef.current, {
      opacity: 0,
      scale: 0.6,
      rotateX: -15,
      y: 100,
      duration: 0.4,
      ease: "power3.in",
      onComplete: () => setSelectedProject(null)
    });
    gsap.to(".modal-overlay", {
      opacity: 0,
      duration: 0.4,
      ease: "power3.in"
    });
  };

  useGSAP(() => {
    if (selectedProject && modalRef.current) {
      gsap.fromTo(".modal-overlay", { opacity: 0 }, { opacity: 1, duration: 0.4 });
      gsap.fromTo(modalRef.current, 
        { opacity: 0, scale: 0.6, rotateX: 15, y: 100 },
        { opacity: 1, scale: 1, rotateX: 0, y: 0, duration: 0.6, ease: "back.out(1.2)" }
      );
    }
  }, [selectedProject]);

  return (
    <section id="portfolio" ref={sectionRef} className="py-24 relative bg-secondary">
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header + Filters */}
        <div className="portfolio-header flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="portfolio-header-tag flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-primary/40"></span>
              <span className="text-primary font-mono text-[10px] uppercase tracking-[0.3em]">
                Arquivos_Projetos
              </span>
            </div>
            <h2 className="portfolio-header-title text-4xl font-display font-bold text-white tracking-tighter">
              Engenharia de <span className="text-gradient">Impacto.</span>
            </h2>
          </div>

          {/* Morph Filters */}
          <div ref={tabsContainerRef} className="flex p-1 bg-white/[0.03] border border-white/10 rounded-lg backdrop-blur-md relative">
            <div
              ref={indicatorRef}
              className="absolute top-1 bottom-1 bg-primary rounded-md shadow-[0_0_20px_rgba(0,217,255,0.3)] pointer-events-none -z-10 left-0 w-0"
            />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleFilterClick(cat)}
                className={`relative px-6 py-2 rounded-md text-[10px] font-mono uppercase tracking-[0.2em] transition-colors duration-300 z-10 ${
                  filter === cat ? 'text-secondary font-bold' : 'text-slate-500 hover:text-white'
                }`}
              >
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <ShimmerSkeleton />
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-400 font-mono text-sm">{error}</p>
          </div>
        ) : (
          <div ref={cardsContainerRef} className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {projects.map((project, i) => (
              <FlipCard
                key={project.id || project.titulo}
                project={project}
                index={i}
                onSelect={openModal}
              />
            ))}
          </div>
        )}
      </div>

      {/* ═══ Project Detail Modal — 3D Zoom In ═══ */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
          <div
            onClick={closeModal}
            className="modal-overlay absolute inset-0 bg-secondary/80 backdrop-blur-md opacity-0"
          />

          <div
            ref={modalRef}
            style={{ perspective: '1200px' }}
            className="relative w-full max-w-5xl bg-secondary border border-white/10 overflow-hidden shadow-2xl rounded-2xl cyber-border flex flex-col md:flex-row max-h-[90vh] opacity-0"
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 z-50 p-2 bg-secondary/80 border border-white/10 rounded-full text-white hover:text-primary transition-colors backdrop-blur-sm"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Image Section */}
            <div className="w-full md:w-3/5 h-64 md:h-auto overflow-hidden relative border-b md:border-b-0 md:border-r border-white/5">
              <img
                src={selectedProject.imagem_url}
                alt={selectedProject.titulo}
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-10 left-10">
                <div className="text-[10px] font-mono text-primary uppercase tracking-[0.4em] mb-2">
                  Ativo_Tecnico
                </div>
                <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tighter leading-none">
                  {selectedProject.titulo}
                </h2>
              </div>
            </div>

            {/* Content Section */}
            <div className="w-full md:w-2/5 p-8 md:p-12 overflow-y-auto custom-scrollbar flex flex-col">
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-3 py-1 bg-primary/10 border border-primary/30 text-primary font-mono text-[9px] uppercase tracking-widest rounded">
                    {selectedProject.categoria}
                  </span>
                  <span className="text-slate-600 font-mono text-[9px] uppercase tracking-widest leading-none">
                    Archive_v1.0
                  </span>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-10 font-sans tracking-wide">
                  {selectedProject.descricao || 'Nenhuma descrição detalhada disponível para este projeto.'}
                </p>

                <div className="space-y-6">
                  <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.3em]">
                    Tecnologias_Implementadas_
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(selectedProject.tags || []).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300 uppercase tracking-widest transition-colors hover:border-primary/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-10 border-t border-white/5 flex gap-4">
                {selectedProject.github_url && (
                  <a
                    href={selectedProject.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-outline py-4 text-xs font-mono uppercase tracking-widest flex items-center justify-center gap-2"
                  >
                    <Code className="w-4 h-4" /> Código_Fonte
                  </a>
                )}
                {selectedProject.live_url && (
                  <a
                    href={selectedProject.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-premium py-4 text-xs font-mono uppercase tracking-widest flex items-center justify-center gap-2 cyber-border"
                  >
                    <ExternalLink className="w-4 h-4" /> Ver_Online
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
