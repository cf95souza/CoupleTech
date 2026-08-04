import React, { useState, Suspense, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2, Terminal } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { usePerformance } from '../hooks/usePerformance';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MiniParticles = React.lazy(() => import('./MiniParticles'));

const TypewriterText = ({ text, delay = 0 }) => {
  const ref = useRef();
  
  useGSAP(() => {
    gsap.from(".typewriter-char", {
      opacity: 0,
      duration: 0.1,
      stagger: 0.03,
      ease: "linear",
      delay: delay,
      scrollTrigger: {
        trigger: ref.current,
        start: "top 80%",
        once: true
      }
    });
  }, { scope: ref });

  return (
    <span ref={ref} className="inline-block">
      {text.split('').map((char, index) => (
        <span key={index} className="typewriter-char inline-block">
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    projectType: 'Site Institucional',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const { isLowEnd } = usePerformance();
  const sectionRef = useRef(null);
  const successRef = useRef(null);

  useGSAP(() => {
    gsap.from(".contact-tag", {
      scrollTrigger: { trigger: ".contact-header", start: "top 80%", once: true },
      opacity: 0, duration: 0.8
    });
    
    gsap.from(".contact-title", {
      scrollTrigger: { trigger: ".contact-header", start: "top 80%", once: true },
      opacity: 0, y: 20, duration: 0.8
    });
    
    gsap.from(".contact-info-item", {
      scrollTrigger: { trigger: ".contact-info-list", start: "top 80%", once: true },
      opacity: 0, x: -20, duration: 0.6, stagger: 0.1, delay: 0.2
    });
    
    gsap.from(".contact-form-container", {
      scrollTrigger: { trigger: ".contact-form-container", start: "top 80%", once: true },
      opacity: 0, scale: 0.95, duration: 0.8, ease: "power3.out"
    });
  }, { scope: sectionRef });

  useGSAP(() => {
    if (sent && successRef.current) {
      gsap.fromTo(successRef.current, 
        { opacity: 0, scale: 0.9 }, 
        { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.5)" }
      );
    }
  }, [sent]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Salvar no Supabase (Leads)
      const { error: supabaseError } = await supabase
        .from('leads')
        .insert([
          { 
            nome: formData.name, 
            email: formData.email, 
            whatsapp: formData.whatsapp,
            servico_interesse: formData.projectType, 
            mensagem: formData.message 
          }
        ]);

      if (supabaseError) throw supabaseError;

      // Preparar WhatsApp
      const phoneNumber = '5511922928343';
      const text = `*Nova Transmissão de Contato - 307tech*%0A%0A` +
                   `*Nome:* ${formData.name}%0A` +
                   `*Email:* ${formData.email}%0A` +
                   `*WhatsApp:* ${formData.whatsapp}%0A` +
                   `*Tipo de Projeto:* ${formData.projectType}%0A%0A` +
                   `*Mensagem:*%0A${formData.message}`;
      
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
      
      setSent(true);
      window.open(whatsappUrl, '_blank');
      
      setFormData({
        name: '',
        email: '',
        whatsapp: '',
        projectType: 'Site Institucional',
        message: ''
      });
    } catch (error) {
      console.error('Erro ao enviar dados:', error);
      alert('ERRO DE SISTEMA: Falha na transmissão.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contato" ref={sectionRef} className="py-32 relative overflow-hidden bg-secondary border-t border-white/5">
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-secondary pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-20 items-center">
          
          {/* Lado da Informação */}
          <div className="contact-header">
            <div className="contact-tag flex items-center gap-3 mb-6">
              <Terminal className="w-5 h-5 text-primary" />
              <span className="text-primary font-mono text-xs uppercase tracking-[0.3em]">Link_Comunicacao</span>
            </div>
            
            <h2 className="contact-title text-5xl md:text-6xl font-display font-bold text-white mb-6 tracking-tighter">
              Inicie a sua <br />
              <span className="text-gradient">transmissão.</span>
            </h2>
            
            <p className="text-slate-400 text-sm mb-12 font-sans leading-relaxed max-w-md border-l-2 border-primary/30 pl-4 py-1">
              <TypewriterText text="Pronto para elevar o seu ecossistema digital? Nossa equipe está em standby para processar o seu próximo projeto." delay={0.5} />
            </p>

            <div className="contact-info-list space-y-4">
              {[
                { icon: Mail, label: 'FLUXO_DADOS', value: 'contato@307tech.com' },
                { icon: Phone, label: 'LINK_VOZ', value: '+55 (11) 92292-8343' },
                { icon: MapPin, label: 'GEO_LOCALIZACAO', value: 'São Paulo, Brasil' },
              ].map((item, i) => (
                <div key={i} className="contact-info-item flex items-center gap-5 p-5 rounded bg-white/[0.01] border border-white/5 hover:bg-primary/[0.05] hover:border-primary/30 transition-all group">
                  <div className="w-12 h-12 rounded border border-white/10 flex items-center justify-center text-slate-500 group-hover:text-primary group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(0,217,255,0.2)] transition-all bg-secondary">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-primary/60 uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-white font-mono text-sm tracking-wide group-hover:text-primary-light transition-colors">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lado do Formulário - Terminal Futurista */}
          <div className="contact-form-container relative bg-secondary/80 backdrop-blur-2xl border border-white/10 p-1 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] group">
            {/* Edge Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-violet/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700 rounded-xl" />
            
            <div className="relative bg-black/40 rounded-lg p-8 overflow-hidden h-full">
              {/* Background Partículas do Form */}
              <div className="absolute inset-0 z-0">
                {!isLowEnd && (
                  <Suspense fallback={null}>
                    <MiniParticles color="#00D9FF" count={sent ? 80 : 20} />
                  </Suspense>
                )}
              </div>

              {/* Header do Terminal */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8 relative z-10">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-primary/50" />
                </div>
                <div className="font-mono text-[9px] text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  TERMINAL_DE_ACESSO_V3.0
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <label className={`block text-[10px] font-mono uppercase tracking-widest mb-2 transition-colors ${focusedField === 'name' ? 'text-primary' : 'text-slate-500'}`}>
                      {">"} Nome_Usuario {focusedField === 'name' && <span className="animate-pulse">_</span>}
                    </label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full bg-black/20 border-b border-white/10 px-0 py-3 text-sm text-white focus:outline-none focus:border-primary transition-all font-mono placeholder:text-slate-700"
                      placeholder="IDENTIFIQUE-SE"
                    />
                  </div>
                  <div className="relative">
                    <label className={`block text-[10px] font-mono uppercase tracking-widest mb-2 transition-colors ${focusedField === 'email' ? 'text-primary' : 'text-slate-500'}`}>
                      {">"} Email_Usuario {focusedField === 'email' && <span className="animate-pulse">_</span>}
                    </label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full bg-black/20 border-b border-white/10 px-0 py-3 text-sm text-white focus:outline-none focus:border-primary transition-all font-mono placeholder:text-slate-700"
                      placeholder="EMAIL@PROTOCOLO.IO"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <label className={`block text-[10px] font-mono uppercase tracking-widest mb-2 transition-colors ${focusedField === 'whatsapp' ? 'text-primary' : 'text-slate-500'}`}>
                      {">"} WhatsApp_Link {focusedField === 'whatsapp' && <span className="animate-pulse">_</span>}
                    </label>
                    <input 
                      type="text" 
                      name="whatsapp"
                      required
                      value={formData.whatsapp}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('whatsapp')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full bg-black/20 border-b border-white/10 px-0 py-3 text-sm text-white focus:outline-none focus:border-primary transition-all font-mono placeholder:text-slate-700"
                      placeholder="+55 (00) 00000-0000"
                    />
                  </div>

                  <div className="relative">
                    <label className={`block text-[10px] font-mono uppercase tracking-widest mb-2 transition-colors ${focusedField === 'projectType' ? 'text-primary' : 'text-slate-500'}`}>
                      {">"} Tipo_Projeto {focusedField === 'projectType' && <span className="animate-pulse">_</span>}
                    </label>
                    <select 
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('projectType')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full bg-black/20 border-b border-white/10 px-0 py-3 text-sm text-white focus:outline-none focus:border-primary transition-all appearance-none cursor-pointer font-mono"
                    >
                      <option value="Site Institucional" className="bg-secondary">Site Institucional</option>
                      <option value="Aplicativo Mobile" className="bg-secondary">Aplicativo Mobile</option>
                      <option value="Sistemas de Gestão" className="bg-secondary">Sistemas de Gestão</option>
                      <option value="Dashboard de Negócios" className="bg-secondary">Dashboard de Negócios</option>
                    </select>
                  </div>
                </div>

                <div className="relative">
                  <label className={`block text-[10px] font-mono uppercase tracking-widest mb-2 transition-colors ${focusedField === 'message' ? 'text-primary' : 'text-slate-500'}`}>
                    {">"} Carga_Mensagem {focusedField === 'message' && <span className="animate-pulse">_</span>}
                  </label>
                  <textarea 
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    rows="3"
                    className="w-full bg-black/20 border-b border-white/10 px-0 py-3 text-sm text-white focus:outline-none focus:border-primary transition-all resize-none font-mono placeholder:text-slate-700"
                    placeholder="DESCREVA OS OBJETIVOS DA MISSÃO..."
                  ></textarea>
                </div>

                {/* Submit Area */}
                <div className="pt-4">
                  {sent ? (
                    <div 
                      ref={successRef}
                      className="flex flex-col items-center justify-center p-8 bg-primary/10 border border-primary/30 rounded text-primary opacity-0"
                    >
                      <CheckCircle2 className="w-12 h-12 mb-4" />
                      <TypewriterText text="SINCRONIZAÇÃO CONCLUÍDA" />
                      <p className="text-[10px] font-mono mt-2 opacity-70 animate-pulse">Estabelecendo canal seguro via WhatsApp...</p>
                    </div>
                  ) : (
                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full relative overflow-hidden group border border-white/10 bg-white/5 py-4 flex items-center justify-center gap-3 disabled:opacity-50 transition-all hover:border-primary/50"
                    >
                      {/* Hover Effect */}
                      <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                      
                      <div className="relative z-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] font-bold text-white group-hover:text-primary transition-colors">
                        {loading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-primary" />
                            Processando_Dados...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                            Transmitir_Pacote
                          </>
                        )}
                      </div>
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
