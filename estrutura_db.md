# Estrutura do Banco de Dados - 307tech

Este documento descreve a estrutura de dados para o projeto 307tech.

## Tabelas Atuais

### 1. Leads (Contatos)
Armazena informações de potenciais clientes.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| nome | VARCHAR | Nome completo |
| email | VARCHAR | Email |
| whatsapp | VARCHAR | Número de WhatsApp |
| servico_interesse | ENUM | Serviço desejado |
| mensagem | TEXT | Mensagem detalhada |
| status | ENUM | Status (Novo, Em Atendimento, Finalizado) |
| criado_em | TIMESTAMP | Data de criação |

### 2. Projetos (Portfólio)
Tabela para gerenciar os trabalhos exibidos no site.

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | UUID | Identificador único |
| `nome` | VARCHAR | Nome personalizado |
| `titulo` | VARCHAR | Título do projeto |
| `categoria` | VARCHAR | Tipo: `sistema`, `web`, `app` |
| `descricao` | TEXT | Descrição |
| `imagem_url` | VARCHAR | Link da imagem (Storage) |
| `tags` | ARRAY | Tecnologias |
| `github_url` | VARCHAR | Link GitHub |
| `live_url` | VARCHAR | Link Live |
| `ordem` | INTEGER | Ordem de exibição |

---

## Supabase Storage

### Bucket: `portfolio-images`
Armazenamento de mockups e screenshots.

---

## Segurança & Regras
- RLS (Row Level Security) habilitado em todas as tabelas.
- Leitura pública permitida para projetos.
- Escrita protegida por rate limiting para leads.

---

## SQL Seed (Exemplos de Projetos)

```sql
INSERT INTO projects (titulo, categoria, descricao, imagem_url, tags, ordem) VALUES
('Quantum Dashboard', 'Sistemas', 'Plataforma de análise de dados em tempo real com visualização 3D e métricas neurais.', 'https://images.unsplash.com/photo-1551288049-bbbda536ad41?auto=format&fit=crop&q=80&w=1000', ARRAY['React', 'Three.js', 'Node.js'], 1),
('Nexus Mobile App', 'App', 'Aplicativo de gestão de ativos criptográficos com interface ultra-minimalista.', 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&q=80&w=1000', ARRAY['React Native', 'Supabase', 'Tailwind'], 2),
('CyberCommerce', 'Web', 'E-commerce de alta performance focado em vestuário tecnológico e techwear.', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000', ARRAY['Next.js', 'Stripe', 'Framer Motion'], 3);
```
