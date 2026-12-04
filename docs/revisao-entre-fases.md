# Sinaliza — Revisão entre fases

Use estes prompts e perguntas para revisar antes de avançar. A revisão deve descobrir lacunas, não apenas repetir comandos.

## Prompt para começar a fase 1

> Modo prática. Estou no projeto Sinaliza, usando Git, React, Vite, TypeScript, Node.js, Express, Prisma, PostgreSQL, Python e scikit-learn. Ainda não concluí nenhuma fase de implementação e estou começando terminal, fullstack e ML do zero. Quero começar pela fase 1, preparação do ambiente. Não me entregue comandos ou código prontos: comece fazendo perguntas para descobrir onde estão minhas lacunas e ofereça apenas uma dica por vez.

## Prompt para revisar antes da próxima fase

Substitua os colchetes:

> Modo prática. Estou no projeto Sinaliza, usando Git, React, Vite, TypeScript, shadcn/ui, TanStack Query, React Hook Form, Zod, Node.js, Express, Prisma, PostgreSQL/NeonDB, Python, scikit-learn e FastAPI somente para inferência. Concluí estas fases: [listar fases e entregas]. Quero revisar o que aprendi antes da fase [número e nome]. Não me entregue código pronto: comece me fazendo perguntas para descobrir onde estão minhas lacunas. Faça uma pergunta por vez, considere minha resposta e dê no máximo uma dica quando eu travar.

## Perguntas por assunto

### Terminal e ambiente

- Como descubro em qual pasta o terminal está?
- Por que alguns comandos funcionam em qualquer pasta?
- Qual a diferença entre instalar uma ferramenta e instalar uma dependência do projeto?
- O que cada versão instalada confirma?

### Git

- Qual a diferença entre salvar, colocar em stage e commitar?
- Como confiro o que entrará no commit?
- Por que credenciais entram no `.gitignore`?
- O que o push altera no remoto?

### Backend e frontend

- Qual o caminho de uma requisição até a resposta do Express?
- Para que serve um middleware?
- O que pertence ao React e o que pertence ao backend?
- Por que cache de dados não substitui banco?

### Banco e autenticação

- O que uma migration representa?
- Por que não aceitar perfil ou proprietário pelo payload?
- Qual a diferença entre autenticação e autorização?
- Por que access token em memória e refresh token em cookie HttpOnly?
- O que acontece quando a sessão expira em duas abas?

### Machine Learning

- O que são features e rótulos no Sinaliza?
- Por que separar treino e teste?
- O que seria vazamento de dados?
- Por que usar uma baseline?
- Quando F1 macro é mais útil que acurácia?
- O que a matriz de confusão revela?
- Por que feedback não retreina automaticamente?
- Por que alta confiança não garante acerto?

### Deploy

- Qual a diferença entre desenvolvimento e build de produção?
- O que a inferência precisa além do código Python?
- Como configurar segredos sem colocá-los no Git?
- Como diagnosticar frontend publicado sem comunicação com a API?
- Como desfazer uma publicação com problema?

## Critério para avançar

1. O que eu fiz?
2. Por que foi necessário?
3. Como verifiquei?
4. Qual erro eu saberia diagnosticar?
5. O que ainda apenas repito sem entender?
