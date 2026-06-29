<template>
  <v-container class="py-6">

    <!-- Cabeçalho da página -->
    <div class="d-flex align-center justify-space-between mb-6">
      <h2 class="text-h5 font-weight-bold">
        <v-icon icon="mdi-gamepad-variant" color="primary" class="me-2"></v-icon>
        Meu Backlog
      </h2>

      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        :to="'/cadastro'"
      >
        Novo Jogo
      </v-btn>
    </div>

    <!-- Mensagem de lista vazia -->
    <div v-if="itens.length === 0" class="text-center py-14">
      <v-icon icon="mdi-gamepad-off" size="88" color="grey-darken-1" class="mb-5"></v-icon>

      <h3 class="text-h6 text-medium-emphasis mb-2">
        Nenhum jogo no backlog ainda!
      </h3>
      <p class="text-body-2 text-medium-emphasis mb-6">
        Que tal adicionar o primeiro?
      </p>

      <v-btn color="primary" prepend-icon="mdi-plus" :to="'/cadastro'">
        Adicionar primeiro jogo
      </v-btn>
    </div>

    <!-- Lista de jogos usando o componente JogoCard -->
    <div v-else>
      <JogoCard
        v-for="jogo in itens"
        :key="jogo.id"
        :jogo="jogo"
        @editar="irParaEdicao"
        @excluir="abrirConfirmacao"
      />
    </div>

    <!-- Dialog de confirmação antes de excluir -->
    <v-dialog v-model="dialogAberto" max-width="420">
      <v-card rounded="lg">
        <v-card-title class="text-h6 pa-5">
          <v-icon icon="mdi-alert-circle" color="error" class="me-2"></v-icon>
          Excluir jogo?
        </v-card-title>

        <v-card-text class="px-5 pb-4">
          Tem certeza que deseja excluir
          <strong>{{ jogoSelecionado?.titulo }}</strong>?
          <br />
          <span class="text-medium-emphasis text-body-2">
            Essa ação não pode ser desfeita.
          </span>
        </v-card-text>

        <v-card-actions class="pa-4">
          <v-spacer></v-spacer>
          <v-btn variant="text" @click="dialogAberto = false">
            Cancelar
          </v-btn>
          <v-btn color="error" variant="flat" @click="deletarJogo">
            Sim, excluir
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { itens, excluir } from '@/store/itens'
import JogoCard from '@/components/JogoCard.vue'

const router = useRouter()

// Controla se o dialog de confirmação está aberto
const dialogAberto = ref(false)
// Guarda o jogo que o usuário quer excluir
const jogoSelecionado = ref(null)

// Navega para a tela de edição passando o id do jogo
function irParaEdicao(id) {
  router.push(`/cadastro/${id}`)
}

// Abre o dialog de confirmação com os dados do jogo escolhido
function abrirConfirmacao(id) {
  jogoSelecionado.value = itens.value.find(j => j.id === id)
  dialogAberto.value = true
}

// Confirma e executa a exclusão
function deletarJogo() {
  if (jogoSelecionado.value) {
    excluir(jogoSelecionado.value.id)
  }
  dialogAberto.value = false
  jogoSelecionado.value = null
}
</script>
