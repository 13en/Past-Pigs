import { defineStore } from 'pinia'
import { calculateScore } from '../game/scoring'

// Helper function to safely access localStorage
const getPlayersFromLocalStorage = () => {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const players = localStorage.getItem('players');
    return players ? JSON.parse(players) : [];
  } catch (error) {
    console.error('Error reading players from localStorage:', error);
    return [];
  }
};

export const useGameStore = defineStore('game', {
  state: () => ({
    players: getPlayersFromLocalStorage(),
    gamePlayers: [],
    winningScore: 100,
    currentPlayerIndex: 0,
    turnScore: 0,
    gameInProgress: false,
    winner: null,
  }),
  getters: {
    currentPlayer: (state) => state.gamePlayers.length > 0 ? state.gamePlayers[state.currentPlayerIndex] : null,
    gameWinner: (state) => state.winner,
  },
  actions: {
    // Player Management
    addPlayer(name) {
      if (name && !this.players.find(p => p.name === name)) {
        this.players.push({ id: Date.now(), name });
        this.savePlayersToLocalStorage();
      }
    },
    updatePlayer(id, newName) {
      const player = this.players.find(p => p.id === id);
      if (player && newName) {
        player.name = newName;
        this.savePlayersToLocalStorage();
      }
    },
    deletePlayer(id) {
      this.players = this.players.filter(p => p.id !== id);
      this.savePlayersToLocalStorage();
    },
    savePlayersToLocalStorage() {
      if (typeof window !== 'undefined') {
        localStorage.setItem('players', JSON.stringify(this.players));
      }
    },

    // Game Setup
    setupNewGame(selectedPlayerIds, winningScore) {
      this.gamePlayers = this.players
        .filter(p => selectedPlayerIds.includes(p.id))
        .map(p => ({ ...p, score: 0, isOut: false }));
      this.winningScore = winningScore || 100;
      this.currentPlayerIndex = 0;
      this.turnScore = 0;
      this.gameInProgress = true;
      this.winner = null;
    },

    // Gameplay
    recordRoll(rollName) {
      if (!this.gameInProgress || !this.currentPlayer) return;

      const roll = calculateScore(rollName);

      if (roll.action) {
        this.handleSpecialRoll(roll.action);
      } else {
        this.turnScore += roll.score;
      }
    },

    handleSpecialRoll(action) {
      if (!this.currentPlayer) return;
      switch (action) {
        case 'pig_out':
          this.turnScore = 0;
          this.bankScore();
          break;
        case 'makin_bacon':
          this.currentPlayer.score = 0;
          this.turnScore = 0;
          this.bankScore();
          break;
        case 'piggyback':
          this.currentPlayer.isOut = true;
          this.turnScore = 0;
          this.bankScore();
          break;
      }
    },

    bankScore() {
      if (!this.gameInProgress || !this.currentPlayer) return;

      if (!this.currentPlayer.isOut) {
        this.currentPlayer.score += this.turnScore;
      }

      this.turnScore = 0;

      if (this.currentPlayer.score >= this.winningScore) {
        this.winner = this.currentPlayer;
        this.gameInProgress = false;
        return;
      }

      this.nextPlayer();
    },

    nextPlayer() {
      if (this.gamePlayers.length === 0) return;

      const activePlayers = this.gamePlayers.filter(p => !p.isOut);
      if (activePlayers.length === 0) {
        this.gameInProgress = false;
        return;
      }

      do {
        this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.gamePlayers.length;
      } while (this.currentPlayer.isOut);
    }
  }
})
