# Backend - Validação do Token Google (Firebase Admin SDK)

Este backend recebe o `idToken` gerado pelo Firebase no frontend (depois do
login com Google) e **valida esse token no servidor**, usando o
Firebase Admin SDK. É essa validação no servidor que garante que o token
não foi forjado nem está expirado — o frontend, por si só, não pode provar
isso para o backend.

## Como funciona o fluxo completo

1. Usuário clica em "Entrar com Google" no frontend (Vue).
2. O Firebase Auth (SDK do cliente) abre o popup, faz o login e devolve um
   `idToken` (um JWT assinado pelo Google/Firebase).
3. O frontend manda esse `idToken` para o backend, no header:
   `Authorization: Bearer <idToken>`
4. O backend usa o **Firebase Admin SDK** (`verifyIdToken`) para validar
   a assinatura do token diretamente com os servidores do Google.
5. Se válido, o backend responde com os dados do usuário (uid, nome, email).
   Se inválido/expirado, responde `401`.

## Passo a passo para configurar

### 1. Gerar a chave da Service Account no Firebase

1. Acesse o [Firebase Console](https://console.firebase.google.com/)
2. Selecione o projeto `autenticacao-vuejs-7963b` (mesmo do frontend)
3. Vá em **Configurações do projeto** (ícone de engrenagem) → **Contas de serviço**
4. Clique em **Gerar nova chave privada** → confirma o download de um arquivo `.json`

Esse JSON tem este formato (resumido):

```json
{
  "project_id": "autenticacao-vuejs-7963b",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@autenticacao-vuejs-7963b.iam.gserviceaccount.com"
}
```

### 2. Preencher o `.env` do backend

Copie `.env.example` para `.env`:

```bash
cd backend
cp .env.example .env
```

Edite o `.env` e cole os 3 valores do JSON baixado:

```
FIREBASE_PROJECT_ID=autenticacao-vuejs-7963b
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@autenticacao-vuejs-7963b.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

⚠️ **Importante:** a `private_key` precisa ficar entre aspas e com os `\n`
literais (exatamente como vem no JSON). Não quebre ela em várias linhas no `.env`.

### 3. Instalar dependências e rodar

```bash
cd backend
npm install
npm run dev
```

Você verá: `Backend rodando em http://localhost:3001`

Teste rápido:

```bash
curl http://localhost:3001/api/health
# {"status":"ok"}
```

### 4. Rodar o frontend apontando para o backend

O frontend já está configurado (variável `VITE_API_URL` no `.env`) para
chamar `http://localhost:3001`. Basta rodar o frontend normalmente:

```bash
cd backlog-jogos
npm install
npm run dev
```

Ao clicar em "Entrar com Google", o `authStore` agora:
1. Faz o login no Firebase (como já fazia antes)
2. Envia o `idToken` para `POST /api/auth/verify`
3. Marca `validadoNoBackend = true` se o backend confirmar o token

## Rotas disponíveis

| Método | Rota                | Descrição                                          |
|--------|----------------------|-----------------------------------------------------|
| GET    | `/api/health`        | Checagem simples se o servidor está de pé           |
| POST   | `/api/auth/verify`   | Valida o `idToken` enviado no header Authorization  |
| GET    | `/api/perfil`        | Rota protegida de exemplo (exige token válido)      |

## Estrutura de arquivos

```
backend/
├── .env.example          # modelo das variáveis de ambiente
├── package.json
└── src/
    ├── server.js          # servidor Express + rotas
    ├── firebaseAdmin.js   # inicializa o Firebase Admin SDK
    └── authMiddleware.js  # middleware que valida o token em qualquer rota
```

## Por que isso é necessário?

O SDK do Firebase no **frontend** só prova a identidade do usuário *para o
próprio Firebase*. Se você quiser que o **seu backend** confie nesse usuário
(por exemplo, para salvar dados associados a ele, ou proteger uma API
própria), o backend precisa validar o token de forma independente — é
exatamente isso que o `firebase-admin` + `verifyIdToken()` fazem aqui.
