import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Server, Activity, Cpu, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Status = () => {
  const [metrics, setMetrics] = useState({
    latency: 42,
    load: 14,
    requests: 2450
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics({
        latency: Math.floor(Math.random() * (55 - 40 + 1)) + 40,
        load: Math.floor(Math.random() * (22 - 12 + 1)) + 12,
        requests: Math.floor(Math.random() * (2600 - 2300 + 1)) + 2300
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const servers = [
    { name: 'sa-east-1 (São Paulo)', status: 'Operacional' },
    { name: 'us-east-1 (Virginia)', status: 'Operacional' },
    { name: 'eu-central-1 (Frankfurt)', status: 'Operacional' },
    { name: 'ap-northeast-1 (Tokyo)', status: 'Operacional' },
  ];

  return (
    <div className="min-h-screen relative bg-surface selection:bg-primary/30 selection:text-white">
      <Navbar />
      
      <main className="pt-32 pb-24 px-4 md:px-16 max-w-[1280px] mx-auto text-on-surfaceVariant">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-primary-light transition-colors font-label text-label-sm uppercase tracking-widest mb-8 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Voltar ao Início
        </Link>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <h1 className="text-[32px] md:text-headline-xl font-display font-bold text-on-surface mb-2">Status do Sistema</h1>
            <p className="text-body-lg font-sans">Monitoramento de infraestrutura global da Couple Tech.</p>
          </div>
          <div className="mt-6 md:mt-0 glass-panel px-6 py-3 rounded-lg flex items-center gap-3 glow-border">
            <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
            <span className="font-display font-bold text-on-surface">Todos os Sistemas Operacionais</span>
          </div>
        </div>

        {/* Global Uptime & Live Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <div className="lg:col-span-2 glass-panel p-8 rounded-xl flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-[-50%] right-[-10%] w-[300px] h-[300px] bg-primary/10 rounded-full blur-[80px]"></div>
            <h2 className="text-label-sm font-label uppercase tracking-widest mb-2 text-on-surfaceVariant">Uptime Global (90 dias)</h2>
            <div className="text-[64px] md:text-[80px] font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary leading-none">
              99.99%
            </div>
          </div>
          
          <div className="glass-panel p-6 rounded-xl flex flex-col gap-6">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <Activity className="text-secondary w-5 h-5" />
                <span className="font-label text-label-sm uppercase">API Latency</span>
              </div>
              <span className="font-mono text-xl text-on-surface">{metrics.latency}ms</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <Cpu className="text-secondary w-5 h-5" />
                <span className="font-label text-label-sm uppercase">Database Load</span>
              </div>
              <span className="font-mono text-xl text-on-surface">{metrics.load}%</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Server className="text-secondary w-5 h-5" />
                <span className="font-label text-label-sm uppercase">Requests / Sec</span>
              </div>
              <span className="font-mono text-xl text-on-surface">{metrics.requests.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Clusters */}
        <h3 className="text-headline-md font-display font-semibold text-on-surface mb-6">Status dos Data Centers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {servers.map((server, idx) => (
            <div key={idx} className="glass-panel p-4 rounded-lg flex justify-between items-center border border-white/5 hover:border-primary/30 transition-colors">
              <span className="font-mono text-sm">{server.name}</span>
              <div className="flex items-center gap-2">
                <span className="font-label text-[10px] uppercase tracking-widest text-green-400">{server.status}</span>
                <CheckCircle2 className="w-4 h-4 text-green-400" />
              </div>
            </div>
          ))}
        </div>

        {/* Fake Terminal Log */}
        <h3 className="text-headline-md font-display font-semibold text-on-surface mb-6">System Logs</h3>
        <div className="bg-[#050505] rounded-xl p-6 font-mono text-sm text-on-surfaceVariant border border-white/5 h-64 overflow-y-auto">
          <div className="mb-2"><span className="text-primary">[System]</span> Inicializando terminal de logs da infraestrutura...</div>
          <div className="mb-2"><span className="text-primary">[System]</span> Buscando eventos dos últimos 7 dias.</div>
          <div className="mb-2 text-green-400">[{new Date().toLocaleDateString('pt-BR')}] Nenhum incidente reportado. Todos os sistemas operacionais.</div>
          <div className="mb-2">[{new Date(Date.now() - 86400000).toLocaleDateString('pt-BR')}] Deploy da v2.5 concluído com sucesso. Zero downtime.</div>
          <div className="mb-2">[{new Date(Date.now() - 86400000 * 2).toLocaleDateString('pt-BR')}] Manutenção programada do banco de dados na região sa-east-1 finalizada em 12ms.</div>
          <div className="mb-2 text-green-400">[{new Date(Date.now() - 86400000 * 3).toLocaleDateString('pt-BR')}] Tráfego estabilizado após pico de +300% de acessos. Escalabilidade automática (Auto-scaling) ocorreu conforme planejado.</div>
          <div className="animate-pulse mt-4">_</div>
        </div>

      </main>
      <Footer />
    </div>
  );
};

export default Status;
