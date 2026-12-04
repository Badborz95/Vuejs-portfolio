<template>
  <section id="contact" class="section">
    <div class="container contact">
      <div>
        <p class="section__label">04 — Contact</p>
        <h2 class="section__title">Parlons de votre équipe</h2>
        <p class="contact__intro">
          Je cherche une alternance en lien avec mon Mastère Big Data &amp; IA.
          Une question, une offre ou simplement envie d’échanger : je réponds rapidement.
        </p>

        <a class="contact__mail" href="mailto:turpaldjabrailov01@gmail.com">turpaldjabrailov01@gmail.com</a>

        <div class="contact__actions">
          <a class="btn btn--primary" href="mailto:turpaldjabrailov01@gmail.com">
            Écrire un email
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 6h16v12H4zM4 7l8 6 8-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
          <a class="btn btn--ghost" href="https://www.linkedin.com/in/djabrailovturpal/" target="_blank" rel="noopener noreferrer">
            LinkedIn
            <span class="sr-only"> (nouvel onglet)</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M14 5h5v5M19 5l-8 8M9 5H5v14h14v-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </div>
      </div>

      <aside class="contact-card" aria-label="Informations pratiques">
        <div class="contact-card__row">
          <span>Mobilité</span>
          <strong>France entière</strong>
        </div>
        <div class="contact-card__row">
          <span>Priorités</span>
          <strong>Pays de la Loire · Nouvelle-Aquitaine · Rhône-Alpes</strong>
        </div>
        <div class="contact-card__row">
          <span>Langues</span>
          <strong>FR · EN · RU · PL</strong>
        </div>
        <div class="contact-card__row">
          <span>GitHub</span>
          <a href="https://github.com/Badborz95" target="_blank" rel="noopener noreferrer">github.com/Badborz95<span class="sr-only"> (nouvel onglet)</span></a>
        </div>
        <div class="contact-card__row">
          <span>CV</span>
          <span>
            <a href="/doc/Turpal-CV-Data-IA.pdf" download="Turpal-CV-Data-IA.pdf">Data &amp; IA</a>
            ·
            <a href="/doc/Turpal-CV-Fullstack.pdf" download="Turpal-CV-Fullstack.pdf">Fullstack</a>
          </span>
        </div>
      </aside>
    </div>
  </section>
</template>

<script>
export default { name: 'ContactSection' };
</script>
