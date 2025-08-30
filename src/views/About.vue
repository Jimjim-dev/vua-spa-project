<template>
  <div class="about">
    <h1>About This Application</h1>
    <p>This is the About page. This application is a simple Vue.js SPA (Single Page Application).</p>
    <p>It demonstrates the use of Vue Router and basic Vue components for routing between pages.</p>
  </div>
</template>

<script>
export default {
  name: 'AboutPage',
};
</script>

<style scoped>
.about {
  text-align: center;
  margin-top: 50px;
}

h1 {
  font-size: 3em;
  color: #42b983;
}

p {
  font-size: 1.5em;
  color: #333;
  margin-top: 20px;
}
</style>
