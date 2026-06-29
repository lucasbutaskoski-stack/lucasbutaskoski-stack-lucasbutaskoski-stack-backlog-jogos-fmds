// src/store/itens.js
// A lista fica aqui para ser compartilhada entre todas as páginas.
// Se cada página declarar seu próprio ref([]), elas ficam separadas!
// Importando daqui, todo mundo usa a mesma lista.

import { ref } from 'vue'

// Lista de jogos — já vem com 3 jogos de exemplo pra não começar vazia
export const itens = ref([
  {
    id: 1,
    titulo: 'The Witcher 3: Wild Hunt',
    plataforma: 'PC',
    genero: 'RPG',
    horasJogadas: 120,
    zerado: true,
  },
  {
    id: 2,
    titulo: 'Hollow Knight',
    plataforma: 'Nintendo Switch',
    genero: 'Aventura',
    horasJogadas: 45,
    zerado: false,
  },
  {
    id: 3,
    titulo: 'FIFA 24',
    plataforma: 'PlayStation',
    genero: 'Esporte',
    horasJogadas: 30,
    zerado: false,
  },
])

// Salva um jogo: se tiver id é atualização, se não tiver é criação
export function salvar(item) {
  if (item.id) {
    // Edição: acha a posição do jogo na lista e substitui
    const indice = itens.value.findIndex(j => j.id === item.id)
    if (indice !== -1) {
      itens.value[indice] = { ...item }
    }
  } else {
    // Criação: adiciona novo jogo com id gerado pelo timestamp
    itens.value.push({ ...item, id: Date.now() })
  }
}

// Remove um jogo pelo id
export function excluir(id) {
  itens.value = itens.value.filter(j => j.id !== id)
}
