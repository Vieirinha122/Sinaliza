# Sinaliza — Diário de aprendizado

## Situação atual

- **Fase atual:** 5 — Casca do frontend (em andamento).
- **Estado:** projeto React criado com Vite, `App.tsx` simplificado e servidor rodando.
- **Ponto de partida:** começando terminal, desenvolvimento fullstack e Machine Learning do zero.
- **Objetivo final:** aplicação com Git, login, permissões e deploy.

## Regras do modo prática

- Explicar primeiro como pretendo resolver, em Portugol ou com minhas palavras.
- Pedir somente uma dica quando travar.
- Digitar e executar meus próprios comandos e código.
- Usar os erros como parte do aprendizado.
- Fazer a verificação manual.
- Registrar comandos em [Caderno de comandos](caderno-de-comandos.md).
- Usar [Revisão entre fases](revisao-entre-fases.md) quando houver lacunas.
- Fazer meus próprios commits e pushes depois da revisão.

## Registro das fases

| Fase | Situação | O que consegui explicar sozinho | O que ainda preciso revisar |
|---|---|---|---|
| 0 — Escopo | Concluída em 2026-12-04 | Ainda não avaliado | Diferença entre as partes da arquitetura |
| 1 — Ambiente | Concluída em 2026-12-04 | Verificar ferramentas e abrir o projeto no editor | Navegar entre pastas pelo terminal |
| 2 — Git e repositório | Concluída em 2026-12-04 | Iniciar repositório, preparar arquivos, commitar e conectar remoto | Revisar comandos de comparação e desfazer mudanças |
| 3 — Casca do backend | Concluída em 2026-12-04 | Criar servidor Express com TypeScript, endpoint `/health` e variável de ambiente `PORT` | Revisar middlewares e estrutura de pastas |
| 4 — UX e design system | Concluída em 2026-12-04 | Definir tema, paleta, tipografia, ícones e espaçamento | Aplicar tokens em componentes |
| 5 — Casca do frontend | Em andamento | Criar projeto React com Vite e simplificar `App.tsx` | Entender estrutura do React e organização de componentes |

## Diagnóstico inicial da fase 1

Responder sem pesquisar primeiro, mesmo que a resposta seja “não sei”:

1. O que eu acho que acontece quando executo um comando no terminal?
2. Qual a diferença entre abrir uma pasta no explorador de arquivos e navegar até ela no terminal?
3. Para que eu acho que servem Node.js, npm, Git e Python?
4. O que significa um comando ser reconhecido em qualquer pasta?

## Erros que viraram aprendizado

| Data | O que tentei | O que aconteceu | Causa descoberta | Como resolvi |
|---|---|---|---|---|
| | | | | |

## O que já consigo refazer sem ajuda

- [x] Abrir o terminal e descobrir em qual pasta estou.
- [ ] Navegar até uma pasta informada.
- [x] Verificar versões das ferramentas.
- [x] Explicar alteração, stage e commit.
- [x] Iniciar o backend e verificar seu endpoint de saúde.
- [ ] Iniciar o frontend e identificar sua porta.
- [x] Simplificar `App.tsx` e verificar se a página carrega.
- [ ] Explicar uma requisição do React ao Express.
- [ ] Explicar uma migration.
- [ ] Diferenciar autenticação de autorização.
- [ ] Explicar treino, teste, feature e rótulo.
- [ ] Treinar e avaliar um classificador básico.
- [ ] Explicar a contingência e o feedback humano da IA.
- [ ] Explicar o deploy de cada serviço.

## Retrospectiva da fase 1

- O que fiz sem ajuda: `pwd`, `ls`, `node -v`, `npm -v`, `git --version`, `python --version`, `pip --version` e abrir a pasta do projeto no editor.
- Onde precisei de dica: qual comando mostrar a pasta atual e qual flag perguntar a versão.
- Qual erro mais me ensinou: `antigravity .` não reconhecido, porque o comando não estava no PATH.
- O que ainda não consigo explicar: navegar entre pastas pelo terminal e inicializar o Git.
- Estou pronto para a próxima fase? Sim, porque já sei verificar o ambiente e abrir o projeto no editor.

## Retrospectiva da fase 3

- O que fiz sem ajuda: criar a pasta `api`, instalar o Express e o TypeScript, configurar o `tsconfig`, criar `src/server.ts`, usar `dotenv` e expor `/health`.
- Onde precisei de dica: instalar tipos, iniciar o servidor e ler a variável `PORT` do ambiente.
- Qual erro mais me ensinou: tentar usar `response` importado, quando o correto é usar o argumento da rota.
- O que ainda não consigo explicar: middlewares e organização de pastas.
- Estou pronto para a próxima fase? Sim, porque o backend básico já está funcionando.
