// src/router/index.js
// Rotas da aplicação + guarda de navegação que protege as páginas

import { createRouter, createWebHistory } from 'vue-router'
import Home      from '@/pages/Home.vue'
import Lista     from '@/pages/Lista.vue'
import Cadastro  from '@/pages/Cadastro.vue'
import Sobre     from '@/pages/Sobre.vue'
import Login     from '@/pages/Login.vue'

const routes = [
  // Rota pública — qualquer um pode acessar
  {
    path: '/login',
    component: Login,
    meta: { publica: true },
  },

  // Rotas protegidas — só quem está logado pode acessar
  { path: '/',             component: Home,     meta: { requerLogin: true } },
  { path: '/lista',        component: Lista,    meta: { requerLogin: true } },
  { path: '/cadastro',     component: Cadastro, meta: { requerLogin: true } },
  { path: '/cadastro/:id', component: Cadastro, meta: { requerLogin: true } },
  { path: '/sobre',        component: Sobre,    meta: { requerLogin: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Nota: o beforeEach (guarda de navegação) é registrado no main.js,
// depois que o Pinia e o store de auth já foram inicializados.

export default router
