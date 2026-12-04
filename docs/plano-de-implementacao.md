# Sinaliza — Plano de implementação

> Este documento apresenta o caminho completo. As fases serão executadas individualmente, com revisão e confirmação antes de avançar.

## Progresso

- [x] Fase 0 — Escopo e documentação inicial
- [x] Fase 1 — Terminal e preparação do ambiente
- [ ] Fase 2 — Git e repositório
- [ ] Fase 3 — Casca do backend
- [ ] Fase 4 — UX e design system
- [ ] Fase 5 — Casca do frontend
- [ ] Fase 6 — Banco de dados e Prisma
- [ ] Fase 7 — Autenticação no backend
- [ ] Fase 8 — Autenticação no frontend
- [ ] Fase 9 — Regra de chamados no backend
- [ ] Fase 10 — Telas de chamados
- [ ] Fase 11 — Dataset e fundamentos de ML
- [ ] Fase 12 — Treinamento e avaliação
- [ ] Fase 13 — Serviço de inferência
- [ ] Fase 14 — Integração entre Express e modelo
- [ ] Fase 15 — Sugestão e feedback na interface
- [ ] Fase 16 — Chamados semelhantes
- [ ] Fase 17 — Métricas e acompanhamento
- [ ] Fase 18 — Revisão de segurança e usabilidade
- [ ] Fase 19 — Deploy
- [ ] Fase 20 — Documentação final e release

## Fase 0 — Escopo e documentação inicial

**Entrega:** visão, arquitetura, plano e materiais do modo prática no repositório e no vault.

**Status:** concluída; nenhum código da aplicação foi criado.

## Fase 1 — Terminal e preparação do ambiente

**Objetivo:** aprender a abrir o terminal, localizar a pasta atual, navegar entre diretórios e verificar ferramentas.

**Entrega:** Node.js LTS, npm, Git, Python, pip e editor de código identificados e verificados.

**Conceitos:** caminho absoluto e relativo, PATH, terminal, gerenciador de pacotes e versão LTS.

**Conclusão:** explicar cada ferramenta e repetir as verificações sem resposta pronta.

## Fase 2 — Git e repositório

**Objetivo:** usar a raiz já existente, revisar a documentação inicial e inicializar o versionamento.

**Entrega:** `.gitignore`, repositório local, repositório remoto e primeiro commit executado pelo aprendiz.

**Conceitos:** working tree, stage, commit, branch, remoto e arquivos ignorados.

**Regra:** o tutor revisa e prepara mensagens; o aprendiz executa commits e pushes.

## Fase 3 — Casca do backend

**Objetivo:** criar o menor backend Express possível, sem regra de negócio.

**Entrega:** Node com TypeScript, configuração de ambiente validada, middlewares básicos e endpoint de saúde.

**Conceitos:** package.json, scripts npm, dependências, rotas, Request, Response e middlewares.

## Fase 4 — UX e design system

**Objetivo:** definir fluxos e identidade visual antes das telas.

**Entrega:** mapa de fluxos, wireframes e `DESIGN_SYSTEM.md` com tema, tipografia, espaçamento, densidade, estados e componentes.

**Bloqueio:** nenhuma tela do produto antes dessa definição.

## Fase 5 — Casca do frontend

**Objetivo:** criar o React com Vite e aplicar o design system sem adicionar regras de chamados.

**Entrega:** frontend executando, rotas, tema customizado do shadcn/ui e layout responsivo.

**Conceitos:** componentes, props, estado, rotas, composição e tokens visuais.

## Fase 6 — Banco de dados e Prisma

**Objetivo:** modelar usuários, perfis, chamados, categorias, previsões e correções.

**Entrega:** PostgreSQL/NeonDB, schema Prisma, primeira migration e dados iniciais controlados.

**Conceitos:** relações, restrições, migrations, ORM, seed e segredos de conexão.

## Fase 7 — Autenticação no backend

**Objetivo:** implementar cadastro, login, renovação de sessão, logout e identificação do usuário.

**Entrega:** Argon2id, access token curto, refresh token HttpOnly/Secure/SameSite=strict, rotação, revogação, rate limit e rotas protegidas.

