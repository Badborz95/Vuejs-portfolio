<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer__grid">
        <div>
          <p class="footer__brand">Turpal Djabrailov</p>
          <p class="footer__tag">Développeur web full-stack, en Mastère Big Data &amp; IA. Ouvert aux opportunités d’alternance.</p>
        </div>

        <nav aria-label="Navigation du pied de page">
          <p class="footer__title">Navigation</p>
          <ul class="footer__list">
            <li><a href="#profil">Profil</a></li>
            <li><a href="#projets">Projets</a></li>
            <li><a href="#parcours">Parcours</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        <div>
          <p class="footer__title">Liens</p>
          <ul class="footer__list">
            <li><a href="mailto:turpaldjabrailov01@gmail.com">Email</a></li>
            <li><a href="https://www.linkedin.com/in/djabrailovturpal/" target="_blank" rel="noopener noreferrer">LinkedIn<span class="sr-only"> (nouvel onglet)</span></a></li>
            <li><a href="https://github.com/Badborz95" target="_blank" rel="noopener noreferrer">GitHub<span class="sr-only"> (nouvel onglet)</span></a></li>
            <li><a href="/doc/Turpal-CV-Data-IA.pdf" download="Turpal-CV-Data-IA.pdf">CV PDF</a></li>
          </ul>
        </div>
      </div>

      <div class="footer__bottom">
        <p>© {{ currentYear }} Turpal Djabrailov · Site réalisé avec Vue.js</p>
        <VisitorCounter />
      </div>
    </div>
  </footer>
</template>

<script>
import VisitorCounter from './VisitorCounter.vue';

export default {
  name: 'Footer',
  components: { VisitorCounter },
  data() {
    return { currentYear: new Date().getFullYear() };
  }
};
</script>
