<template>
  <v-container class="py-10">

    <!-- Título de boas-vindas -->
    <div class="text-center mb-10">
      <v-icon
        icon="mdi-controller-classic"
        size="88"
        color="primary"
        class="mb-4"
      ></v-icon>

      <h1 class="text-h3 font-weight-bold mb-3">
        Meu Backlog de Jogos 🎮
      </h1>

      <p class="text-subtitle-1 text-medium-emphasis mx-auto" style="max-width: 480px;">
        Organize e acompanhe todos os jogos que você quer jogar ou já jogou.
        Sem mais esquecer aquele jogo que ficou pela metade!
      </p>
    </div>

    <!-- Estatísticas — usa o componente EstatisticasBox -->
    <v-row justify="center" class="mb-10">
      <v-col cols="12" md="9">
        <EstatisticasBox :total="itens.length" :zerados="totalZerados" />
      </v-col>
    </v-row>

    <!-- Botões principais -->
    <v-row justify="center">
      <v-col cols="auto">
        <v-btn
          color="primary"
          size="large"
          prepend-icon="mdi-gamepad-variant"
          :to="'/lista'"
          class="me-3"
        >
          Ver Backlog
        </v-btn>

        <v-btn
          color="secondary"
          size="large"
          prepend-icon="mdi-plus"
          :to="'/cadastro'"
        >
          Novo Jogo
        </v-btn>
      </v-col>
    </v-row>

  </v-container>
</template>

<script setup>
import { computed } from 'vue'
import { itens } from '@/store/itens'
import EstatisticasBox from '@/components/EstatisticasBox.vue'

// Conta quantos jogos foram zerados
const totalZerados = computed(() => {
  return itens.value.filter(jogo => jogo.zerado).length
})
</script>
