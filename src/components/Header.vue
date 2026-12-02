<template>
  <header class="site-header">
    <div class="container">
      <a class="brand" href="#hero">Turpal Djabrailov</a>
      <button class="nav-toggle" type="button" :aria-expanded="open.toString()" aria-controls="nav" @click="open = !open">Menu</button>
      <nav id="nav" :class="['nav', { open }]">
        <a v-for="link in navLinks" :key="link.href" :href="link.href" @click="open = false">{{ link.label }}</a>
        <button class="mode-btn" type="button" @click="toggleDark">{{ isDark ? 'Mode clair' : 'Mode sombre' }}</button>
      </nav>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Header',
  data() {
    return {
      isDark: false,
      open: false,
      navLinks: [
        { href: '#about', label: 'À propos' },
        { href: '#projects', label: 'Projets' },
        { href: '#timeline', label: 'Parcours' },
        { href: '#contact', label: 'Contact' }
      ]
    };
  },
  mounted() {
    localStorage.removeItem('currentPalette');
    const saved = localStorage.getItem('currentMode');
    this.isDark = saved ? saved === 'dark' : !!window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    document.body.classList.toggle('dark-mode', this.isDark);
  },
  methods: {
    toggleDark() {
      this.isDark = !this.isDark;
      document.body.classList.toggle('dark-mode', this.isDark);
      localStorage.setItem('currentMode', this.isDark ? 'dark' : 'light');
    }
  }
};
</script>
