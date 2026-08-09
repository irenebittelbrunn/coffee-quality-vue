<template>
  <main class="page">

    <section v-if="mostrarFormulario">
      <h1>✎ &nbsp; Nova Avaliação</h1>

      <RatingForm
        :cafes="cafes"
        :cafe-inicial="cafeSelecionado"
      />
    </section>

    <section v-else>
      <h1>☕ &nbsp; Cafés Participantes</h1>

      <CoffeeFilter :cafes="cafes" />

      <div class="coffee-list">
        <CoffeeCard
          v-for="cafe in cafes"
          :key="cafe.id"
          :cafe="cafe"
        />
      </div>
    </section>

  </main>
</template>

<script>
import CoffeeCard from '../components/CoffeeCard.vue'
import RatingForm from '../components/RatingForm.vue'
import CoffeeFilter from '../components/CoffeeFilter.vue'

export default {
  components: {
    CoffeeCard,
    RatingForm,
    CoffeeFilter
  },

  data() {
    return {
      cafes: [
        {
          id: 1,
          nome: 'Bourbon Amarelo',
          origem: 'Minas Gerais'
        },
        {
          id: 2,
          nome: 'Catuaí Vermelho',
          origem: 'Paraná'
        },
        {
          id: 3,
          nome: 'Arara',
          origem: 'Espírito Santo'
        },
        {
          id: 4,
          nome: 'Mundo Novo',
          origem: 'Bahia'
        }
      ]
    }
  },

  computed: {
    mostrarFormulario() {
      return this.$route.path === '/avaliar'
    },

    cafeSelecionado() {
      return Number(this.$route.query.cafe) || 1
    }
  }
}
</script>