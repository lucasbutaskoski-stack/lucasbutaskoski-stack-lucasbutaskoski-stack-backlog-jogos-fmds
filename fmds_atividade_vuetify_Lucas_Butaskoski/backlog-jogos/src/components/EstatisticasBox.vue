<template>
  <!-- Componente reutilizável que mostra 3 estatísticas em cards -->
  <v-row>
    <!-- Total de jogos -->
    <v-col cols="12" sm="4">
      <v-card color="primary" variant="tonal" class="text-center pa-5" rounded="lg">
        <v-icon icon="mdi-gamepad-variant" size="42" class="mb-2"></v-icon>
        <div class="text-h4 font-weight-bold">{{ total }}</div>
        <div class="text-body-2 text-medium-emphasis">Total de Jogos</div>
      </v-card>
    </v-col>

    <!-- Jogos zerados -->
    <v-col cols="12" sm="4">
      <v-card color="success" variant="tonal" class="text-center pa-5" rounded="lg">
        <v-icon icon="mdi-flag-checkered" size="42" class="mb-2"></v-icon>
        <div class="text-h4 font-weight-bold">{{ zerados }}</div>
        <div class="text-body-2 text-medium-emphasis">Zerados</div>
      </v-card>
    </v-col>

    <!-- Jogos pendentes (ainda não zerados) -->
    <v-col cols="12" sm="4">
      <v-card color="warning" variant="tonal" class="text-center pa-5" rounded="lg">
        <v-icon icon="mdi-clock-outline" size="42" class="mb-2"></v-icon>
        <div class="text-h4 font-weight-bold">{{ total - zerados }}</div>
        <div class="text-body-2 text-medium-emphasis">Pendentes</div>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
// Recebe total de jogos e quantos foram zerados via props
defineProps({
  total: {
    type: Number,
    required: true,
  },
  zerados: {
    type: Number,
    required: true,
  },
})
</script>
