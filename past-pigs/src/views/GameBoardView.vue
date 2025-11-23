<template>
  <div class="game-board" v-if="gameInProgress">
    <h1>Game Board</h1>
    <div class="scores">
      <h2>Scores</h2>
      <ul>
        <li v-for="player in gamePlayers" :key="player.id" :class="{ 'current-player': player.id === currentPlayer.id, 'out': player.isOut }">
          {{ player.name }}: {{ player.score }} <span v-if="player.isOut">(OUT)</span>
        </li>
      </ul>
    </div>
    <div class="current-turn" v-if="!gameWinner">
      <h2>Current Turn: {{ currentPlayer.name }}</h2>
      <p>Turn Score: {{ turnScore }}</p>
      <div class="roll-buttons">
        <button v-for="roll in Object.values(rolls)" :key="roll.text" @click="record(roll.text)">
          {{ roll.text }}
        </button>
      </div>
      <button @click="bank" class="bank-button">Bank Score</button>
    </div>
    <div v-if="gameWinner" class="winner-message">
      <h2>Winner: {{ gameWinner.name }}!</h2>
      <button @click="startNewGame">Play Again</button>
    </div>
  </div>
  <div v-else>
    <p>The game has not started yet. Please set up a new game.</p>
    <RouterLink to="/setup">Setup New Game</RouterLink>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '@/stores/game'
import { rolls } from '@/game/scoring'

const gameStore = useGameStore()
const router = useRouter()

const gameInProgress = computed(() => gameStore.gameInProgress)
const gamePlayers = computed(() => gameStore.gamePlayers)
const currentPlayer = computed(() => gameStore.currentPlayer)
const turnScore = computed(() => gameStore.turnScore)
const gameWinner = computed(() => gameStore.gameWinner)

const record = (rollName) => {
  gameStore.recordRoll(rollName)
}

const bank = () => {
  gameStore.bankScore()
}

const startNewGame = () => {
  router.push('/setup')
}
</script>

<style scoped>
.game-board {
  max-width: 800px;
  margin: auto;
  padding: 20px;
}
.scores ul {
  list-style-type: none;
  padding: 0;
}
.current-player {
  font-weight: bold;
  color: #42b983;
}
.out {
  text-decoration: line-through;
  color: #ccc;
}
.roll-buttons {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
  margin: 20px 0;
}
.bank-button {
  margin-top: 20px;
  padding: 10px 20px;
  font-size: 1.2em;
}
.winner-message {
  text-align: center;
  margin-top: 40px;
}
</style>
