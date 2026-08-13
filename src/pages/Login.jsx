import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, Terminal, ShieldAlert } from 'lucide-react';
import { supabase } from '../lib/supabase';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, error
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) navigate('/admin/portfolio');
    });
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setStatus('error');
    } else {
      navigate('/admin/portfolio');
    }
  };

  return (
    <div className="min-h-screen relative bg-surface selection:bg-primary/30 selection:text-white flex flex-col justify-center items-center px-4 overflow-hidden">
      {/* Background Decorativo */}
      <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <Link to="/" className="absolute top-8 left-8 inline-flex items-center gap-2 text-primary hover:text-primary-light transition-colors font-label text-label-sm uppercase tracking-widest z-10 group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Voltar
      </Link>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6 glow-border shadow-[0_0_30px_rgba(123,44,191,0.2)]">
            <Lock className="w-8 h-8" />
          </div>
          <h1 className="text-headline-md font-display font-bold text-on-surface uppercase tracking-tight mb-2">
            Couple Tech Console
          </h1>
          <p className="text-body-md font-sans text-on-surfaceVariant">
            Autenticação Segura Requerida
          </p>
        </div>

        <div className="glass-panel p-8 rounded-xl glow-border">
          {status === 'error' ? (
            <div className="flex flex-col items-center text-center animate-in fade-in duration-500">
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center text-red-500 mb-4 border border-red-500/50">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-body-lg font-display font-semibold text-white mb-2 uppercase">Acesso Restrito</h3>
              <p className="text-sm font-sans text-on-surfaceVariant mb-8">
                Acesso liberado apenas para clientes corporativos ativos. Inicie um projeto com nossos arquitetos para receber suas credenciais de infraestrutura.
              </p>
              <Link 
                to="/#contact" 
                className="w-full py-4 bg-primary/20 border border-primary/50 text-primary-light font-label text-label-sm uppercase tracking-widest rounded hover:bg-primary hover:text-white transition-all duration-300"
              >
                Solicitar Credenciais
              </Link>
              <button 
                onClick={() => setStatus('idle')}
                className="mt-4 text-xs font-label uppercase tracking-widest text-on-surfaceVariant hover:text-white transition-colors"
              >
                Tentar Novamente
              </button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-label text-on-surfaceVariant uppercase tracking-widest block flex items-center gap-2" htmlFor="email">
                  <Terminal className="w-3 h-3 text-primary" /> Identificação
                </label>
                <input 
                  className="w-full bg-[#050505] border border-white/10 focus:border-primary focus:ring-0 text-on-surface px-4 py-3 transition-colors rounded-sm outline-none font-mono text-sm" 
                  id="email" 
                  placeholder="admin@empresa.com" 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-label text-on-surfaceVariant uppercase tracking-widest block flex items-center gap-2" htmlFor="password">
                  <Lock className="w-3 h-3 text-primary" /> Chave de Acesso
                </label>
                <input 
                  className="w-full bg-[#050505] border border-white/10 focus:border-primary focus:ring-0 text-on-surface px-4 py-3 transition-colors rounded-sm outline-none font-mono text-sm tracking-widest" 
                  id="password" 
                  placeholder="••••••••••••" 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button 
                disabled={status === 'loading'}
                className="w-full py-4 bg-primary text-white font-label text-label-sm uppercase tracking-widest rounded transition-all duration-300 hover:bg-primary-light hover:scale-[1.02] mt-4 flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed" 
                type="submit"
              >
                {status === 'loading' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Autenticando...
                  </>
                ) : (
                  'Iniciar Sessão'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
      
      <div className="absolute bottom-8 text-center w-full text-[10px] font-label text-on-surfaceVariant/30 uppercase tracking-widest">
        Sistema de Monitoramento Criptografado • V 2.5.1
      </div>
    </div>
  );
};

export default Login;
