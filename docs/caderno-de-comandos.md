# Sinaliza — Caderno de comandos

> Preencher depois de executar cada comando, com minhas próprias palavras. Não registrar senhas, tokens, strings completas de conexão ou URLs com credenciais.

## Versões do ambiente

| Ferramenta | Versão | Para que serve, com minhas palavras | Data |
|---|---|---|---|
| Node.js | 22.14.0 | Ambiente que executa JavaScript fora do navegador | 2026-12-04 |
| npm | 10.9.2 | Gerenciador de pacotes do Node | 2026-12-04 |
| Git | 2.54.0.windows.1 | Versiona o projeto e guarda o histórico de alterações | 2026-12-04 |
| Python | 3.14.7 | Linguagem e ambiente usados no lado de Machine Learning | 2026-12-04 |
| pip | 26.2.1 | Gerenciador de pacotes do Python | 2026-12-04 |

## Comandos executados

| Fase | Comando | O que eu esperava | O que aconteceu | Por que funcionou |
|---|---|---|---|---|
| 1 | pwd | Mostrar onde eu estava | Mostrou `C:\PROJETOS_PESSOAIS\Sinaliza` | Pergunta a pasta atual ao terminal |
| 1 | ls | Listar o conteúdo da pasta | Mostrou `docs` e `README.md` | Lista o que está dentro da pasta atual |
| 1 | node -v | Confirmar versão do Node | Mostrou `v22.14.0` | Consulta a versão do programa |
| 1 | npm -v | Confirmar versão do npm | Mostrou `10.9.2` | Consulta a versão do gerenciador de pacotes |
| 1 | git --version | Confirmar versão do Git | Mostrou `git version 2.54.0.windows.1` | Consulta a versão instalada |
| 1 | python --version | Confirmar versão do Python | Mostrou `Python 3.14.7` | Consulta a versão do Python |
| 1 | pip --version | Confirmar versão do pip | Mostrou `pip 26.2.1 from C:\Python314\Lib\site-packages\pip (python 3.14)` | Consulta a versão do pip e onde ele está |
| 1 | Executável completo do Antigravity | Abrir a pasta atual na IDE | Abriu o painel de agentes, não a IDE | O executável existe, mas o comando não está registrado no PATH |
| 2 | git init | Transformar a pasta em repositório Git | Criou o repositório vazio | Cria a pasta oculta `.git` para guardar o histórico |
| 2 | git status | Ver o estado do repositório | Mostrou arquivos não rastreados | Consulta o estado atual sem alterar nada |
| 2 | git add . | Preparar arquivos para o commit | Moveu os arquivos para a área de preparação | Marca arquivos para entrar no próximo commit |
| 2 | git commit -m | Registrar o primeiro commit | Criou o commit `18b89d7` | Salva o histórico com a mensagem informada |
| 2 | git branch -m main | Renomear a branch atual para `main` | A branch atual ficou como `main` | `-m` move/renomeia a branch atual |
| 2 | git remote add origin | Apontar para o repositório remoto | Registrou o remoto `origin` | Liga o repositório local a um endereço remoto |
| 2 | git push -u origin main | Enviar a branch local para o remoto | Criou `origin/main` e definiu o rastreio | Publica o histórico e liga local e remoto |
| 2 | git log --oneline | Ver o histórico resumido | Mostrou o commit mais recente | Lista os commits de forma compacta |
| 3 | mkdir api | Criar a pasta do backend | Criou a pasta `api` | Cria um diretório |
| 3 | npm init -y | Criar o `package.json` do backend | Criou o arquivo sem perguntas | Cria o `package.json` com valores padrão |
| 3 | npm i express | Instalar o Express no backend | Adicionou dependência ao `package.json` | Instala pacote como dependência de execução |
| 3 | npm i -D typescript @types/express @types/node | Instalar TypeScript e os tipos do Node/Express | Adicionou dependências de desenvolvimento | `-D` marca como dependência de desenvolvimento |
| 3 | npx tsc --init | Criar o `tsconfig.json` | Criou o arquivo de configuração do TypeScript | O `tsc` é o compilador do TypeScript |
| 3 | mkdir src | Criar a pasta do código-fonte | Criou a pasta `src` | Cria um diretório |
| 3 | npm i -D tsx | Instalar o `tsx` | Adicionou dependência de desenvolvimento | Permite executar TypeScript diretamente |
| 3 | npm i dotenv | Instalar o `dotenv` | Adicionou dependência ao `package.json` | Carrega variáveis do `.env` |
| 3 | npm run dev | Rodar o backend | Iniciou o servidor na porta 3000 | Executa o script `dev` do `package.json` |
| 5 | npm create vite@latest web -- --template react-ts | Criar o projeto React com Vite | Criou a pasta `web` com estrutura React + TypeScript | O Vite cria o projeto a partir do template indicado |
| 5 | cd web | Entrar na pasta do frontend | Passou a executar comandos dentro de `web` | Muda o diretório atual |
| 5 | npm run dev | Rodar o frontend | Iniciou o servidor de desenvolvimento do Vite | Executa o script `dev` do `package.json` |

## Erros e correções

| Comando ou ação | Erro | Minha interpretação inicial | Causa real | Correção |
|---|---|---|---|---|
| `antigravity .` | Comando não reconhecido | Achei que a IDE não estava instalada | O nome do executável não está no PATH | Abri a pasta pelo botão `Open IDE` do painel do Antigravity |

## Comandos que quero dominar

### Terminal

| Comando | Quando usar | Exemplo meu |
|---|---|---|
| | | |

### Git

| Comando | Quando usar | O que conferir antes |
|---|---|---|
| | | |

### Dependências e execução

| Comando | Em qual pasta executar | O que modifica ou inicia |
|---|---|---|
| | | |

### Python e Machine Learning

| Comando | Em qual ambiente executar | Resultado esperado |
|---|---|---|
| | | |

### Deploy

| Comando ou ação | Serviço afetado | Como verificar |
|---|---|---|
| | | |

## Antes de repetir um comando desconhecido

1. Em qual pasta estou?
2. O comando altera arquivos, instala algo, inicia um processo ou só consulta informação?
3. O que ele pode modificar?
4. Como interrompo ou desfaço, se necessário?
5. Qual resultado mostra que funcionou?
6. A saída contém alguma credencial que não devo registrar?
