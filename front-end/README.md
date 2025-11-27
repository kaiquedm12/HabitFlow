# HabitFlow - Frontend

Frontend do HabitFlow desenvolvido com React, TypeScript e Tailwind CSS.

## Tecnologias

- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios
- React Icons
- date-fns

## Instalação

```bash
npm install
```

## Executar em Desenvolvimento

```bash
npm run dev
```

O frontend estará disponível em `http://localhost:5173`

## Build para Produção

```bash
npm run build
```

## Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── ui/             # Componentes base (Button, Input, Card, etc)
│   ├── layout/         # Componentes de layout (Header, Sidebar, Footer)
│   └── ProtectedRoute.tsx
├── contexts/           # Context API (Auth, Habits, Toast)
├── pages/              # Páginas da aplicação
├── services/           # Serviços de API
├── types/              # Tipos TypeScript
├── utils/              # Funções utilitárias
├── App.tsx             # Componente principal com rotas
└── main.tsx            # Entry point
```

## Configuração

Certifique-se de que o backend está rodando em `http://localhost:4000`. O Vite está configurado para fazer proxy das requisições `/api` para o backend.

## Funcionalidades

- ✅ Autenticação (Login/Registro)
- ✅ Dashboard com estatísticas
- ✅ CRUD completo de hábitos
- ✅ Tracking visual com calendário
- ✅ Sequências (streaks)
- ✅ Filtros e buscas
- ✅ Interface responsiva e moderna
