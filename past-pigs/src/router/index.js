import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PlayerManagementView from '../views/PlayerManagementView.vue'
import GameSetupView from '../views/GameSetupView.vue'
import GameBoardView from '../views/GameBoardView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/players',
      name: 'players',
      component: PlayerManagementView
    },
    {
      path: '/setup',
      name: 'setup',
      component: GameSetupView
    },
    {
      path: '/game',
      name: 'game',
      component: GameBoardView
    }
  ]
})

export default router
