<template>
  <div class="game-setup">
    <h1>Game Setup</h1>
    <div v-if="players.length < 2">
      <p>You need at least two players to start a game. Please add players in the Player Management section.</p>
      <RouterLink to="/players">Manage Players</RouterLink>
    </div>
    <form v-else @submit.prevent="startGame">
      <h2>Select Players</h2>
      <div v-for="player in players" :key="player.id">
        <input type="checkbox" :id="'player-' + player.id" :value="player.id" v-model="selectedPlayerIds">
        <label :for="'player-' + player.id">{{ player.name }}</label>
      </div>

      <h2>Winning Score</h2>
      <input type="number" v-model.number="winningScore" min="1">

      <button type="submit" :disabled="selectedPlayerIds.length < 2">Start Game</button>
    </form>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '@/stores/game'

const gameStore = useGameStore()
const router = useRouter()

const players = computed(() => gameStore.players)
const selectedPlayerIds = ref([])
const winningScore = ref(100)

const startGame = () => {
  if (selectedPlayerIds.value.length >= 2) {
    gameStore.setupNewGame(selectedPlayerIds.value, winningScore.value)
    router.push('/game')
  }
}
</script>

<style scoped>
.game-setup {
  max-width: 500px;
  margin: auto;
  padding: 20px;
}
</style>
