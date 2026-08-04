import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Award, Users, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ───── Animated Counter ───── */
const AnimatedCounter = ({ value, label }) => {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/\D/g, ''), 10);
  const suffix = value.replace(/[0-9]/g, '');
  const countRef = useRef({ val: 0 });

  useGSAP(() => {
    gsap.to(countRef.current, {
      scrollTrigger: {
        trigger: ref.current,
        start: "top 80%",
        once: true
      },
      val: numericValue,
      duration: 1.8,
      ease: "power3.out",
      onUpdate: function() {
        setCount(Math.floor(this.targets()[0].val));
      }
    });
  }, { scope: ref });

  return (
    <div ref={ref} className="group">
      <div className="text-3xl font-display font-bold text-white mb-1 group-hover:text-primary transition-colors">
        {count}{suffix}
      </div>
      <div className="text-slate-600 text-[9px] font-mono uppercase tracking-[0.2em]">{label}</div>
    </div>
  );
};

/* ───── Floating 3D Element ───── */
const FloatingElement = ({ className, delay = 0 }) => {
  const ref = useRef();
  
  useGSAP(() => {
    gsap.to(ref.current, {
      y: -15,
      rotateZ: 5,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: delay
    });
  }, { scope: ref });

  return (
    <div ref={ref} className={`absolute pointer-events-none ${className}`} />
  );
};

/* ───── About Section ───── */
const About = () => {
  const sectionRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const imageRef = useRef(null);
  const overlayRef = useRef(null);
  const techCardRef = useRef(null);

  const stats = [
    { icon: Award, value: '5+', label: 'Anos de Experiência' },
    { icon: Users, value: '50+', label: 'Clientes Felizes' },
    { icon: Zap, value: '100%', label: 'Entrega Ágil' },
  ];

  useGSAP(() => {
    gsap.set(imageRef.current, { y: 60 });
    gsap.set(overlayRef.current, { y: 30 });
    gsap.set(techCardRef.current, { y: 40 });

    gsap.to(imageRef.current, {
      y: -60,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
    
    gsap.to(overlayRef.current, {
      y: -30,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
    
    gsap.to(techCardRef.current, {
      y: -40,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.from(".about-visual", {
      scrollTrigger: { trigger: ".about-visual", start: "top 80%", once: true },
      opacity: 0, scale: 0.9, duration: 0.8, ease: "power3.out"
    });

    gsap.from(".about-tech-card", {
      scrollTrigger: { trigger: ".about-visual", start: "top 80%", once: true },
      x: 20, y: 20, opacity: 0, duration: 0.8, delay: 0.5, ease: "power3.out"
    });

    gsap.from(".about-title-tag", {
      scrollTrigger: { trigger: ".about-text-col", start: "top 80%", once: true },
      opacity: 0, duration: 0.8, ease: "power3.out"
    });

    gsap.from(".about-h2", {
      scrollTrigger: { trigger: ".about-text-col", start: "top 80%", once: true },
      opacity: 0, y: 20, duration: 0.8, ease: "power3.out"
    });

    gsap.from(".about-p", {
      scrollTrigger: { trigger: ".about-text-col", start: "top 80%", once: true },
      opacity: 0, y: 20, duration: 0.8, ease: "power3.out"
    });

    gsap.from(".about-list-item", {
      scrollTrigger: { trigger: ".about-text-col", start: "top 80%", once: true },
      opacity: 0, x: -10, duration: 0.5, stagger: 0.1, ease: "power3.out"
    });

  }, { scope: sectionRef });

  return (
    <section id="sobre" ref={sectionRef} className="py-24 relative overflow-hidden bg-secondary">
      <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative about-visual">
            <FloatingElement
              className="top-[-30px] right-[-20px] w-16 h-16 border border-primary/20 rounded-lg rotate-12"
              delay={0}
            />
            <FloatingElement
              className="bottom-[20%] left-[-30px] w-10 h-10 border border-accent/20 rounded-full"
              delay={1.5}
            />
            <FloatingElement
              className="top-[30%] right-[-40px] w-6 h-6 bg-primary/10 rounded-sm rotate-45"
              delay={3}
            />

            <div className="aspect-[4/5] rounded-xl overflow-hidden border border-white/5 relative cyber-border">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/10 z-10" />
              
              <div ref={imageRef} className="absolute inset-[-20%] w-[140%] h-[140%] bg-secondary">
                {!imageLoaded && <div className="absolute inset-0 shimmer-loading" />}
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
                  alt="Equipe trabalhando" 
                  className={`w-full h-full object-cover grayscale mix-blend-luminosity brightness-75 transition-opacity duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                  loading="lazy"
                  onLoad={() => setImageLoaded(true)}
                />
              </div>

              <div className="scanning-line z-20" />

              <div 
                ref={overlayRef} 
                className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent z-10"
              />
            </div>
            
            <div
              ref={techCardRef}
              className="about-tech-card absolute -bottom-10 -right-10 bg-surface-card/80 backdrop-blur-xl p-10 border border-primary/20 shadow-2xl hidden sm:block cyber-border"
            >
              <p className="text-[10px] font-mono text-primary uppercase tracking-[0.4em] mb-3">Filosofia_Base</p>
              <p className="text-2xl font-display font-bold text-white leading-none">NOSSO DNA_</p>
            </div>
          </div>

          <div className="about-text-col">
            <div className="about-title-tag flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-primary/40"></span>
              <span className="text-primary font-mono text-[10px] uppercase tracking-[0.3em]">Perfil_Sistema</span>
            </div>
            <h2 className="about-h2 text-4xl md:text-5xl font-display font-bold text-white mb-8 tracking-tighter">
              Codificando o seu <br />
              <span className="text-gradient">sucesso digital.</span>
            </h2>
            
            <p className="about-p text-slate-500 text-sm mb-10 leading-relaxed font-sans max-w-xl">
              A 307tech opera na convergência entre design vanguardista e engenharia de software robusta. 
              Nossa missão é codificar a visão de nossos clientes em arquiteturas digitais escaláveis, 
              utilizando as tecnologias mais disruptivas do mercado.
            </p>

            <div className="space-y-5 mb-14">
              {[
                'UX focado em conversão e usabilidade técnica',
                'Arquiteturas modernas sustentadas por React & Node.js',
                'Design Systems exclusivos e escaláveis',
                'Performance neural e otimização de infraestrutura'
              ].map((item, i) => (
                <div key={i} className="about-list-item flex items-center gap-4 text-slate-400 group">
                  <div className="w-5 h-5 rounded border border-primary/30 flex items-center justify-center group-hover:border-primary transition-colors">
                    <Zap className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-xs uppercase tracking-widest font-mono group-hover:text-white transition-colors">{item}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-10 pt-10 border-t border-white/5">
              {stats.map((stat, i) => (
                <AnimatedCounter key={i} value={stat.value} label={stat.label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
