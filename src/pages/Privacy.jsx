import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Privacy = () => {
  return (
    <div className="min-h-screen relative bg-surface selection:bg-primary/30 selection:text-white">
      <Navbar />
      
      <main className="pt-32 pb-24 px-4 md:px-16 max-w-[1000px] mx-auto text-on-surfaceVariant">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-primary-light transition-colors font-label text-label-sm uppercase tracking-widest mb-8 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Voltar ao Início
        </Link>
        <h1 className="text-[32px] md:text-headline-xl font-display font-bold text-on-surface mb-8">Protocolo de Privacidade</h1>
        
        <div className="space-y-8 text-body-md font-sans">
          <section>
            <h2 className="text-headline-md font-display font-semibold text-primary mb-4">1. Coleta de Dados</h2>
            <p className="mb-4">
              A Couple Tech coleta apenas as informações necessárias para inicializar projetos de infraestrutura e fornecer os serviços acordados. Isso inclui:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Informações de contato (Nome, E-mail, Telefone/WhatsApp)</li>
              <li>Dados de requisitos de projeto e infraestrutura</li>
              <li>Dados analíticos anônimos para melhorar a experiência do nosso sistema</li>
            </ul>
          </section>

          <section>
            <h2 className="text-headline-md font-display font-semibold text-primary mb-4">2. Utilização da Informação</h2>
            <p className="mb-4">
              Utilizamos suas informações sob rigorosos protocolos de segurança exclusivamente para:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Entrar em contato para orçamentos e planejamento arquitetônico</li>
              <li>Fornecer atualizações de status de sistema</li>
              <li>Melhorar nossa estabilidade e segurança</li>
            </ul>
          </section>

          <section>
            <h2 className="text-headline-md font-display font-semibold text-primary mb-4">3. Proteção e Segurança</h2>
            <p>
              Implementamos protocolos de segurança de última geração, criptografia de ponta a ponta em transmissões e controle de acesso estrito para proteger seus dados contra acesso não autorizado.
            </p>
          </section>
          
          <section>
            <h2 className="text-headline-md font-display font-semibold text-primary mb-4">4. Contato</h2>
            <p>
              Para requisições sobre seus dados, inicie o contato através do e-mail: <strong>privacy@coupletech.com.br</strong>
            </p>
          </section>
          
          <p className="text-label-sm text-on-surfaceVariant/50 mt-12">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;
