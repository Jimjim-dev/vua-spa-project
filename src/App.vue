<template>
  <div id="app">
    <nav>
      <router-link to="/" class="nav-link">Home</router-link>
      <router-link to="/about" class="nav-link">About</router-link>
    </nav>
    <router-view></router-view> <!-- The component will render here -->
  </div>
</template>

<script>
export default {
  name: 'App',
};
</script>

<style scoped>
/* General Styles */
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
}

/* Navigation Bar Styles */
nav {
  background-color: #42b983;
  padding: 10px;
  text-align: center;
}

.nav-link {
  color: white;
  text-decoration: none;
  margin: 0 15px;
  font-size: 18px;
}

.nav-link:hover {
  text-decoration: underline;
}

/* Styling for Pages */
h1 {
  font-size: 3em;
  color: #42b983;
  margin-top: 20px;
}

p {
  font-size: 1.2em;
  margin: 20px;
}
</style>
