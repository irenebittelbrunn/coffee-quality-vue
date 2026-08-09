<template>
  <div class="ranking-item" :class="{ campeao: posicao === 1 }">
    <div class="ranking-position">
      <span v-if="posicao === 1">🏆</span>
      <span v-else-if="posicao === 2">🥈</span>
      <span v-else-if="posicao === 3">🥉</span>
      <span v-else>{{ posicao }}º</span>
    </div>

    <div class="ranking-name">
      <b>{{ cafe.nome }}</b>
      <p>{{ cafe.origem }}</p>
    </div>

    <strong>{{ cafe.nota.toFixed(1) }}</strong>
  </div>

  <div v-if="posicao === 1" class="champion-message">
    🏆 Campeão do Campeonato
  </div>
</template>

<script>
export default {
  props: {
    cafe: Object,
    posicao: Number
  }
}
</script>