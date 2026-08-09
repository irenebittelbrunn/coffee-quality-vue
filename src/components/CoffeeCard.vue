<template>
  <div class="coffee-card">
    <div class="coffee-image">☕</div>

    <div class="coffee-info">
      <h2>{{ cafe.nome }}</h2>
      <p>Origem: {{ cafe.origem }}</p>
    </div>

    <router-link
      class="button-outline"
      :to="{ path: '/avaliar', query: { cafe: cafe.id } }"
    >
      Avaliar
    </router-link>
  </div>
</template>

<script>
export default {
  props: {
    cafe: Object
  }
}
</script>