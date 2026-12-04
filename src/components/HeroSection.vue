<template>
  <section id="top" class="hero">
    <div class="container hero__inner">
      <div class="hero__content">
        <p class="eyebrow">
          <span class="eyebrow__dot" aria-hidden="true"></span>
          Disponible pour une alternance
        </p>

        <h1 class="hero__title">
          <span>Turpal</span>
          <em>Djabrailov</em>
        </h1>

        <p class="hero__role">Développeur web full-stack — Data &amp; IA</p>

        <p class="hero__pitch">
          Je conçois des interfaces claires et des applications robustes, du front
          Vue.js ou React jusqu’aux API Spring Boot et Python. Actuellement en
          Mastère Big Data &amp; IA à Nantes, je cherche une entreprise pour une alternance.
        </p>

        <div class="hero__actions">
          <a class="btn btn--primary" href="#projets">
            Voir mes projets
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
          <a class="btn btn--ghost" href="/doc/Turpal-CV-Data-IA.pdf" download="Turpal-CV-Data-IA.pdf">
            CV Data &amp; IA
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 4v10m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
          <a class="link-arrow link-arrow--muted" href="/doc/Turpal-CV-Fullstack.pdf" download="Turpal-CV-Fullstack.pdf">
            Version fullstack
          </a>
        </div>

        <ul class="hero__meta">
          <li>Nantes, France</li>
          <li>Mobilité France entière</li>
          <li>Vue.js · React · Spring Boot</li>
        </ul>
      </div>

      <div class="hero__media">
        <figure class="portrait">
          <picture>
            <source srcset="/img/hero.webp" type="image/webp">
            <img
              src="/img/hero.jpg"
              alt="Portrait de Turpal Djabrailov"
              width="900"
              height="1125"
              fetchpriority="high"
              decoding="async"
            >
          </picture>
        </figure>
        <div class="fact-card">
          <span class="fact-card__label">Formation</span>
          <strong>Mastère Big Data &amp; IA</strong>
          <span>Sup de Vinci Nantes · 2026–2028</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default { name: 'HeroSection' };
</script>
