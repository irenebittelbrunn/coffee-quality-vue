import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Avaliacoes from '../views/Avaliacoes.vue'
import Ranking from '../views/Ranking.vue'

const routes = [
  {
    path: '/',
    component: Home
  },
  {
    path: '/cafes',
    component: Avaliacoes
  },
  {
    path: '/avaliar',
    component: Avaliacoes
  },
  {
    path: '/ranking',
    component: Ranking
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router