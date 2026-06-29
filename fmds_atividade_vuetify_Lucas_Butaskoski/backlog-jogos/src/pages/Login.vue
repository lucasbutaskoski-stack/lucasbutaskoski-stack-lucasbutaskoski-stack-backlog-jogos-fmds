<template>
  <!-- Tela de login — centralizada na tela inteira -->
  <v-container
    class="d-flex align-center justify-center"
    style="min-height: 100vh"
  >
    <v-card max-width="400" width="100%" rounded="lg" elevation="4">
      <v-card-text class="pa-8 text-center">

        <!-- Ícone e título -->
        <v-icon
          icon="mdi-controller-classic"
          size="72"
          color="primary"
          class="mb-4"
        ></v-icon>

        <h1 class="text-h5 font-weight-bold mb-2">Backlog de Jogos</h1>
        <p class="text-body-2 text-medium-emphasis mb-6">
          Entre com sua conta Google para acessar sua lista
        </p>

        <!-- Alerta de erro (aparece só se tiver erro) -->
        <v-alert
          v-if="mensagemErro"
          type="error"
          variant="tonal"
          class="mb-5 text-left"
          closable
          @click:close="mensagemErro = ''"
        >
          {{ mensagemErro }}
        </v-alert>

        <!-- Botão de login com Google -->
        <v-btn
          block
          size="large"
          color="primary"
          :loading="carregando"
          prepend-icon="mdi-google"
          @click="entrar"
        >
          Entrar com Google
        </v-btn>

      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const carregando = ref(false)
const mensagemErro = ref('')

async function entrar() {
  carregando.value = true
  mensagemErro.value = ''

  try {
    await authStore.loginWithGoogle()
    // Login bem-sucedido: vai para a Home
    router.push('/')
  } catch (error) {
    // Mostra o erro amigável pro usuário
    mensagemErro.value = 'Não foi possível fazer login. Tente novamente.'
  } finally {
    // Seja sucesso ou erro, para o loading
    carregando.value = false
  }
}
</script>
