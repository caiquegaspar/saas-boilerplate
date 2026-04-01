# 🚀 NEXUS Platform

> **Infraestrutura de validação de estratégias de monetização e laboratório de conversão.**

O **NEXUS** não é apenas uma landing page — é um ecossistema orientado a dados projetado para capturar comportamento, rastrear origens de tráfego com precisão (UTMs e Ref Codes) e identificar padrões de conversão. Construído sob uma arquitetura de Monorepo, ele divide responsabilidades claras entre um _Frontend reativo_ e um _Backend robusto de ingestão de eventos_.

📚 **Para um mergulho profundo nas decisões técnicas e estruturais, consulte nosso[Manual de Arquitetura](./ARQUITETURA.md).**

---

## 💻 Tech Stack

A stack foi escolhida com foco em **Type-Safety de ponta a ponta**, performance e escalabilidade.

- **Frontend:** Vue 3 (Composition API) + Vite + Pinia + Tailwind CSS v4
- **Backend:** NestJS (v11) + Prisma ORM (v7+) + JWT Auth
- **Infraestrutura:** PostgreSQL 16 + pnpm Workspaces + Docker & Docker Compose

---

## 🛠️ Quick Start (Setup Local)

A arquitetura do projeto permite que você rode todo o ecossistema a partir da raiz, sem precisar navegar entre as pastas.

### 1. Pré-requisitos

- **Node.js** (v20 LTS ou superior)
- **pnpm** (v9 ou superior)
- **Docker** rodando na máquina

### 2. Instalação e Variáveis de Ambiente

Clone o repositório, instale as dependências e configure os ambientes:

```bash
git clone https://github.com/Nexus-Platform-Project/nexus.git
cd nexus

# Instala todas as dependências do monorepo
pnpm install

# Cria os arquivos de configuração local
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 3. Subindo o Banco de Dados

Ligue o container do PostgreSQL e rode as migrações/seeds do Prisma com os comandos automatizados:

```bash
pnpm run db          # Inicia o Docker em background
pnpm run db:migrate  # Cria as tabelas do banco
pnpm run db:seed     # Popula o banco com dados de teste
```

### 4. Executando a Aplicação

Inicie o Frontend e o Backend simultaneamente com um único comando:

```bash
pnpm run dev
```

✅ **Tudo pronto!**

- **Frontend (App):** `http://localhost:5173`
- **Backend (API):** `http://localhost:3000/api`
- **Swagger (Docs):** `http://localhost:3000/api/docs`
- **Prisma Studio (Ver o Banco):** `pnpm run db:studio` (em um novo terminal)

---

## 🛡️ Padrões e Boas Práticas Adotadas

- **Fail-Safe Tracking:** O sistema de tracking de eventos no Frontend engole falhas silenciosamente. Um erro de rede no analytics nunca impedirá o usuário de navegar ou converter.
- **Segurança de Senhas:** Senhas e segredos JWT nunca trafegam em plain-text. Hashes são gerados utilizando `bcrypt`.
- **Zero 'any' Policy:** O strict mode do TypeScript está ativado em ambos os projetos para garantir segurança de tipos nos contratos entre Frontend e API.
- **Prisma v7+:** Utilização moderna do Prisma passando a string de conexão via `Adapter` no Node, mantendo o `schema.prisma` limpo e seguro.

---

## 🚀 Roadmap de Desenvolvimento

-[x] Fase 1: Base Técnica, Infraestrutura e Monorepo.

- [ ] Fase 2: Sistema de conteúdo editável (CMS leve).
- [ ] Fase 3: Formulário multi-etapas dinâmico.
- [ ] Fase 4: Engine de Tracking.
- [ ] Fase 5: Admin Dashboard.

---

<p align="center">
  Desenvolvido com ☕ e foco em dados por <b>Caíque Gaspar</b>.
</p>
