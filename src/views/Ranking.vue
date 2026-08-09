<template>
  <main class="page">
    <h1>🏆 &nbsp; Ranking Geral</h1>

    <LeaderboardTable :ranking="ranking" />

    <div class="methodology">
      <h2>Metodologia</h2>

      <p>
        A média final é calculada pela média das cinco notas:
      </p>

      <ul>
        <li>Aroma</li>
        <li>Doçura</li>
        <li>Acidez</li>
        <li>Corpo</li>
        <li>Finalização</li>
      </ul>

      <p>
        Notas de 0 a 10 para cada critério.
      </p>
    </div>
  </main>
</template>

<script>
import LeaderboardTable from '../components/LeaderboardTable.vue'

export default {
  components: {
    LeaderboardTable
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
      ],

      ranking: []
    }
  },

  mounted() {
    this.montarRanking()
  },

  methods: {
    montarRanking() {
      let avaliacoes =
        JSON.parse(localStorage.getItem('avaliacoes')) || []

      let resultado = []

      for (let cafe of this.cafes) {
        let notas = avaliacoes.filter(
          avaliacao => avaliacao.cafeId === cafe.id
        )

        let nota = 0

        if (notas.length > 0) {
          let total = 0

          for (let avaliacao of notas) {
            total += avaliacao.media
          }

          nota = total / notas.length
        }

        resultado.push({
          id: cafe.id,
          nome: cafe.nome,
          origem: cafe.origem,
          nota: nota
        })
      }

      // Notas iniciais para o ranking do wireframe
      if (avaliacoes.length === 0) {
        resultado[0].nota = 8.7
        resultado[2].nota = 7.9
        resultado[1].nota = 8.3
        resultado[3].nota = 7.2
      }

      resultado.sort((a, b) => b.nota - a.nota)

      this.ranking = resultado
    }
  }
}
</script>