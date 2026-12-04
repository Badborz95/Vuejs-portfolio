<template>
  <section id="profil" class="section">
    <div class="container">
      <div class="section__head">
        <p class="section__label">01 — Profil</p>
        <h2 class="section__title">Un développeur curieux, entre web et données</h2>
        <p class="section__intro">
          J’aime les produits simples à utiliser et solides sous le capot : une interface
          lisible, des données bien modélisées et du code que l’on peut maintenir.
        </p>
      </div>

      <div class="profil">
        <div class="profil__text">
          <p>
            Développeur web passionné, actuellement en <strong>Mastère Big Data &amp; IA
            chez Sup de Vinci Nantes</strong>. J’ai travaillé avec Vue.js, React.js, Angular,
            Symfony, Java et Spring Boot sur des projets d’entreprise comme sur des projets
            personnels.
          </p>
          <p>
            J’utilise aussi Python et SQL pour relier le développement web aux besoins
            data et aux cas d’usage IA. Mon objectif : rejoindre une équipe où je peux
            livrer des fonctionnalités utiles tout en montant en compétences sur la donnée.
          </p>

          <dl class="meta-list">
            <div>
              <dt>Recherche</dt>
              <dd>Une alternance en France entière, en priorité Pays de la Loire, Nouvelle-Aquitaine et Rhône-Alpes.</dd>
            </div>
            <div>
              <dt>Langues</dt>
              <dd>Français, anglais, russe, polonais.</dd>
            </div>
            <div>
              <dt>Méthodes</dt>
              <dd>Agile / Scrum, autonomie, esprit d’équipe, rigueur, adaptabilité.</dd>
            </div>
          </dl>
        </div>

        <div class="skills">
          <article v-for="group in groups" :key="group.title" class="skill-card">
            <h3 class="skill-card__title">{{ group.title }}</h3>
            <ul class="chips">
              <li v-for="skill in group.skills" :key="skill" class="chip">{{ skill }}</li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutSection',
  data() {
    return {
      groups: [
        {
          title: 'Front-end',
          skills: ['Vue.js', 'React.js', 'Angular', 'TypeScript', 'JavaScript', 'HTML / CSS', 'Bootstrap', 'Tailwind CSS']
        },
        {
          title: 'Back-end',
          skills: ['Java', 'Spring Boot', 'API REST', 'PHP', 'Node.js', 'Symfony']
        },
        {
          title: 'Data & IA',
          skills: ['Python', 'SQL', 'Big Data', 'Machine Learning', 'ETL', 'LLM local']
        },
        {
          title: 'Outils & pratiques',
          skills: ['Git', 'GitHub', 'Scrum', 'RGPD', 'Gestion de projet']
        }
      ]
    };
  }
};
</script>
