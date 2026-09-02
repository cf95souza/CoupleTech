import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Upload, Plus, CheckCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import imageCompression from 'browser-image-compression';

const AdminPortfolio = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    metric1_value: '',
    metric1_label: '',
    metric2_value: '',
    metric2_label: '',
    live_url: ''
  });
  
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setErrorMsg('Por favor, selecione uma imagem de capa.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    
    try {
      // 0. Image Compression
      const options = {
        maxSizeMB: 0.5,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
      };
      
      const compressedFile = await imageCompression(file, options);

      // 1. Upload image to Supabase Storage
      const fileExt = compressedFile.name.split('.').pop() || 'jpg';
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError, data: uploadData } = await supabase.storage
        .from('portfolio-images')
        .upload(filePath, compressedFile);

      if (uploadError) throw uploadError;

      // 2. Get Public URL
      const { data: { publicUrl } } = supabase.storage
        .from('portfolio-images')
        .getPublicUrl(filePath);

      // 3. Insert into Database
      const { error: dbError } = await supabase
        .from('portfolio_projects')
        .insert([
          {
            title: formData.title,
            description: formData.description,
            metric1_value: formData.metric1_value,
            metric1_label: formData.metric1_label,
            metric2_value: formData.metric2_value,
            metric2_label: formData.metric2_label,
            live_url: formData.live_url,
            image_url: publicUrl
          }
        ]);

      if (dbError) throw dbError;

      // Reset form
      setStatus('success');
      setFormData({
        title: '',
        description: '',
        metric1_value: '',
        metric1_label: '',
        metric2_value: '',
        metric2_label: '',
        live_url: ''
      });
      setFile(null);
      
      setTimeout(() => setStatus('idle'), 3000);

    } catch (error) {
      console.error(error);
      setErrorMsg(error.message || 'Erro ao salvar o projeto.');
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-surface p-8 text-on-surfaceVariant">
      <div className="max-w-2xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-primary-light transition-colors font-label text-label-sm uppercase tracking-widest mb-8 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Voltar ao Site
        </Link>
        
        <h1 className="text-[32px] font-display font-bold text-on-surface mb-2 uppercase tracking-tight">
          Adicionar Projeto
        </h1>
        <p className="text-body-md mb-8">Gerenciador de Portfólio (Integração Supabase)</p>

        {status === 'success' && (
          <div className="bg-green-500/20 border border-green-500/50 text-green-400 p-4 rounded-lg flex items-center gap-3 mb-8">
            <CheckCircle className="w-5 h-5" />
            <span>Projeto salvo e publicado com sucesso no portfólio!</span>
          </div>
        )}

        {status === 'error' && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-400 p-4 rounded-lg mb-8">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-xl space-y-6 glow-border">
          
          <div className="space-y-2">
            <label className="text-label-sm font-label uppercase tracking-widest" htmlFor="title">Título do Projeto</label>
            <input 
              id="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full bg-[#050505] border border-white/10 focus:border-primary focus:ring-0 text-on-surface px-4 py-3 rounded-sm outline-none" 
              placeholder="Ex: Projeto Vanguard" 
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-label-sm font-label uppercase tracking-widest" htmlFor="live_url">Link do Projeto (URL)</label>
            <input 
              id="live_url"
              value={formData.live_url}
              onChange={handleChange}
              className="w-full bg-[#050505] border border-white/10 focus:border-primary focus:ring-0 text-on-surface px-4 py-3 rounded-sm outline-none" 
              placeholder="Ex: https://meu-projeto.com" 
            />
          </div>

          <div className="space-y-2">
            <label className="text-label-sm font-label uppercase tracking-widest" htmlFor="description">Descrição</label>
            <textarea 
              id="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full bg-[#050505] border border-white/10 focus:border-primary focus:ring-0 text-on-surface px-4 py-3 rounded-sm outline-none h-32 resize-none" 
              placeholder="Descreva o escopo e o impacto do projeto..." 
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-label-sm font-label uppercase tracking-widest" htmlFor="metric1_value">Métrica 1 (Valor)</label>
              <input 
                id="metric1_value"
                value={formData.metric1_value}
                onChange={handleChange}
                className="w-full bg-[#050505] border border-white/10 focus:border-primary text-on-surface px-4 py-3 rounded-sm outline-none" 
                placeholder="Ex: 40%" 
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-label-sm font-label uppercase tracking-widest" htmlFor="metric1_label">Métrica 1 (Rótulo)</label>
              <input 
                id="metric1_label"
                value={formData.metric1_label}
                onChange={handleChange}
                className="w-full bg-[#050505] border border-white/10 focus:border-primary text-on-surface px-4 py-3 rounded-sm outline-none" 
                placeholder="Ex: Redução de Latência" 
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-label-sm font-label uppercase tracking-widest" htmlFor="metric2_value">Métrica 2 (Valor)</label>
              <input 
                id="metric2_value"
                value={formData.metric2_value}
                onChange={handleChange}
                className="w-full bg-[#050505] border border-white/10 focus:border-primary text-on-surface px-4 py-3 rounded-sm outline-none" 
                placeholder="Ex: 300%" 
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-label-sm font-label uppercase tracking-widest" htmlFor="metric2_label">Métrica 2 (Rótulo)</label>
              <input 
                id="metric2_label"
                value={formData.metric2_label}
                onChange={handleChange}
                className="w-full bg-[#050505] border border-white/10 focus:border-primary text-on-surface px-4 py-3 rounded-sm outline-none" 
                placeholder="Ex: Aumento de Capacidade" 
                required
              />
            </div>
          </div>

          <div className="space-y-2 pt-4">
            <label className="text-label-sm font-label uppercase tracking-widest">Print da Aplicação</label>
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white/20 hover:border-primary/50 bg-[#050505] rounded-lg cursor-pointer transition-colors group">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Upload className="w-8 h-8 text-on-surfaceVariant group-hover:text-primary transition-colors mb-2" />
                <p className="text-sm text-on-surfaceVariant">
                  {file ? <span className="text-primary font-bold">{file.name}</span> : <span>Clique para fazer upload (PNG, JPG)</span>}
                </p>
              </div>
              <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
            </label>
          </div>

          <button 
            type="submit" 
            disabled={status === 'loading'}
            className="w-full py-4 bg-primary text-white font-label text-label-sm uppercase tracking-widest rounded transition-all duration-300 hover:bg-primary-light hover:scale-[1.02] mt-6 flex justify-center items-center gap-2 disabled:opacity-50"
          >
            {status === 'loading' ? 'Enviando...' : <><Plus className="w-5 h-5" /> Publicar Projeto no Site</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminPortfolio;
