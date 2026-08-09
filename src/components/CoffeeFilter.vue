<template>
  <div class="filter">
    <label>Pesquisar café:</label>

    <input
      v-model="texto"
      type="text"
      placeholder="Digite o nome do café"
    >

    <div
      v-for="cafe in cafesFiltrados"
      :key="cafe.id"
      class="filter-result"
    >
      {{ cafe.nome }} - {{ cafe.origem }}
    </div>
  </div>
</template>

<script>
export default {
  props: {
    cafes: Array
  },

  data() {
    return {
      texto: ''
    }
  },

  computed: {
    cafesFiltrados() {
      return this.cafes.filter(cafe =>
        cafe.nome.toLowerCase().includes(this.texto.toLowerCase())
      )
    }
  }
}
</script>