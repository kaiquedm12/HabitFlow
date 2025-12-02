# 🎯 HabitFlow

**HabitFlow** é uma aplicação web completa para gerenciamento e acompanhamento de hábitos diários. O projeto permite que você crie, monitore e mantenha seus hábitos de forma organizada, com visualizações de progresso e sequências (streaks).

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Arquitetura](#-arquitetura)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação e Configuração](#-instalação-e-configuração)
- [Execução](#-execução)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [API Endpoints](#-api-endpoints)
- [Banco de Dados](#-banco-de-dados)
- [Autor](#-autor)
- [Licença](#-licença)

---

## 💡 Sobre o Projeto

O HabitFlow é uma solução full-stack desenvolvida para ajudar usuários a construir e manter hábitos saudáveis. Com uma interface moderna e intuitiva, a aplicação oferece:

- Sistema de autenticação seguro
- Dashboard com estatísticas em tempo real
- Calendário visual para acompanhamento de progresso
- Sistema de streaks para motivação contínua

---

## ✨ Funcionalidades

- ✅ **Autenticação completa** - Registro e login de usuários com JWT
- ✅ **Dashboard interativo** - Visão geral das estatísticas e progresso
- ✅ **CRUD de hábitos** - Criar, visualizar, editar e excluir hábitos
- ✅ **Tracking visual** - Calendário com marcação de dias concluídos
- ✅ **Sistema de streaks** - Acompanhamento de sequências de dias consecutivos
- ✅ **Filtros e buscas** - Encontre seus hábitos rapidamente
- ✅ **Categorização** - Organize hábitos por categorias
- ✅ **Frequência personalizável** - Hábitos diários ou em dias específicos da semana
- ✅ **Interface responsiva** - Funciona em desktop, tablet e mobile

---

## 🛠 Tecnologias

### Frontend
| Tecnologia | Descrição |
|------------|-----------|
| **React 19** | Biblioteca para construção de interfaces |
| **TypeScript** | Superset JavaScript com tipagem estática |
| **Vite** | Build tool rápido e moderno |
| **Tailwind CSS** | Framework CSS utilitário |
| **React Router** | Roteamento de páginas |
| **Axios** | Cliente HTTP para requisições à API |
| **React Icons** | Biblioteca de ícones |
| **date-fns** | Manipulação de datas |

### Backend
| Tecnologia | Descrição |
|------------|-----------|
| **Node.js** | Runtime JavaScript |
| **Express** | Framework web minimalista |
| **PostgreSQL** | Banco de dados relacional |
| **JWT** | Autenticação via tokens |
| **bcryptjs** | Criptografia de senhas |
| **Joi** | Validação de dados |

---

## 🏗 Arquitetura

O projeto segue uma arquitetura **monorepo** com separação clara entre frontend e backend:

```
HabitFlow/
├── backend/          # API REST com Node.js e Express
├── front-end/        # Aplicação React com TypeScript
└── README.md         # Documentação do projeto
```

---

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (v18 ou superior)
- **npm** ou **yarn**
- **PostgreSQL** (v13 ou superior)
- **Git**

---

## 🚀 Instalação e Configuração

### 1. Clone o repositório

```bash
git clone https://github.com/kaiquedm12/HabitFlow.git
cd HabitFlow
```

### 2. Configure o Banco de Dados

1. Crie um banco de dados PostgreSQL:
```sql
CREATE DATABASE habitflow;
```

2. Execute as migrations para criar as tabelas:
```bash
psql -d habitflow -f backend/migrations/001_create_tables.sql
```
> 💡 Você também pode usar o pgAdmin ou outro cliente PostgreSQL para executar o script SQL.

### 3. Configure as Variáveis de Ambiente

Crie um arquivo `.env` na pasta `backend/` baseado no exemplo:

```env
DATABASE_URL=postgresql://usuario:senha@localhost:5432/habitflow
JWT_SECRET=sua_chave_secreta_muito_segura
PORT=4000
```

### 4. Instale as Dependências

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd front-end
npm install
```

---

## ▶️ Execução

### Executar o Backend (API)

```bash
cd backend
npm run dev
```
> 🌐 API disponível em: `http://localhost:4000/api`

### Executar o Frontend

```bash
cd front-end
npm run dev
```
> 🌐 Aplicação disponível em: `http://localhost:5173`

### Build para Produção

**Frontend:**
```bash
cd front-end
npm run build
```

**Backend:**
```bash
cd backend
npm start
```

---

## 📁 Estrutura do Projeto

### Backend (`/backend`)

```
backend/
├── migrations/             # Scripts SQL de migração
│   └── 001_create_tables.sql
├── src/
│   ├── controllers/        # Controladores (lógica de negócio)
│   ├── middlewares/        # Middlewares (auth, error handler)
│   ├── routes/             # Definição de rotas
│   ├── utils/              # Funções utilitárias
│   ├── db.js               # Configuração do banco de dados
│   └── server.js           # Ponto de entrada da aplicação
├── .env                    # Variáveis de ambiente
└── package.json
```

### Frontend (`/front-end`)

```
front-end/
├── public/                 # Arquivos estáticos
├── src/
│   ├── assets/             # Imagens e recursos
│   ├── components/         # Componentes reutilizáveis
│   │   ├── ui/             # Componentes base (Button, Input, Card, etc)
│   │   └── layout/         # Componentes de layout (Header, Sidebar, Footer)
│   ├── contexts/           # Context API (Auth, Habits, Toast)
│   ├── pages/              # Páginas da aplicação
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Habits.tsx
│   │   ├── HabitForm.tsx
│   │   └── HabitDetail.tsx
│   ├── services/           # Serviços de API (axios)
│   ├── types/              # Tipos TypeScript
│   ├── utils/              # Funções utilitárias
│   ├── App.tsx             # Componente principal com rotas
│   ├── main.tsx            # Entry point
│   └── index.css           # Estilos globais
├── tailwind.config.js      # Configuração do Tailwind
├── vite.config.ts          # Configuração do Vite
└── package.json
```

---

## 🔗 API Endpoints

### Autenticação

| Método | Endpoint | Descrição | Body |
|--------|----------|-----------|------|
| `POST` | `/api/auth/register` | Registrar novo usuário | `{ name, email, password }` |
| `POST` | `/api/auth/login` | Fazer login | `{ email, password }` |
| `GET` | `/api/auth/me` | Obter dados do usuário logado | - (Bearer token) |

### Hábitos (requer autenticação)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/habits` | Listar todos os hábitos do usuário |
| `POST` | `/api/habits` | Criar novo hábito |
| `GET` | `/api/habits/:id` | Obter detalhes de um hábito |
| `PUT` | `/api/habits/:id` | Atualizar um hábito |
| `DELETE` | `/api/habits/:id` | Excluir um hábito |

### Tracking de Hábitos (requer autenticação)

| Método | Endpoint | Descrição | Body |
|--------|----------|-----------|------|
| `POST` | `/api/habits/:id/track` | Marcar hábito em uma data | `{ date: "YYYY-MM-DD", completed: true }` |
| `GET` | `/api/habits/:id/track/:date` | Verificar status em uma data | - |

### Dashboard (requer autenticação)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/dashboard/overview` | Estatísticas gerais |
| `GET` | `/api/dashboard/streaks/:habitId` | Sequências de um hábito |

---

## 🗄 Banco de Dados

### Modelo de Dados

O banco de dados possui três tabelas principais:

#### Tabela `users`
| Coluna | Tipo | Descrição |
|--------|------|-----------|
| id | SERIAL | Identificador único |
| name | VARCHAR(100) | Nome do usuário |
| email | VARCHAR(150) | E-mail (único) |
| password | TEXT | Senha criptografada |
| created_at | TIMESTAMP | Data de criação |

#### Tabela `habits`
| Coluna | Tipo | Descrição |
|--------|------|-----------|
| id | SERIAL | Identificador único |
| user_id | INTEGER | Referência ao usuário |
| title | VARCHAR(100) | Título do hábito |
| description | TEXT | Descrição |
| category | VARCHAR(50) | Categoria |
| frequency | JSONB | Frequência (`{"type":"daily"}` ou `{"type":"weekly","days":[1,3,5]}`) |
| status | VARCHAR(20) | Status (active/inactive) |
| start_date | DATE | Data de início |
| created_at | TIMESTAMP | Data de criação |

#### Tabela `habit_tracking`
| Coluna | Tipo | Descrição |
|--------|------|-----------|
| id | SERIAL | Identificador único |
| habit_id | INTEGER | Referência ao hábito |
| date | DATE | Data do registro |
| completed | BOOLEAN | Se foi completado |
| created_at | TIMESTAMP | Data de criação |

---

## 👤 Autor

**Kaique** - [GitHub](https://github.com/kaiquedm12)

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<div align="center">
  <p>Feito com ❤️ para ajudar você a construir melhores hábitos!</p>
</div>
