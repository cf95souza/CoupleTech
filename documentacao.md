# Documentação do Projeto - 307tech

## Escopo do Projeto
O projeto 307tech é uma aplicação web imersiva 3D, evoluindo de uma landing page clássica 2D para uma experiência interativa avançada (Evolução 3D). O foco é apresentar serviços e um portfólio de alta tecnologia.

## Regras de Negócio
- A aplicação utiliza o Supabase como BaaS.
- Leads devem ser salvos de forma segura via formulário.
- Projetos exibidos no portfólio são lidos do Supabase.
- A aplicação deve ser responsiva e apresentar fallback de performance para dispositivos móveis ou com baixo poder de processamento gráfico.

## Decisões Técnicas
- **Frontend:** React, Vite.
- **Estilização e Animação:** Tailwind CSS, Vanilla CSS (index.css para utilitários específicos), GSAP (ScrollTrigger), Lenis (Smooth Scroll).
- **Motor 3D:** Three.js, @react-three/fiber, @react-three/drei.
- **Backend/DB:** Supabase (PostgreSQL), gerenciando `leads` e `projetos`.
- **Hospedagem Alvo:** Vercel.

## Evolução do Sistema
- Fases 1 a 4 focaram em UI/UX base, rebranding e testes iniciais.
- Fases 5 a 9 transformaram as seções base (Hero, About, Services, Portfolio) em ambientes 3D, introduzindo backgrounds generativos e scrolls fluídos.
- Fases atuais envolvem Contact form futurista e modernização do Navbar/Footer (Fase 10), seguida por otimizações responsivas (Fase 11) e QA para produção (Fase 12).

## Histórico de Alterações
- *01/08/2026:* Documentação inicial criada durante o Boot para a Fase 10 (Evolução 3D - Contact Futurista & Navbar/Footer Upgrade).
- *12/08/2026:* Implementação de Painel Admin (`/admin/portfolio`) seguro com `ProtectedRoute`, Supabase Auth (`Login.jsx`) e fortificação rigorosa de banco/storage (RLS configurado para `authenticated` only).
