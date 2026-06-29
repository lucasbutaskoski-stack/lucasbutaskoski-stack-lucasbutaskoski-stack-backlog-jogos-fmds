// src/firebaseAdmin.js
// Inicializa o Firebase Admin SDK no backend.
// O Admin SDK é o que permite VALIDAR tokens do Google no servidor
// (diferente do SDK do frontend, que só consegue logar o usuário).

import admin from 'firebase-admin'
import 'dotenv/config'

const projectId = process.env.FIREBASE_PROJECT_ID
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL
// A chave privada vem com "\n" escapado no .env, precisamos converter
// de volta para quebras de linha reais.
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n')

if (!projectId || !clientEmail || !privateKey) {
  console.warn(
    '[firebaseAdmin] Variáveis de ambiente da Service Account não encontradas.\n' +
    'Verifique se o arquivo .env existe e está preenchido (veja .env.example).'
  )
}

if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    })
  } catch (error) {
    console.error(
      '[firebaseAdmin] Não foi possível inicializar o Firebase Admin SDK.\n' +
      'Confira se FIREBASE_PRIVATE_KEY no .env está exatamente como veio no JSON da Service Account (com as aspas e os \\n).\n' +
      'Detalhe do erro:', error.message
    )
    process.exit(1)
  }
}

export default admin
