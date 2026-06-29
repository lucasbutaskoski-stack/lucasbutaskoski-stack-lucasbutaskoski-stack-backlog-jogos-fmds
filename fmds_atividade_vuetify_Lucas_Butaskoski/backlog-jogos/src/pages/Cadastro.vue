<template>
  <v-container class="py-6">

    <!-- Título muda dependendo se está criando ou editando -->
    <h2 class="text-h5 font-weight-bold mb-6">
      <v-icon
        :icon="modoEdicao ? 'mdi-pencil' : 'mdi-plus-circle'"
        color="primary"
        class="me-2"
      ></v-icon>
      {{ modoEdicao ? `Editando: ${form.titulo || '...'}` : 'Novo Jogo' }}
    </h2>

    <v-card max-width="600" rounded="lg">
      <v-card-text class="pa-6">

        <!-- v-form — o ref serve para chamar a validação no submit -->
        <v-form ref="formRef">

          <!-- Título do jogo -->
          <v-text-field
            v-model="form.titulo"
            label="Título do jogo"
            prepend-inner-icon="mdi-gamepad-variant"
            variant="outlined"
            :rules="[v => !!v || 'O título é obrigatório']"
            class="mb-4"
          ></v-text-field>

          <!-- Plataforma (select com opções fixas) -->
          <v-select
            v-model="form.plataforma"
            label="Plataforma"
            :items="plataformas"
            prepend-inner-icon="mdi-monitor"
            variant="outlined"
            :rules="[v => !!v || 'Selecione uma plataforma']"
            class="mb-4"
          ></v-select>

          <!-- Gênero e Horas jogadas lado a lado -->
          <v-row>
            <v-col cols="12" sm="6">
              <v-select
                v-model="form.genero"
                label="Gênero"
                :items="generos"
                prepend-inner-icon="mdi-tag"
                variant="outlined"
                :rules="[v => !!v || 'Selecione um gênero']"
              ></v-select>
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                v-model.number="form.horasJogadas"
                label="Horas jogadas"
                prepend-inner-icon="mdi-clock-outline"
                type="number"
                min="0"
                variant="outlined"
                :rules="[
                  v => v !== '' || 'Informe as horas',
                  v => v >= 0 || 'Não pode ser negativo'
                ]"
              ></v-text-field>
            </v-col>
          </v-row>

          <!-- Switch para marcar se o jogo foi zerado -->
          <v-switch
            v-model="form.zerado"
            label="Jogo zerado?"
            color="success"
            inset
            class="mt-2"
          ></v-switch>

        </v-form>
      </v-card-text>

      <!-- Botões Salvar e Cancelar -->
      <v-card-actions class="px-6 pb-6">
        <v-btn
          color="primary"
          variant="flat"
          prepend-icon="mdi-content-save"
          @click="salvarJogo"
        >
          Salvar
        </v-btn>

        <v-btn
          variant="outlined"
          prepend-icon="mdi-cancel"
          :to="'/lista'"
        >
          Cancelar
        </v-btn>
      </v-card-actions>
    </v-card>

  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { itens, salvar } from '@/store/itens'

const router = useRouter()
const route = useRoute()

// Referência para o v-form (usada para validar)
const formRef = ref(null)

// Se a rota tiver um :id, estamos em modo de edição
const modoEdicao = computed(() => !!route.params.id)

// Estado do formulário (valores padrão para novo jogo)
const form = ref({
  titulo: '',
  plataforma: '',
  genero: '',
  horasJogadas: 0,
  zerado: false,
})

const plataformas = ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile']
const generos = ['RPG', 'Ação', 'Aventura', 'Estratégia', 'Esporte', 'Puzzle', 'Terror', 'Simulação']

// Ao montar a página: se vier com id na rota, carrega os dados do jogo
onMounted(() => {
  if (modoEdicao.value) {
    const id = Number(route.params.id)
    const jogoEncontrado = itens.value.find(j => j.id === id)

    if (jogoEncontrado) {
      // Copia os dados do jogo para o formulário
      form.value = { ...jogoEncontrado }
    } else {
      // Se não encontrou o jogo, volta para lista
      router.push('/lista')
    }
  }
})

// Valida e salva o jogo
async function salvarJogo() {
  // Chama a validação do v-form — retorna um objeto com { valid: true/false }
  const { valid } = await formRef.value.validate()

  if (!valid) {
    // Tem campo inválido, não salva
    return
  }

  // Salva no store (cria ou atualiza dependendo se tem id)
  salvar(form.value)

  // Volta para a lista após salvar
  router.push('/lista')
}
</script>
