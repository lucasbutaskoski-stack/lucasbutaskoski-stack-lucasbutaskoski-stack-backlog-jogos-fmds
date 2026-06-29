# 🎮 Backlog de Jogos

Atividade Prática — Mini-App com Vuetify, Vue Router e CRUD  
Disciplina: Frameworks Modernos para Desenvolvimento de Sistemas (FACET-SNP-310)  
Professor: Ivan Luiz Pedroso Pires  
UNEMAT — Sistemas de Informação — 2026/1

---

## Tema: Backlog de Jogos

Campos: `id`, `título`, `plataforma`, `gênero`, `horas jogadas`, `zerado`

## Integrantes

| Nome             |  Matrícula |
|------------------|------------|
| Lucas Butaskoski | 20230046410|

---

## Como configurar o Firebase (obrigatório antes de rodar)

### 1. Criar projeto no Firebase

1. Acesse [https://console.firebase.google.com](https://console.firebase.google.com)
2. Clique em **"Adicionar projeto"** e siga os passos
3. No painel do projeto, clique em **"Adicionar app"** > ícone `</>`  (Web)
4. Copie o objeto `firebaseConfig` que aparece

### 2. Ativar autenticação com Google

1. No menu lateral, clique em **"Build" > "Authentication"**
2. Clique em **"Primeiros passos"**
3. Na aba **"Sign-in method"**, clique em **"Google"**
4. Ative o toggle e salve

### 3. Configurar o .env

```sh
# Na pasta do projeto, copie o arquivo de exemplo:
cp .env.example .env

# Abra o .env e preencha com os dados do firebaseConfig
```

O arquivo `.env` deve ficar assim (com seus valores reais):
```
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=meu-projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=meu-projeto
VITE_FIREBASE_STORAGE_BUCKET=meu-projeto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

---

## Como rodar

```sh
npm install
npm run dev
```

Acesse em: http://localhost:5173

---

## Estrutura de pastas

```
backlog-jogos/
├── .env.example          ← modelo para criar o .env
├── .gitignore            ← protege o .env
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.js           ← inicializa Pinia + auth antes de montar
    ├── firebase.js       ← conexão com Firebase
    ├── App.vue           ← layout + menu usuário
    ├── plugins/
    │   └── vuetify.js
    ├── router/
    │   └── index.js      ← rotas com meta: { requerLogin }
    ├── stores/
    │   └── auth.js       ← Pinia store de autenticação
    ├── store/
    │   └── itens.js      ← lista de jogos compartilhada
    ├── pages/
    │   ├── Login.vue     ← tela de login com Google
    │   ├── Home.vue
    │   ├── Lista.vue
    │   ├── Cadastro.vue
    │   └── Sobre.vue
    └── components/
        ├── JogoCard.vue
        └── EstatisticasBox.vue
```
