# DESIGN SYSTEM

> Sistema visual do projeto Sinaliza. Nenhuma tela, componente ou estilo deve ser criado fora destas decisões.

## Direção visual

- **Nome interno:** Sinaliza
- **Tema:** claro
- **Percepção desejada:** eficiência, clareza e confiabilidade
- **Contexto:** ferramenta de atendimento com apoio de Machine Learning

## Tema

O projeto usa **tema claro** por padrão.

Motivo:

- facilita a leitura de textos, tabelas e listas;
- reforça a sensação de ferramenta de trabalho;
- reduz cansaço visual em sessões longas.

Não usar tema escuro nesta primeira versão sem uma decisão explícita.

## Cores

As cores são tokens semânticos, não valores soltos em componentes.

| Token | Valor | Uso |
|---|---|---|
| `background` | `#F8FAFC` | fundo base da aplicação |
| `surface` | `#FFFFFF` | cards, painéis e áreas elevadas |
| `foreground` | `#111827` | texto principal |
| `muted-foreground` | `#475569` | texto secundário e legendas |
| `muted` | `#F1F5F9` | fundos neutros e áreas de apoio |
| `border` | `#E2E8F0` | bordas e divisores |
| `primary` | `#1D4ED8` | ações principais e elementos de destaque |
| `primary-foreground` | `#FFFFFF` | texto sobre a cor primária |
| `success` | `#16A34A` | feedback de sucesso |
| `danger` | `#DC2626` | erros e ações destrutivas |
| `warning` | `#D97706` | avisos e atenção |
| `info` | `#0EA5E9` | mensagens informativas |

Regras:

- Nenhuma cor deve ser escrita direto em componentes.
- Todas as cores passam por tokens.
- Não usar a paleta padrão do shadcn/ui sem customização.
- Não usar gradientes genéricos ou combinações aleatórias.

## Tipografia

Fonte principal: **Plus Jakarta Sans**

Escala:

| Uso | Tamanho | Peso |
|---|---|---|
| título principal | 24px | 700 |
| título de seção | 20px | 600 |
| título de componente | 18px | 600 |
| texto base | 16px | 400 |
| texto secundário | 14px | 400 |
| legenda | 12px | 500 |

Regras:

- Não usar `Inter`, Arial ou fonte padrão do sistema.
- Sempre aplicar a escala tipográfica definida.
- Evitar misturar pesos sem intenção.

## Iconografia

Biblioteca: **Lucide**

Estilo:

- traço fino;
- ícones monocromáticos;
- tamanho base 16px ou 20px;
- sem ícones decorativos sem função.

## Espaçamento

Escala de espaçamento:

- `4px`
- `8px`
- `12px`
- `16px`
- `24px`

Regras:

- Espaço entre blocos principais: `24px`
- Espaço entre elementos próximos: `8px` ou `12px`
- Espaço interno de cards: `16px`

## Raio de borda

Valor base: `6px`

Regras:

- Botões, inputs e cards usam o mesmo raio.
- Não usar cantos exagerados.
- Não usar elementos totalmente sem raio.

## Hierarquia visual

Prioridade de leitura:

1. título principal
2. ação principal
3. conteúdo principal
4. ações secundárias
5. textos de apoio

Regras:

- A ação principal deve ser visível sem rolagem.
- Ações secundárias têm menos destaque que a ação principal.
- A tela não deve exibir tudo de uma vez.
- O layout deve se ajustar ao contexto.

## Estados de interação

Todo elemento interativo deve ter:

- `hover`
- `focus-visible`
- `disabled`
- `loading`
- feedback claro de sucesso, erro ou vazio

Regras:

- Botão de envio desabilita durante o envio.
- Modais não fecham ao clicar fora.
- `Esc` só fecha modal sem formulário ou dado em edição.
- Elemento desabilitado mostra visual claramente inativo.

## Densidade

- média
- foco em produtividade
- sem grandes áreas vazias
- sem excesso de informação ao mesmo tempo

## Componentes base

Primeira versão deve priorizar:

- botão
- input
- card
- badge
- tabela simples
- mensagem de feedback

Estes componentes devem ser criados com base nos tokens.

## Acessibilidade

- contraste adequado entre texto e fundo
- foco visível
- rótulos claros
- feedback textual além de cor
- navegação por teclado

## Notas de implementação

- Tokens podem ser implementados como variáveis CSS e/ou configuração do Tailwind.
- Nenhum componente deve usar cor, raio ou fonte fixa fora do sistema.
- O sistema é a referência única antes de construir qualquer tela.
