// src/plugins/vuetify.js
// Aqui configuramos o Vuetify com um tema personalizado para o projeto

import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'

export default createVuetify({
  theme: {
    // Tema escuro combina mais com o estilo gamer
    defaultTheme: 'gamer',
    themes: {
      gamer: {
        dark: true,
        colors: {
          // Roxo intenso como cor principal — clássico dos jogos
          primary: '#7C4DFF',
          // Laranja como cor secundária — contrasta bem com o roxo
          secondary: '#FF6D00',
          background: '#0F0F1A',
          surface: '#1A1A2E',
          error: '#CF6679',
          info: '#29B6F6',
          success: '#66BB6A',
          warning: '#FFA726',
        },
      },
    },
  },
})
