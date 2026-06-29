// src/server.js
// Servidor Express simples com duas rotas:
//  - POST /api/auth/verify  -> valida o token e retorna os dados do usuário
//  - GET  /api/perfil       -> rota protegida de exemplo (só acessa com token válido)

import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { verificarToken } from './authMiddleware.js'

const app = express()
app.use(cors())
app.use(express.json())

// Rota de checagem simples, útil pra testar se o servidor está de pé
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Rota que o frontend chama logo depois do login com Google.
// Recebe o idToken no header Authorization e devolve os dados validados.
app.post('/api/auth/verify', verificarToken, (req, res) => {
  res.json({
    mensagem: 'Token validado com sucesso no backend.',
    usuario: req.usuario,
  })
})

// Exemplo de rota protegida: qualquer rota que precise garantir
// que o usuário está autenticado usa o middleware verificarToken.
app.get('/api/perfil', verificarToken, (req, res) => {
  res.json({ usuario: req.usuario })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Backend rodando em http://localhost:${PORT}`)
})
