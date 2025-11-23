<template>
  <main>
    <div class="home">
      <h1>Welcome to Past Pigs</h1>
      <p>A simple score tracking app for the game of Pass the Pigs.</p>
      <div class="navigation">
        <RouterLink to="/players" class="button">Manage Players</RouterLink>
        <RouterLink to="/setup" class="button">Start a New Game</RouterLink>
      </div>
    </div>
  </main>
</template>

<style scoped>
.home {
  text-align: center;
  padding: 40px 20px;
}
.navigation {
  margin-top: 30px;
}
.button {
  margin: 0 10px;
  padding: 10px 20px;
  background-color: #42b983;
  color: white;
  text-decoration: none;
  border-radius: 5px;
}
</style>
