<template>
  <div class="leaderboard">
    <RankingItem
      v-for="(cafe, index) in ranking"
      :key="cafe.id"
      :cafe="cafe"
      :posicao="index + 1"
    />
  </div>
</template>

<script>
import RankingItem from './RankingItem.vue'

export default {
  components: {
    RankingItem
  },

  props: {
    ranking: Array
  }
}
</script>