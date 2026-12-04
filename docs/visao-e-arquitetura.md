# Sinaliza — Visão e arquitetura

## Problema

Chamados sem categoria ou classificados incorretamente dificultam a organização do atendimento e o reaproveitamento de soluções anteriores.

O Sinaliza usará Machine Learning para sugerir uma categoria e localizar chamados semelhantes, sempre permitindo confirmação ou correção humana.

## Objetivo da primeira versão

- Solicitantes criam contas e gerenciam os próprios chamados.
- O sistema sugere categorias com um modelo treinado.
- O usuário confirma ou corrige a sugestão.
- Chamados semelhantes são apresentados dentro dos limites de acesso do usuário.
- Atendentes gerenciam chamados e acompanham métricas.
- A aplicação é versionada e publicada com todos os seus serviços.

## Perfis de acesso

| Perfil | Permissões previstas |
|---|---|
| Solicitante | Criar e acompanhar os próprios chamados, confirmar ou corrigir sugestões |
| Atendente | Acompanhar os chamados da operação, atualizar atendimentos e consultar métricas |

Toda autorização será verificada no backend. Esconder botões no frontend não será considerado controle de acesso.

## Fluxo principal

1. O usuário entra no sistema.
2. Ele informa título e descrição do problema.
3. O Express valida e salva o chamado.
4. O Express solicita uma previsão ao serviço de inferência.
5. A previsão, a confiança e a versão do modelo são registradas.
6. A interface apresenta a sugestão.
7. O usuário confirma ou corrige a categoria.
8. A correção fica disponível para avaliação e retreinamento manual futuro.
9. A busca de semelhantes considera somente registros que o usuário pode acessar.

## Stack

| Parte | Tecnologias |
|---|---|
| Versionamento | Git e GitHub |
| Frontend | React, Vite, TypeScript, shadcn/ui com tema próprio, TanStack Query, React Hook Form e Zod |
| Backend principal | Node.js, Express, TypeScript, Zod, Helmet e Prisma |
| Banco | PostgreSQL com NeonDB |
| Machine Learning | Python e scikit-learn |
| Inferência | FastAPI exclusivamente para execução do modelo |
| Autenticação | Access token curto em memória e refresh token em cookie HttpOnly, Secure e SameSite=strict |

## Arquitetura prevista

```mermaid
flowchart LR
    Pessoa[Pessoa usuária] --> Web[React]
    Web --> API[API Express]
    API --> Banco[(PostgreSQL)]
    API --> Inferencia[Serviço Python de inferência]
    Treinamento[Treinamento manual] -. gera artefato versionado .-> Inferencia
    Inferencia --> API
    API --> Web
```

### Por que separar a inferência?

O treinamento será feito em Python. Um pequeno serviço de inferência permite reutilizar o artefato sem introduzir uma conversão de formato logo no primeiro projeto.

O Express continua responsável por autenticação, autorização, persistência e regras de negócio. O serviço Python apenas executa o modelo e devolve seus resultados.

## Decisões de escopo

- O treinamento é manual, nunca executado a cada requisição.
- Uma falha na IA não impede o cadastro do chamado.
- Feedback humano não dispara retreinamento automático.
- O projeto usa dados sintéticos ou datasets com licença verificada.
- Esta versão não usa IA generativa.
- Testes automatizados somente serão adicionados se forem explicitamente solicitados.
- Os provedores de deploy serão comparados quando os requisitos estiverem claros.

## Fora do escopo

- Chat em tempo real.
- Respostas automáticas com IA generativa.
- Definição automática de prioridade.
- Anexos e notificações.
- Retreinamento contínuo.
- Dados reais de clientes.

## Critério de conclusão

A versão estará concluída quando o fluxo principal estiver publicado, as permissões estiverem aplicadas no backend, o modelo tiver métricas documentadas, a contingência sem IA funcionar e outra pessoa conseguir executar o projeto pelo README.

## Documentos relacionados

- [Plano de implementação](plano-de-implementacao.md)
- [Diário de aprendizado](diario-de-aprendizado.md)
- [Revisão entre fases](revisao-entre-fases.md)
- [Caderno de comandos](caderno-de-comandos.md)
