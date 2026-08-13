import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: 'Nova Arquitetura de Plataforma'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Preparar WhatsApp
    const phoneNumber = '5511922928343';
    const text = `*Nova Transmissão de Contato - Couple Tech*%0A%0A` +
                 `*Nome:* ${formData.name}%0A` +
                 `*Email:* ${formData.email}%0A` +
                 `*Escopo do Projeto:* ${formData.project}%0A`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-16 bg-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto glass-panel p-8 md:p-12 rounded-xl relative z-10 glow-border">
        <div className="text-center mb-10">
          <h2 className="text-[32px] md:text-headline-lg font-display text-on-surface uppercase tracking-tight mb-4">Pronto para Escalar?</h2>
          <p className="text-body-lg font-sans text-on-surfaceVariant">Inicie o contato. Vamos discutir seus requisitos de infraestrutura.</p>
        </div>
        
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 text-left">
              <label className="text-label-sm font-label text-on-surfaceVariant uppercase tracking-wider block" htmlFor="name">Nome Completo</label>
              <input 
                className="w-full bg-[#050505] border-0 border-b border-white/10 focus:border-primary focus:ring-0 text-on-surface px-4 py-3 transition-colors rounded-t-sm outline-none" 
                id="name" 
                placeholder="João Silva" 
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="space-y-2 text-left">
              <label className="text-label-sm font-label text-on-surfaceVariant uppercase tracking-wider block" htmlFor="email">Endereço de Email</label>
              <input 
                className="w-full bg-[#050505] border-0 border-b border-white/10 focus:border-primary focus:ring-0 text-on-surface px-4 py-3 transition-colors rounded-t-sm outline-none" 
                id="email" 
                placeholder="joao@empresa.com" 
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          
          <div className="space-y-2 text-left">
            <label className="text-label-sm font-label text-on-surfaceVariant uppercase tracking-wider block" htmlFor="project">Escopo do Projeto</label>
            <select 
              className="w-full bg-[#050505] border-0 border-b border-white/10 focus:border-primary focus:ring-0 text-on-surface px-4 py-3 transition-colors rounded-t-sm appearance-none outline-none" 
              id="project"
              value={formData.project}
              onChange={handleChange}
            >
              <option value="Nova Arquitetura de Plataforma">Nova Arquitetura de Plataforma</option>
              <option value="Migração de Infraestrutura">Migração de Infraestrutura</option>
              <option value="Auditoria de Sistema & Escalonamento">Auditoria de Sistema & Escalonamento</option>
            </select>
          </div>
          
          <button className="w-full py-4 bg-primary text-white font-label text-label-sm uppercase tracking-widest rounded transition-all duration-300 hover:bg-primary-light hover:scale-[1.02] mt-4" type="submit">
            Enviar Consulta
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
