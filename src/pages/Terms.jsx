import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Terms = () => {
  return (
    <div className="min-h-screen relative bg-surface selection:bg-primary/30 selection:text-white">
      <Navbar />
      
      <main className="pt-32 pb-24 px-4 md:px-16 max-w-[1000px] mx-auto text-on-surfaceVariant">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-primary-light transition-colors font-label text-label-sm uppercase tracking-widest mb-8 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Voltar ao Início
        </Link>
        <h1 className="text-[32px] md:text-headline-xl font-display font-bold text-on-surface mb-8">Termos de Serviço</h1>
        
        <div className="space-y-8 text-body-md font-sans">
          <section>
            <h2 className="text-headline-md font-display font-semibold text-primary mb-4">1. Termos</h2>
            <p>
              Ao acessar o site da Couple Tech, você concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis, e concorda que é responsável pelo cumprimento de todas as leis locais aplicáveis. Se você não concordar com algum desses termos, está proibido de usar ou acessar este site.
            </p>
          </section>

          <section>
            <h2 className="text-headline-md font-display font-semibold text-primary mb-4">2. Uso de Licença</h2>
            <p className="mb-4">
              É concedida permissão para baixar temporariamente uma cópia dos materiais (informações ou software) no site da Couple Tech, apenas para visualização transitória pessoal e não comercial. Esta é a concessão de uma licença, não uma transferência de título e, sob esta licença, você não pode:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Modificar ou copiar os materiais;</li>
              <li>Usar os materiais para qualquer finalidade comercial ou para exibição pública;</li>
              <li>Tentar descompilar ou fazer engenharia reversa de qualquer software;</li>
              <li>Transferir os materiais para outra pessoa ou 'espelhar' os materiais em qualquer outro servidor.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-headline-md font-display font-semibold text-primary mb-4">3. Responsabilidade Técnica</h2>
            <p>
              Nossas soluções de arquitetura de software e infraestrutura em nuvem são fornecidas "como estão". A Couple Tech garante a aderência aos padrões de engenharia especificados em contrato para clientes ativos, porém o uso do site público não confere garantias implícitas ou explícitas sobre a performance do seu negócio.
            </p>
          </section>
          
          <section>
            <h2 className="text-headline-md font-display font-semibold text-primary mb-4">4. Lei Aplicável</h2>
            <p>
              Estes termos e condições são regidos e interpretados de acordo com as leis locais e você se submete irrevogavelmente à jurisdição exclusiva dos tribunais naquele estado ou localidade.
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

export default Terms;
