<template>
  <v-app>

    <!-- Drawer e AppBar só aparecem quando o usuário está logado -->
    <template v-if="authStore.isAuthenticated">

      <!-- Menu lateral -->
      <v-navigation-drawer v-model="drawer" temporary>
        <v-list-item
          prepend-icon="mdi-controller-classic"
          title="Backlog de Jogos"
          subtitle="Sua lista gamer"
          nav
          class="py-4"
        ></v-list-item>

        <v-divider></v-divider>

        <v-list density="compact" nav class="mt-2">
          <v-list-item
            v-for="item in menuItems"
            :key="item.titulo"
            :prepend-icon="item.icone"
            :title="item.titulo"
            :to="item.rota"
            color="primary"
            rounded="lg"
            class="mb-1"
          ></v-list-item>
        </v-list>
      </v-navigation-drawer>

      <!-- Barra superior -->
      <v-app-bar color="primary" elevation="4">
        <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>

        <v-app-bar-title>
          <span class="d-flex align-center ga-2">
            <v-icon icon="mdi-controller-classic"></v-icon>
            Backlog de Jogos
          </span>
        </v-app-bar-title>

        <v-spacer></v-spacer>

        <!-- Menu do usuário logado (foto + nome + logout) -->
        <v-menu v-model="menuUsuario" :close-on-content-click="false" location="bottom end">
          <template #activator="{ props }">
            <!-- Avatar clicável que abre o menu -->
            <v-btn icon v-bind="props" class="me-2">
              <v-avatar size="34">
                <v-img
                  v-if="authStore.userPhoto"
                  :src="authStore.userPhoto"
                  :alt="authStore.userName"
                ></v-img>
                <v-icon v-else icon="mdi-account-circle" size="34"></v-icon>
              </v-avatar>
            </v-btn>
          </template>

          <!-- Card com info do usuário e botão de sair -->
          <v-card min-width="240" rounded="lg">
            <v-card-item>
              <template #prepend>
                <v-avatar size="40">
                  <v-img
                    v-if="authStore.userPhoto"
                    :src="authStore.userPhoto"
                    :alt="authStore.userName"
                  ></v-img>
                  <v-icon v-else icon="mdi-account-circle" size="40"></v-icon>
                </v-avatar>
              </template>
              <v-card-title class="text-body-1">{{ authStore.userName }}</v-card-title>
              <v-card-subtitle class="text-caption">{{ authStore.userEmail }}</v-card-subtitle>
            </v-card-item>

            <v-divider></v-divider>

            <v-card-actions>
              <v-btn
                block
                color="error"
                variant="text"
                prepend-icon="mdi-logout"
                :loading="saindo"
                @click="sair"
              >
                Sair
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-menu>

      </v-app-bar>
    </template>

    <!-- Conteúdo principal — as páginas renderizam aqui -->
    <v-main>
      <router-view />
    </v-main>

  </v-app>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const route     = useRoute()
const router    = useRouter()
const authStore = useAuthStore()

const drawer      = ref(false)
const menuUsuario = ref(false)
const saindo      = ref(false)

// Fecha o drawer quando a rota muda
watch(() => route.path, () => {
  drawer.value = false
})

// Faz logout e redireciona para o login
async function sair() {
  saindo.value = true
  try {
    await authStore.logout()
    menuUsuario.value = false
    router.push('/login')
  } finally {
    saindo.value = false
  }
}

const menuItems = [
  { titulo: 'Início',       icone: 'mdi-home',            rota: '/'         },
  { titulo: 'Meu Backlog',  icone: 'mdi-gamepad-variant',  rota: '/lista'    },
  { titulo: 'Novo Jogo',    icone: 'mdi-plus-circle',      rota: '/cadastro' },
  { titulo: 'Sobre',        icone: 'mdi-information',      rota: '/sobre'    },
]
</script>
