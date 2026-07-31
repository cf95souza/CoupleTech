import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Users, Zap } from 'lucide-react';

/* ───── Animated Counter ───── */
const AnimatedCounter = ({ value, label }) => {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/\D/g, ''), 10);
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const duration = 1800;
          const step = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * numericValue));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [numericValue]);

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
const FloatingElement = ({ className, delay = 0 }) => (
  <motion.div
    className={`absolute pointer-events-none ${className}`}
    animate={{
      y: [0, -15, 0],
      rotateZ: [0, 5, -5, 0],
    }}
    transition={{
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
  />
);

/* ───── About Section ───── */
const About = () => {
  const sectionRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax layers — imagem move mais devagar que o scroll
  const imageY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const overlayY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const floatY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const stats = [
    { icon: Award, value: '5+', label: 'Anos de Experiência' },
    { icon: Users, value: '50+', label: 'Clientes Felizes' },
    { icon: Zap, value: '100%', label: 'Entrega Ágil' },
  ];

  return (
    <section id="sobre" ref={sectionRef} className="py-24 relative overflow-hidden bg-secondary">
      <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Visual Side — Multi-layer parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Floating 3D Decorations */}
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

            {/* Main image with parallax */}
            <div className="aspect-[4/5] rounded-xl overflow-hidden border border-white/5 relative cyber-border">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/10 z-10" />
              
              <motion.div style={{ y: imageY }} className="absolute inset-[-20%] w-[140%] h-[140%] bg-secondary">
                {!imageLoaded && <div className="absolute inset-0 shimmer-loading" />}
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
                  alt="Equipe trabalhando" 
                  className={`w-full h-full object-cover grayscale mix-blend-luminosity brightness-75 transition-opacity duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                  loading="lazy"
                  onLoad={() => setImageLoaded(true)}
                />
              </motion.div>

              {/* Scanning line overlay */}
              <div className="scanning-line z-20" />

              {/* Parallax overlay gradient — moves at different speed */}
              <motion.div 
                style={{ y: overlayY }} 
                className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent z-10"
              />
            </div>
            
            {/* Tech Overlay Card — with parallax */}
            <motion.div
              style={{ y: floatY }}
              initial={{ x: 20, y: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-10 -right-10 bg-surface-card/80 backdrop-blur-xl p-10 border border-primary/20 shadow-2xl hidden sm:block cyber-border"
            >
              <p className="text-[10px] font-mono text-primary uppercase tracking-[0.4em] mb-3">Filosofia_Base</p>
              <p className="text-2xl font-display font-bold text-white leading-none">NOSSO DNA_</p>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="w-8 h-[1px] bg-primary/40"></span>
              <span className="text-primary font-mono text-[10px] uppercase tracking-[0.3em]">Perfil_Sistema</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold text-white mb-8 tracking-tighter"
            >
              Codificando o seu <br />
              <span className="text-gradient">sucesso digital.</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-slate-500 text-sm mb-10 leading-relaxed font-sans max-w-xl"
            >
              A 307tech opera na convergência entre design vanguardista e engenharia de software robusta. 
              Nossa missão é codificar a visão de nossos clientes em arquiteturas digitais escaláveis, 
              utilizando as tecnologias mais disruptivas do mercado.
            </motion.p>

            <div className="space-y-5 mb-14">
              {[
                'UX focado em conversão e usabilidade técnica',
                'Arquiteturas modernas sustentadas por React & Node.js',
                'Design Systems exclusivos e escaláveis',
                'Performance neural e otimização de infraestrutura'
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 text-slate-400 group"
                >
                  <div className="w-5 h-5 rounded border border-primary/30 flex items-center justify-center group-hover:border-primary transition-colors">
                    <Zap className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-xs uppercase tracking-widest font-mono group-hover:text-white transition-colors">{item}</span>
                </motion.div>
              ))}
            </div>

            {/* Animated Counters */}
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
