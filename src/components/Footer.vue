<template>
  <footer class="site-footer">
    <div class="container">
      <p>&copy; {{ currentYear }} Turpal Djabrailov</p>
      <p>Site fait avec Vue.js</p>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  data() {
    return { currentYear: new Date().getFullYear() };
  }
};
</script>
