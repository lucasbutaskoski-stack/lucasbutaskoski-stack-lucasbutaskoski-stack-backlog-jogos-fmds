// src/firebase.js
// Aqui inicializamos a conexão com o Firebase.
// As credenciais ficam no arquivo .env (nunca commite esse arquivo no git!)

import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'

// Lê as variáveis do arquivo .env (começam com VITE_ para o Vite expor ao frontend)
const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
}

// Inicializa o app do Firebase
const app = initializeApp(firebaseConfig)

// Exporta o serviço de autenticação e o provedor do Google
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
