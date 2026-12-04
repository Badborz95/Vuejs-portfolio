<template>
  <section id="parcours" class="section">
    <div class="container">
      <div class="section__head">
        <p class="section__label">03 — Parcours</p>
        <h2 class="section__title">Formation et expériences</h2>
        <p class="section__intro">
          Un parcours construit entre développement, support et formation continue,
          avec une spécialisation progressive vers la data et l’IA.
        </p>
      </div>

      <div class="timeline">
        <div class="timeline__col">
          <h3 class="timeline__title">Formation</h3>
          <div class="timeline__list">
            <article v-for="item in educationItems" :key="item.title" class="tl">
              <p class="tl__date">{{ item.date }}</p>
              <h4 class="tl__title">{{ item.title }}</h4>
              <p class="tl__org">{{ item.ecole }}</p>
              <p class="tl__desc">{{ item.description }}</p>
              <ul class="tl__points">
                <li v-for="point in item.points" :key="point">{{ point }}</li>
              </ul>
            </article>
          </div>
        </div>

        <div class="timeline__col">
          <h3 class="timeline__title">Expérience</h3>
          <div class="timeline__list">
            <article v-for="item in experienceItems" :key="item.title" class="tl">
              <p class="tl__date">{{ item.date }}</p>
              <h4 class="tl__title">{{ item.title }}</h4>
              <p class="tl__org">{{ item.company }}</p>
              <p class="tl__desc">{{ item.description }}</p>
              <ul class="tl__points">
                <li v-for="point in item.points" :key="point">{{ point }}</li>
              </ul>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
const educationItems = [
  {
    title: "Mastère Big Data & IA",
    date: "2026 — 2028",
    ecole: "Sup de Vinci Nantes",
    description: "Formation orientée data engineering, intelligence artificielle et exploitation des données à grande échelle.",
    points: [
      "Python et SQL",
      "ETL, data pipeline et cloud",
      "IA et machine learning",
      "Industrialisation des traitements"
    ]
  },
  {
    title: "Licence Concepteur Développeur d’Applications",
    date: "Oct. 2025 — Sept. 2026 · Alternance",
    ecole: "Dawan Nantes",
    description: "Formation diplômante axée sur la conception et le développement d’applications web, l’architecture logicielle et la gestion de projet.",
    points: [
      "Architecture web et mobile",
      "Frameworks modernes (Vue, React)",
      "Méthodes de gestion de projet",
      "Bases de données et API"
    ]
  },
  {
    title: "Formation développeur web Front-End — POE",
    date: "Avr. — Juil. 2025",
    ecole: "Dawan Nantes",
    description: "Apprentissage intensif des langages et frameworks à travers la pratique et la réalisation de projets concrets.",
    points: ["HTML, CSS, JavaScript, PHP", "Vue.js, React.js, Symfony", "Projets personnels et pratiques"]
  },
  {
    title: "BTS SIO option SLAM",
    date: "2021 — 2024",
    ecole: "ESUPEC Cholet",
    description: "Études en initial avec spécialisation en développement d’applications et gestion de bases de données.",
    points: ["Développement full-stack", "Bases de données", "Travail d’équipe"]
  }
];

const experienceItems = [
  {
    title: "Développeur Fullstack — Alternance",
    date: "2025 — 2026",
    company: "Dawan · Nantes",
    description: "Participation au développement et à l’amélioration d’un projet interne autour d’Angular, d’API et de Spring Boot.",
    points: [
      "Débogage et correction d’erreurs",
      "Développement de nouvelles fonctionnalités",
      "Amélioration du site et mise en place du RGPD",
      "Réunions d’équipe quotidiennes"
    ]
  },
  {
    title: "Technicien Helpdesk — Intérim",
    date: "2026",
    company: "Helpline · Nantes",
    description: "Support utilisateur et assistance informatique, avec prise en charge des incidents et suivi des demandes.",
    points: [
      "Prise en charge des tickets utilisateurs",
      "Diagnostic et résolution de niveau 1",
      "Support à distance et suivi des incidents",
      "Escalade vers les équipes concernées"
    ]
  },
  {
    title: "Développeur d’applications — Stage",
    date: "2023 · 2024",
    company: "A3Multimedia · Cholet",
    description: "Développement d’une application de gestion des stocks desktop et mobile avec WinDev et WinDev Mobile.",
    points: [
      "Développement WinDev et WinDev Mobile",
      "Scan produit sur mobile",
      "Refonte UX/UI",
      "Intégration de modules IA internes"
    ]
  },
  {
    title: "Jobs étudiants",
    date: "2022 — 2024",
    company: "Lidl puis Leclerc",
    description: "Expériences professionnelles complémentaires en grande distribution.",
    points: ["Autonomie et adaptabilité", "Travail en équipe", "Gestion du relationnel client"]
  }
];

export default {
  name: 'TimelineSection',
  data() {
    return { educationItems, experienceItems };
  }
};
</script>
