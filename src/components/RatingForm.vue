<template>
  <div class="rating-form">
    <label>Café:</label>

    <select v-model="cafeId">
      <option
        v-for="cafe in cafes"
        :key="cafe.id"
        :value="cafe.id"
      >
        {{ cafe.nome }}
      </option>
    </select>

    <div class="rating-grid">
      <div>
        <label>Aroma:</label>
        <input v-model.number="notas.aroma" type="number" min="0" max="10">
      </div>

      <div>
        <label>Doçura:</label>
        <input v-model.number="notas.docura" type="number" min="0" max="10">
      </div>

      <div>
        <label>Acidez:</label>
        <input v-model.number="notas.acidez" type="number" min="0" max="10">
      </div>

      <div>
        <label>Corpo:</label>
        <input v-model.number="notas.corpo" type="number" min="0" max="10">
      </div>

      <div>
        <label>Finalização:</label>
        <input v-model.number="notas.finalizacao" type="number" min="0" max="10">
      </div>
    </div>

    <div class="current-average">
      <span>Média atual</span>
      <strong>{{ media }}</strong>
    </div>

    <p v-if="media >= 8" class="excellent">
      Excelente Café ☕
    </p>

    <button class="button-main" @click="salvar">
      Salvar Avaliação
    </button>
  </div>
</template>

<script>
export default {
  props: {
    cafes: Array,
    cafeInicial: Number
  },

  data() {
    return {
      cafeId: this.cafeInicial || 1,

      notas: {
        aroma: 8,
        docura: 9,
        acidez: 7,
        corpo: 8,
        finalizacao: 9
      }
    }
  },

  computed: {
    media() {
      let total =
        this.notas.aroma +
        this.notas.docura +
        this.notas.acidez +
        this.notas.corpo +
        this.notas.finalizacao

      return (total / 5).toFixed(1)
    }
  },

  methods: {
    salvar() {
      let avaliacao = {
        cafeId: this.cafeId,
        aroma: this.notas.aroma,
        docura: this.notas.docura,
        acidez: this.notas.acidez,
        corpo: this.notas.corpo,
        finalizacao: this.notas.finalizacao,
        media: Number(this.media)
      }

      let avaliacoes = JSON.parse(localStorage.getItem('avaliacoes')) || []

      avaliacoes.push(avaliacao)

      localStorage.setItem('avaliacoes', JSON.stringify(avaliacoes))

      alert('Avaliação salva!')
      this.$router.push('/ranking')
    }
  }
}
</script>