<template>
  <v-container class="py-8">
    <v-card max-width="620" class="mx-auto" rounded="lg">

      <!-- Cabeçalho do card -->
      <v-card-item>
        <template #prepend>
          <v-avatar color="primary" size="52">
            <v-icon icon="mdi-information" size="28"></v-icon>
          </v-avatar>
        </template>
        <v-card-title class="text-h5">Sobre o Projeto</v-card-title>
        <v-card-subtitle>FMDS — UNEMAT 2026/1</v-card-subtitle>
      </v-card-item>

      <v-divider></v-divider>

      <v-card-text class="pa-6">

        <!-- Tema -->
        <div class="mb-6">
          <p class="text-overline text-primary font-weight-bold mb-1">Tema escolhido</p>
          <p class="text-h6 font-weight-medium mb-3">
            <v-icon icon="mdi-controller-classic" class="me-1" color="primary"></v-icon>
            Backlog de Jogos
          </p>
          <p class="text-body-2">
            Esta aplicação permite gerenciar uma lista pessoal de jogos — o famoso "backlog" dos gamers.
            Você cadastra os títulos que quer jogar, marca os que já zerou, e acompanha quantas horas
            investiu em cada um.
          </p>
          <p class="text-body-2 mt-2">
            Desenvolvida com <strong>Vue 3</strong>, <strong>Vuetify 3</strong> e <strong>Vue Router</strong>,
            como atividade prática da disciplina de Frameworks Modernos para Desenvolvimento de Sistemas
            (FACET-SNP-310).
          </p>
        </div>

        <v-divider class="mb-6"></v-divider>

        <!-- Integrantes -->
        <div class="mb-6">
          <p class="text-overline text-primary font-weight-bold mb-3">Integrante(s)</p>
          <v-list lines="two" bg-color="transparent">
            <v-list-item
              prepend-icon="mdi-account-circle"
              title="Nome do Aluno 1"
              subtitle="Matrícula: 000000001"
            ></v-list-item>
            <!-- Se for dupla, descomenta abaixo e preenche -->
            <!--
            <v-list-item
              prepend-icon="mdi-account-circle"
              title="Nome do Aluno 2"
              subtitle="Matrícula: 000000002"
            ></v-list-item>
            -->
          </v-list>
        </div>

        <v-divider class="mb-5"></v-divider>

        <!-- Tecnologias usadas -->
        <p class="text-overline text-primary font-weight-bold mb-3">Tecnologias</p>
        <div class="d-flex flex-wrap ga-2">
          <v-chip color="primary"   prepend-icon="mdi-vuejs"     label>Vue 3</v-chip>
          <v-chip color="secondary" prepend-icon="mdi-alpha-v-box" label>Vuetify 3</v-chip>
          <v-chip color="success"   prepend-icon="mdi-routes"    label>Vue Router</v-chip>
          <v-chip color="info"      prepend-icon="mdi-lightning-bolt" label>Vite</v-chip>
        </div>

      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
// Página estática — sem lógica especial aqui
</script>