**Segurança:** identidade e perfil vêm do contexto autenticado, nunca do payload. Senhas e tokens não aparecem em logs.

## Fase 8 — Autenticação no frontend

**Objetivo:** construir acesso e manter a sessão consistente.

**Entrega:** cadastro, login, logout, rotas protegidas, renovação silenciosa e sincronização entre abas.

**Conceitos:** React Hook Form, Zod, TanStack Query, expiração e sincronização de autenticação.

## Fase 9 — Regra de chamados no backend

**Objetivo:** entregar o domínio antes da IA.

**Entrega:** criar, listar, consultar e atualizar chamados com propriedade, perfil e transições de status.

**Segurança:** um solicitante não pode acessar ou alterar chamados de outro.

## Fase 10 — Telas de chamados

**Objetivo:** ligar a interface ao CRUD revisado.

**Entrega:** lista, cadastro e detalhe com carregamento, erro, vazio e sucesso.

**Conceitos:** cache remoto, invalidação, mutations e formulários.

## Fase 11 — Dataset e fundamentos de ML

**Objetivo:** entender os dados antes de treinar.

**Entrega:** ambiente virtual Python, dataset rotulado, documentação das categorias e divisão entre treino e teste.

**Conceitos:** amostra, feature, rótulo, duplicidade, vazamento, desbalanceamento e baseline.

## Fase 12 — Treinamento e avaliação

**Objetivo:** comparar uma baseline com um classificador real.

**Entrega:** TF-IDF com regressão logística, avaliação por categoria, F1 macro, matriz de confusão e artefato versionado.

**Regra:** treinamento manual e separado das requisições.

## Fase 13 — Serviço de inferência

**Objetivo:** executar o modelo sem transferir regras de negócio ao Python.

**Entrega:** FastAPI carregando o modelo uma vez, validando entradas e devolvendo categoria, confiança e versão.

## Fase 14 — Integração entre Express e modelo

**Objetivo:** adicionar a previsão sem tornar o cadastro refém da IA.

**Entrega:** chamada HTTP, timeout, registro da previsão e contingência para indisponibilidade.

**Regra:** o Express decide o comportamento para falha ou baixa confiança.

## Fase 15 — Sugestão e feedback na interface

**Objetivo:** apresentar a IA como apoio, não como autoridade.

**Entrega:** sugestão, confirmação, correção e registro do feedback.

**Regra:** feedback não retreina automaticamente.

## Fase 16 — Chamados semelhantes

**Objetivo:** reaproveitar soluções usando similaridade de texto.

**Entrega:** ranking com TF-IDF e similaridade de cosseno dentro das permissões do usuário.

**Segurança:** o recorte autorizado acontece antes da busca.

## Fase 17 — Métricas e acompanhamento

**Objetivo:** acompanhar qualidade e correções humanas.

**Entrega:** visão do atendente com métricas, distribuição por categoria e versões do modelo.

## Fase 18 — Revisão de segurança e usabilidade

**Objetivo:** preparar o sistema para publicação.

**Entrega:** revisão de RBAC, ownership, Zod, CORS, Helmet, rate limits, logs, dependências, acessibilidade e fluxos de erro.

**Qualidade:** `/code-review` final, além das revisões por fase.

## Fase 19 — Deploy

**Objetivo:** publicar frontend, Express, inferência e banco.

**Entrega:** builds, migrations, variáveis, artefato do modelo, HTTPS, health checks e rollback.

**Decisão adiada:** comparar provedores por compatibilidade e custo nesta fase.

## Fase 20 — Documentação final e release

**Objetivo:** deixar o projeto executável e apresentável.

**Entrega:** README completo, arquitetura, variáveis exemplificadas sem segredos, model card, screenshots, retrospectiva e release versionada pelo aprendiz.

## Protocolo de cada fase

1. O aprendiz explica como resolveria.
2. O tutor faz perguntas e oferece uma dica por vez.
3. O aprendiz escreve e executa comandos ou código.
4. O tutor revisa sem reescrever tudo.
5. O aprendiz verifica manualmente.
6. O aprendiz explica o que aprendeu.
7. A documentação é atualizada.
8. A próxima fase só começa após confirmação.
