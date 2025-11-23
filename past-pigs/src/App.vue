<template>
  <header>
    <div class="wrapper">
      <h1>Past Pigs</h1>
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/players">Players</RouterLink>
        <RouterLink to="/setup">New Game</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>
header {
  line-height: 1.5;
  border-bottom: 1px solid #ccc;
  margin-bottom: 20px;
}

.wrapper {
  max-width: 1280px;
  margin: 0 auto;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

nav {
  font-size: 1rem;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
  font-weight: bold;
}
</style>
