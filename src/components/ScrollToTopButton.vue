<template>
  <transition name="scroll-top">
    <button
      v-if="isVisible"
      @click="scrollToTop"
      class="scroll-top-btn"
      aria-label="Retour en haut"
    >
      ↑
    </button>
  </transition>
</template>

<script>
export default {
  name: 'ScrollToTopButton',
  data() {
    return { isVisible: false };
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll);
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
  },
  methods: {
    handleScroll() {
      this.isVisible = window.scrollY > 300;
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
};
</script>

