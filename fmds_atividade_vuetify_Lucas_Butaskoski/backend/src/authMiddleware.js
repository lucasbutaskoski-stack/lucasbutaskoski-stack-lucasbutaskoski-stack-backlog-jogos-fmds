// src/authMiddleware.js
// Middleware do Express que valida o ID Token do Firebase enviado
// pelo frontend no header Authorization: Bearer <token>.
//
// Se o token for válido, o backend confia que o usuário é quem ele diz ser
// e libera o acesso à rota. Se for inválido/expirado, bloqueia com 401.

import admin from './firebaseAdmin.js'

export async function verificarToken(req, res, next) {
  const authHeader = req.headers.authorization || ''
  const [tipo, token] = authHeader.split(' ')

  if (tipo !== 'Bearer' || !token) {
    return res.status(401).json({
      erro: 'Token não enviado. Envie no header: Authorization: Bearer <idToken>',
    })
  }

  try {
    // verifyIdToken faz a validação criptográfica do token diretamente
    // com os servidores do Google/Firebase. Se alguém adulterar o token
    // ou ele já tiver expirado, isso lança um erro.
    const decoded = await admin.auth().verifyIdToken(token)

    // Anexa os dados do usuário (já validados) na requisição,
    // para as próximas rotas poderem usar.
    req.usuario = {
      uid: decoded.uid,
      nome: decoded.name,
      email: decoded.email,
      foto: decoded.picture,
    }

    next()
  } catch (error) {
    console.error('Falha ao validar token:', error.message)
    return res.status(401).json({ erro: 'Token inválido ou expirado.' })
  }
}
