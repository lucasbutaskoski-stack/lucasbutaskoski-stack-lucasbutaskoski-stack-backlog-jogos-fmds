<template>
  <!-- Card de um jogo individual — recebe o jogo via prop -->
  <v-card class="mb-3" elevation="2" rounded="lg">
    <v-card-item>
      <!-- Ícone do gênero no lado esquerdo -->
      <template #prepend>
        <v-avatar color="primary" variant="tonal" size="48">
          <v-icon :icon="iconeDoGenero(jogo.genero)" size="26"></v-icon>
        </v-avatar>
      </template>

      <!-- Nome e detalhes -->
      <v-card-title class="font-weight-bold">{{ jogo.titulo }}</v-card-title>
      <v-card-subtitle>
        {{ jogo.plataforma }} &bull; {{ jogo.genero }} &bull; {{ jogo.horasJogadas }}h jogadas
      </v-card-subtitle>

      <!-- Chip de status no lado direito -->
      <template #append>
        <v-chip
          :color="jogo.zerado ? 'success' : 'warning'"
          :prepend-icon="jogo.zerado ? 'mdi-flag-checkered' : 'mdi-clock-outline'"
          size="small"
          label
        >
          {{ jogo.zerado ? 'Zerado' : 'Pendente' }}
        </v-chip>
      </template>
    </v-card-item>

    <v-card-actions>
      <v-spacer></v-spacer>

      <!-- Emite evento de editar com o id do jogo -->
      <v-btn
        color="primary"
        variant="outlined"
        prepend-icon="mdi-pencil"
        size="small"
        @click="$emit('editar', jogo.id)"
      >
        Editar
      </v-btn>

      <!-- Emite evento de excluir com o id do jogo -->
      <v-btn
        color="error"
        variant="outlined"
        prepend-icon="mdi-delete"
        size="small"
        @click="$emit('excluir', jogo.id)"
      >
        Excluir
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
// Prop: o objeto jogo completo
defineProps({
  jogo: {
    type: Object,
    required: true,
  },
})

// Eventos que esse componente pode emitir para o pai
defineEmits(['editar', 'excluir'])

// Retorna um ícone MDI de acordo com o gênero do jogo
function iconeDoGenero(genero) {
  const icones = {
    'RPG':       'mdi-sword',
    'Ação':      'mdi-lightning-bolt',
    'Aventura':  'mdi-map-legend',
    'Estratégia':'mdi-chess-rook',
    'Esporte':   'mdi-soccer',
    'Puzzle':    'mdi-puzzle',
    'Terror':    'mdi-ghost',
    'Simulação': 'mdi-steering',
  }
  return icones[genero] || 'mdi-gamepad'
}
</script>
