<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled }">
    <div class="container site-header__inner">
      <a class="brand" href="#top" @click="open = false">
        <span class="brand__mark" aria-hidden="true">TD</span>
        <span class="brand__text">Turpal Djabrailov</span>
      </a>

      <nav id="nav" class="nav" :class="{ 'is-open': open }" aria-label="Navigation principale">
        <a
          v-for="link in links"
          :key="link.id"
          :href="'#' + link.id"
          class="nav__link"
          :class="{ 'is-active': active === link.id }"
          :aria-current="active === link.id ? 'location' : undefined"
          @click="open = false"
        >{{ link.label }}</a>
        <a class="btn btn--primary btn--sm nav__cv" href="/doc/Turpal-CV-Data-IA.pdf" download="Turpal-CV-Data-IA.pdf">
          Télécharger le CV
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 4v10m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </nav>

      <div class="site-header__actions">
        <button
          class="icon-btn"
          type="button"
          :aria-label="isDark ? 'Activer le thème clair' : 'Activer le thème sombre'"
          :aria-pressed="isDark.toString()"
          @click="toggleTheme"
        >
          <svg v-if="isDark" width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"/>
            <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <svg v-else width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M20 14.5A8 8 0 0 1 9.5 4a8.2 8.2 0 1 0 10.5 10.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
          </svg>
        </button>

        <button
          class="icon-btn nav-toggle"
          type="button"
          :aria-expanded="open.toString()"
          aria-controls="nav"
          :aria-label="open ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="open = !open"
        >
          <svg v-if="open" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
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
      scrolled: false,
      active: '',
      links: [
        { id: 'profil', label: 'Profil' },
        { id: 'projets', label: 'Projets' },
        { id: 'parcours', label: 'Parcours' },
        { id: 'contact', label: 'Contact' }
      ]
    };
  },
  mounted() {
    const saved = localStorage.getItem('theme');
    const systemDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    this.isDark = saved ? saved === 'dark' : !!systemDark;
    document.documentElement.dataset.theme = this.isDark ? 'dark' : 'light';

    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onScroll);
    window.addEventListener('keydown', this.onKeydown);
    this.onScroll();
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    window.removeEventListener('keydown', this.onKeydown);
  },
  methods: {
    onScroll() {
      this.scrolled = window.scrollY > 8;

      const threshold = window.scrollY + window.innerHeight * 0.35;
      let current = '';

      for (const link of this.links) {
        const section = document.getElementById(link.id);
        if (section && section.getBoundingClientRect().top + window.scrollY <= threshold) {
          current = link.id;
        }
      }

      this.active = current;
    },
    onKeydown(event) {
      if (event.key === 'Escape') {
        this.open = false;
      }
    },
    toggleTheme() {
      this.isDark = !this.isDark;
      document.documentElement.dataset.theme = this.isDark ? 'dark' : 'light';
      localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
    }
  }
};
</script>
