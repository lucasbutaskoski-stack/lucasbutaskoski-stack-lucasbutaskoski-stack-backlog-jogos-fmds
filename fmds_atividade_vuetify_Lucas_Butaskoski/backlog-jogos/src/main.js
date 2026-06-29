// src/main.js
// Ponto de entrada. Usamos uma função async para esperar o Firebase
// resolver o estado de autenticação ANTES de montar o app e ativar o router.

import { createApp }  from 'vue'
import { createPinia } from 'pinia'
import App            from './App.vue'
import router         from './router'
import vuetify        from './plugins/vuetify'
import { useAuthStore } from './stores/auth'

async function bootstrap() {
  const app   = createApp(App)
  const pinia = createPinia()

  // Pinia precisa ser registrado ANTES de usar qualquer store
  app.use(pinia)
  app.use(vuetify)

  // Inicializa o store de autenticação e aguarda o Firebase responder
  // (sem esse await, o router redirecionaria antes de saber se o usuário está logado)
  const authStore = useAuthStore()
  await authStore.init()

  // Guarda de navegação global — roda antes de CADA troca de rota
  router.beforeEach((to) => {
    const precisaLogin = to.meta.requerLogin
    const estaLogado   = authStore.isAuthenticated

    // Tenta acessar página protegida sem estar logado → manda pro login
    if (precisaLogin && !estaLogado) {
      return '/login'
    }

    // Já está logado e tenta acessar /login → manda pra Home
    if (to.path === '/login' && estaLogado) {
      return '/'
    }
  })

  app.use(router)
  app.mount('#app')
}

bootstrap()
