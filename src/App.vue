<template>
  <div>
    <header>
      <div class="logo">
        <span>☕</span>
        <div>
          <b>COFFEE QUALITY</b>
          <b>CHALLENGE</b>
        </div>
      </div>

      <nav>
        <router-link to="/">Home</router-link>
        <router-link to="/cafes">Cafés</router-link>
        <router-link to="/avaliar">Avaliar</router-link>
        <router-link to="/ranking">Ranking</router-link>
      </nav>
    </header>

    <router-view></router-view>
  </div>
</template>