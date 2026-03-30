# 🚀 NEXUS Platform

> **Infraestrutura de validação de estratégias de monetização e laboratório de conversão.**

O **NEXUS** não é apenas uma landing page — é um ecossistema orientado a dados projetado para capturar comportamento, rastrear origens de tráfego com precisão (UTMs e Ref Codes) e identificar padrões de conversão. Construído sob uma arquitetura de Monorepo, ele divide responsabilidades claras entre um _Frontend reativo_ e um _Backend robusto de ingestão de eventos_.

---

## 💻 Tech Stack

A stack foi escolhida com foco em **Type-Safety de ponta a ponta**, performance e escalabilidade.

### 🌐 Frontend (SPA)

- **Framework:** Vue 3 (Composition API) + Vite
- **Linguagem:** TypeScript (Strict Mode)
- **Gerenciamento de Estado:** Pinia
- **Roteamento:** Vue Router
- **Estilização:** Tailwind CSS v4
- **Validação:** VeeValidate + Zod

### ⚙️ Backend (API REST)

- **Framework:** NestJS (v11)
- **Linguagem:** TypeScript (Strict Mode)
- **ORM:** Prisma (v7+) com Adapter Nativo (pg)
- **Autenticação:** Passport + JWT
- **Validação:** class-validator & class-transformer

### 🗄️ Dados & Infraestrutura

- **Banco de Dados:** PostgreSQL 16
- **Gerenciador de Pacotes:** pnpm (Workspaces / Monorepo)
- **Containerização:** Docker & Docker Compose
- **Web Server / Proxy:** Nginx
- **CI/CD:** GitHub Actions

---

## 🧩 Arquitetura do Sistema

O projeto utiliza a abordagem de **Monorepo** gerenciado pelo `pnpm-workspace`, permitindo compartilhamento de linting, tipagens e ferramentas entre as camadas, mantendo o controle de dependências isolado onde necessário.

```text
nexus/
├── frontend/           # Aplicação Client-side (UI, SPA, Formulários)
├── backend/            # API, Regras de Negócio, Autenticação e Prisma ORM
├── docker-compose.yml  # Orquestração do banco de dados (Dev) e serviços
└── pnpm-workspace.yaml # Configuração do ecossistema Monorepo
```

### Principais Domínios (Módulos)

1. **🚦 Engine de Tracking (Analytics)**
   - Captura automática de UTMs e Ref Codes.
   - Eventos rastreados em funil: `view` ➡️ `form_start` ➡️ `conversion`.
   - Conformidade com LGPD/GDPR: Deduplicação de visualizações usando Hash SHA-256 de IPs (sem armazenamento de PII).
2. **📝 Headless CMS (Landing Page)**
   - Motor de renderização JSON determinístico.
   - Ativação/desativação de blocos (Hero, Social Proof, etc.) sem necessidade de novos deploys.
3. **📋 Funil de Conversão (Formulário)**
   - Formulário multi-etapas reativo.
   - Persistência progressiva de sessão (evita perda de dados em reloads/mobile).
4. **📊 Admin Dashboard**
   - Agregação de KPIs em tempo real.
   - Visão de performance isolada por _Creator_.

---

## 🛠️ Setup Local (Ambiente de Desenvolvimento)

### Pré-requisitos

Certifique-se de ter instalado em sua máquina:

- **Node.js** (v20 LTS ou superior)
- **pnpm** (v9 ou superior)
- **Docker** e **Docker Compose**

### 1. Clonando e Instalando

Na raiz do projeto, instale todas as dependências do Monorepo em um único comando:

```bash
git clone https://github.com/SUA_ORG/nexus.git
cd nexus
pnpm install
```

### 2. Variáveis de Ambiente

Copie os arquivos de exemplo para criar suas variáveis locais:

- **Backend:** `cp backend/.env.example backend/.env`
- **Frontend:** `cp frontend/.env.example frontend/.env` _(se aplicável)_

### 3. Subindo a Infraestrutura (Banco de Dados)

Inicie o container do PostgreSQL em background:

```bash
docker-compose up -d postgres
```

### 4. Configurando o Banco de Dados (Prisma)

Com o banco rodando, execute as migrações e popule o banco com dados iniciais (Seed):

```bash
cd backend
pnpm dlx prisma generate
pnpm dlx prisma migrate dev --name init
pnpm dlx prisma db seed
cd ..
```

### 5. Executando a Aplicação

Abra dois terminais na raiz do projeto (`nexus/`) para rodar os serviços simultaneamente, ou navegue para cada pasta:

**Terminal 1 (Backend):**

```bash
cd backend
pnpm run start:dev
# A API estará disponível em http://localhost:3000
# Documentação Swagger em http://localhost:3000/api
```

**Terminal 2 (Frontend):**

```bash
cd frontend
pnpm run dev
# A aplicação web estará disponível em http://localhost:5173
```

---

## 🛡️ Padrões e Boas Práticas Adotadas

- **Fail-Safe Tracking:** O sistema de tracking de eventos no Frontend engole falhas silenciosamente. Um erro de rede no analytics nunca impedirá o usuário de navegar ou converter.
- **Segurança de Senhas:** Senhas e segredos JWT nunca trafegam em plain-text. Hashes são gerados utilizando `bcrypt`.
- **Zero 'any' Policy:** O strict mode do TypeScript está ativado em ambos os projetos para garantir segurança de tipos nos contratos entre Frontend e API.
- **Prisma v7+:** Utilização moderna do Prisma passando a string de conexão via `Adapter` no Node, mantendo o `schema.prisma` limpo e seguro.

---

## 🚀 Próximos Passos (Roadmap)

-[ ] Implementação do Dashboard individual para o Creator.

- [ ] Exportação de relatórios analíticos em CSV/XLSX.
- [ ] Testes End-to-End (E2E) em rotas críticas de conversão.
- [ ] Otimização de pipeline CI/CD para automação de testes no GitHub Actions.

---

<p align="center">
  Desenvolvido com ☕ e foco em dados por <b>Caíque Gaspar</b>.
</p>
