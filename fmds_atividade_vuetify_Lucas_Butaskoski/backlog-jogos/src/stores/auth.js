// src/stores/auth.js
// Store Pinia responsável por toda a autenticação da aplicação.
// Guarda os dados do usuário logado e expõe funções de login/logout.

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { auth, googleProvider } from '@/firebase'
import {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth'

// URL do backend que valida o token (Firebase Admin SDK)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export const useAuthStore = defineStore('auth', () => {

  // --- Estado ---

  // O usuário atual (null = não logado)
  const user = ref(null)

  // Enquanto o Firebase verifica se o usuário já estava logado, loading = true
  // Isso evita que o router redirecione antes de saber o estado real
  const loading = ref(true)

  // true quando o backend confirmou que o token é válido
  const validadoNoBackend = ref(false)


  // --- Getters (computed) ---

  // Retorna true se tiver usuário logado
  const isAuthenticated = computed(() => user.value !== null)

  // Atalhos para os dados do usuário
  const userName  = computed(() => user.value?.displayName ?? 'Usuário')
  const userEmail = computed(() => user.value?.email ?? '')
  const userPhoto = computed(() => user.value?.photoURL ?? '')


  // --- Actions ---

  // Abre o popup do Google e faz login
  async function loginWithGoogle() {
    try {
      const resultado = await signInWithPopup(auth, googleProvider)
      user.value = resultado.user

      // Depois que o Firebase loga o usuário no FRONTEND, pegamos o idToken
      // dele e mandamos pro BACKEND validar de verdade (Firebase Admin SDK).
      // Isso garante que o backend só confia em requisições com um token
      // que ele mesmo verificou — e não só no que o cliente "diz" que é.
      await validarTokenNoBackend()
    } catch (error) {
      console.error('Erro no login com Google:', error)
      throw error // repassa o erro para a página de login tratar
    }
  }

  // Pega o idToken atual do usuário logado no Firebase e envia
  // para o backend validar. Útil para chamar antes de qualquer
  // requisição a uma rota protegida da API.
  async function validarTokenNoBackend() {
    if (!auth.currentUser) {
      validadoNoBackend.value = false
      return null
    }

    try {
      const idToken = await auth.currentUser.getIdToken()

      const resposta = await fetch(`${API_URL}/api/auth/verify`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      })

      if (!resposta.ok) {
        throw new Error('Backend rejeitou o token')
      }

      const dados = await resposta.json()
      validadoNoBackend.value = true
      return dados
    } catch (error) {
      console.error('Erro ao validar token no backend:', error)
      validadoNoBackend.value = false
      throw error
    }
  }

  // Desloga o usuário
  async function logout() {
    try {
      await signOut(auth)
      user.value = null
    } catch (error) {
      console.error('Erro ao sair:', error)
      throw error
    }
  }

  // Fica "escutando" o Firebase: quando o usuário já estava logado (sessão salva),
  // o Firebase notifica automaticamente e atualiza o store.
  // Chamado UMA vez no main.js antes de montar o app.
  function init() {
    return new Promise((resolve) => {
      onAuthStateChanged(auth, (firebaseUser) => {
        user.value = firebaseUser  // null se não logado, objeto se logado
        loading.value = false
        resolve()                  // avisa que o estado já foi resolvido
      })
    })
  }

  return {
    // estado
    user,
    loading,
    validadoNoBackend,
    // getters
    isAuthenticated,
    userName,
    userEmail,
    userPhoto,
    // actions
    loginWithGoogle,
    logout,
    init,
    validarTokenNoBackend,
  }
})
