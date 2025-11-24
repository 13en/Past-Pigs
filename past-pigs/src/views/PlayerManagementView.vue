<template>
  <div class="player-management">
    <h1>Player Management</h1>
    <form @submit.prevent="addNewPlayer">
      <input v-model="newPlayerName" placeholder="Enter player name" />
      <button type="submit">Add Player</button>
    </form>
    <ul>
      <li v-for="player in players" :key="player.id">
        <template v-if="editingPlayerId === player.id">
          <input v-model="editingPlayerName" @keyup.enter="savePlayer(player.id)" @keyup.esc="cancelEdit" />
          <button @click="savePlayer(player.id)">Save</button>
          <button @click="cancelEdit">Cancel</button>
        </template>
        <template v-else>
          <span>{{ player.name }}</span>
          <button @click="startEdit(player)">Edit</button>
          <button @click="removePlayer(player.id)">Delete</button>
        </template>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useGameStore } from '@/stores/game'

const gameStore = useGameStore()
const players = computed(() => gameStore.players)

const newPlayerName = ref('')
const editingPlayerId = ref(null)
const editingPlayerName = ref('')

const addNewPlayer = () => {
  if (newPlayerName.value.trim()) {
    gameStore.addPlayer(newPlayerName.value.trim())
    newPlayerName.value = ''
  }
}

const removePlayer = (id) => {
  gameStore.deletePlayer(id)
}

const startEdit = (player) => {
  editingPlayerId.value = player.id
  editingPlayerName.value = player.name
}

const savePlayer = (id) => {
  if (editingPlayerName.value.trim()) {
    gameStore.updatePlayer(id, editingPlayerName.value.trim())
    cancelEdit()
  }
}

const cancelEdit = () => {
  editingPlayerId.value = null
  editingPlayerName.value = ''
}
</script>

<style scoped>
.player-management {
  max-width: 500px;
  margin: auto;
  padding: 20px;
}
ul {
  list-style-type: none;
  padding: 0;
}
li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #ccc;
}
</style>
