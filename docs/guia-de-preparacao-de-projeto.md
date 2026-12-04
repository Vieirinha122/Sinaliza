# Guia de preparação de projeto

> Criado a partir do Sinaliza para reaproveitar o mesmo setup em outros projetos. É um roteiro vivo: atualizar conforme novas etapas forem sendo validadas.

## 1. Antes de qualquer comando

Sempre conferir primeiro:

- Em qual pasta estou?
- O comando altera arquivos, instala algo ou só consulta informação?
- O que ele pode modificar?

Útil em qualquer projeto:

```powershell
pwd
ls
```

## 2. Preparar ambiente

Verificar se as ferramentas estão instaladas e visíveis:

```powershell
node -v
npm -v
git --version
python --version
pip --version
```

Se algum comando não for reconhecido, significa que:

- a ferramenta não está instalada, ou
- ela está instalada, mas não está registrada no `PATH`.

## 3. Criar pasta e iniciar Git

Criar a pasta do projeto e entrar nela:

```powershell
mkdir <nome-do-projeto>
cd <nome-do-projeto>
```

Iniciar o repositório:

```powershell
git init
```

Renomear a branch padrão para `main`:

```powershell
git branch -m main
```

Criar um `.gitignore` simples:

```text
node_modules/
.env
.env.*
.venv/
__pycache__/
dist/
build/
coverage/
```

Depois de criar o README e a documentação inicial:

```powershell
git add .
git commit -m "init: adiciona README e documentação inicial"
```

Conectar ao repositório remoto:

```powershell
git remote add origin <url-do-repositorio>
git push -u origin main
```

Verificar se o vínculo ficou correto:

```powershell
git remote -v
git branch -vv
git status
```

## 4. Iniciar backend com Node e TypeScript

Criar a pasta do backend e entrar nela:

```powershell
mkdir api
cd api
```

Criar o `package.json` sem perguntas interativas:

```powershell
npm init -y
```

Instalar o Express:

```powershell
npm i express
```

Instalar TypeScript e os tipos necessários:

```powershell
npm i -D typescript @types/express @types/node
```

Criar o `tsconfig.json`:

```powershell
npx tsc --init
```

Configuração enxuta usada no Sinaliza:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "CommonJS",
    "moduleResolution": "node",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "types": ["node"]
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

## 5. Criar servidor básico com Express

Criar a pasta do código-fonte e o arquivo do servidor:

```powershell
mkdir src
New-Item -ItemType File src\server.ts
```

Um servidor mínimo pode ficar assim:

```ts
import express from "express";

const app = express();

app.get("/health", (req, res) => res.send("API RODANDO"));

app.listen(3000, () => console.log("API rodando"));
```

Isso já é suficiente para testar o servidor. Depois a gente pode refinar com variáveis de ambiente, validação e middlewares.

Para rodar o servidor diretamente em TypeScript, instalar o `tsx`:

```powershell
npm i -D tsx
```

E adicionar um script no `package.json`, por exemplo:

```json
{
  "scripts": {
    "dev": "tsx watch src/server.ts"
  }
}
```

Rodar:

```powershell
npm run dev
```

## 6. Usar variáveis de ambiente

Criar um `.env` dentro da pasta do backend, por exemplo:

```text
PORT=3000
```

No servidor, ler a variável e aplicar um valor padrão quando ela não existir:

```ts
const PORT = Number(process.env.PORT ?? 3000);
```

E usar essa variável no `app.listen`:

```ts
app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));
```

O `.env` deve estar no `.gitignore` para não ser versionado.

## 7. Verificar o endpoint de saúde

Com o servidor rodando, abrir no navegador:

```text
http://localhost:3000/health
```

Se aparecer a resposta esperada, o backend básico está funcionando.

## 8. O que ainda falta documentar nesta trilha

- Estrutura do backend Express.
- Configuração de ambiente.
- Endpoint de saúde.
- Inicialização do frontend React.
- Configuração do banco com Prisma.
- Autenticação e autorização.
- Dataset e treinamento do modelo.
- Serviço de inferência.
- Deploy.

> [!important] Regra prática
> Sempre rodar comandos de dependência **dentro da pasta do serviço correspondente**. Instalar na raiz quando o projeto tem múltiplos serviços costuma gerar confusão de `package.json` e `node_modules`.