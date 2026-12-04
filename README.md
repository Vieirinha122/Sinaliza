# Sinaliza

Central de chamados com Machine Learning para sugerir categorias e encontrar chamados semelhantes, construída como uma trilha prática de desenvolvimento fullstack.

> **Status atual:** fases 0 a 3 concluídas. A fase 4, UX e design system, está em andamento. O backend básico já está rodando.

## Objetivo

O sistema permitirá que solicitantes cadastrem e acompanhem seus chamados. Um modelo de Machine Learning sugerirá a categoria de cada chamado, enquanto atendentes poderão gerenciar a operação e acompanhar as métricas do modelo.

A primeira versão incluirá:

- versionamento com Git;
- frontend e backend com TypeScript;
- persistência em PostgreSQL;
- autenticação e autorização por perfil;
- CRUD de chamados;
- classificação de texto e busca por similaridade;
- confirmação ou correção humana das sugestões;
- documentação e deploy.

## Documentação

- [Visão e arquitetura](docs/visao-e-arquitetura.md)
- [Plano de implementação](docs/plano-de-implementacao.md)
- [Diário de aprendizado](docs/diario-de-aprendizado.md)
- [Revisão entre fases](docs/revisao-entre-fases.md)
- [Caderno de comandos](docs/caderno-de-comandos.md)
- [Guia de preparação de projeto](docs/guia-de-preparacao-de-projeto.md)

A documentação viva da implementação fica neste repositório. As notas do Obsidian são usadas como material pessoal de estudo e revisão.

## Stack prevista

- **Frontend:** React, Vite, TypeScript, shadcn/ui com tema próprio, TanStack Query, React Hook Form e Zod.
- **Backend:** Node.js, Express, TypeScript, Prisma, Zod e Helmet.
- **Banco:** PostgreSQL com NeonDB.
- **Machine Learning:** Python e scikit-learn.
- **Inferência:** serviço Python pequeno com FastAPI, sem regras de negócio.
- **Autenticação:** access token curto em memória e refresh token em cookie seguro.

## Modo prática

O desenvolvimento será feito em fases pequenas. Antes de cada etapa, o aprendiz explica como pretende resolver. Os comandos e o código são escritos e executados por ele, com uma dica por vez quando necessário.

Cada fase termina com verificação manual, revisão de código, registro do aprendizado e atualização da documentação. Commits e pushes são feitos pelo aprendiz.

## Instalação e execução

Os comandos serão documentados aqui e no caderno de comandos conforme forem efetivamente compreendidos e validados em cada fase. Isso evita documentar uma estrutura que ainda não existe.
