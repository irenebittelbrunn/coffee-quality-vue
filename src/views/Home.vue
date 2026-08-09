<template>
  <main>
    <section class="hero">
      <div class="big-cup">☕</div>

      <h1>COFFEE QUALITY CHALLENGE</h1>

      <p class="subtitle">
        Avaliação Sensorial de Cafés Especiais
      </p>

      <p>
        Avalie, compare e descubra os melhores cafés<br>
        através dos seus sentidos.
      </p>

      <div class="home-card">
        <span>♙♙</span>
        <div>
          <b>Cafés Participantes</b>
          <strong>{{ cafes.length }}</strong>
        </div>
      </div>

      <router-link to="/cafes" class="button-main see-coffees">
        ☕ &nbsp; Ver Cafés
      </router-link>
    </section>

    <section class="about">
      <div class="plant">♧</div>

      <div>
        <h2>Sobre o Campeonato</h2>
        <p>
          Este campeonato tem como objetivo promover a qualidade dos
          nossos cafés através de avaliações sensoriais baseadas
          nos critérios da metodologia SCA. <br>

          <span class="span">Desenvolvido por Irene Bittelbrunn</span>
        </p>
      </div>
    </section>
  </main>
</template>
<style>
  .span {
    font-weight: bold;
  }
</style>
<script>
export default {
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
  }
}
</script>