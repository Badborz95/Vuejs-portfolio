<template>
  <section id="timeline" class="section">
    <div class="container split">
      <h2 class="section-title">Parcours</h2>
      <div>
        <h3 class="groupe">Formation</h3>
        <article v-for="item in educationItems" :key="item.title" class="entree">
          <p class="entree-date">{{ item.date }}</p>
          <div>
            <h4>{{ item.title }}</h4>
            <p class="entree-lieu">{{ item.ecole }}</p>
            <p>{{ item.description }}</p>
            <ul><li v-for="point in item.points" :key="point">{{ point }}</li></ul>
          </div>
        </article>

        <h3 class="groupe">Expérience</h3>
        <article v-for="item in experienceItems" :key="item.title" class="entree">
          <p class="entree-date">{{ item.date }}</p>
          <div>
            <h4>{{ item.title }}</h4>
            <p class="entree-lieu">{{ item.company }}</p>
            <p>{{ item.description }}</p>
            <ul><li v-for="point in item.points" :key="point">{{ point }}</li></ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
const educationItems = [
        {
          title: "Mastère Big Data & IA",
          date: "2026 - 2028",
          ecole: "Sup de Vinci Nantes",
          description: "Formation orientée data engineering, intelligence artificielle et exploitation des données à grande échelle.",
          points: [
            'Python et SQL',
            'ETL, data pipeline et cloud',
            'IA et machine learning',
            'Industrialisation des traitements'
          ]
        },
        {
          title: "Licence Concepteur Développeur d'Applications",
          date: "Octobre 2025 - Septembre 2026 (Alternance)",
          ecole: "Dawan Nantes",
          description: "Formation diplômante axée sur la conception et le développement d'applications web, l'architecture logicielle, les bonnes pratiques et la gestion de projet.",
          points: [
            'Architecture web et mobile',
            'Frameworks modernes (Vue, React)',
            'Méthodes de gestion de projet',
            'Bases de données et API'
          ]
        },
        {
          title: "Formation développeur web Front-End POE",
          date: "Avril 2025 - Juillet 2025",
          ecole: "Dawan Nantes",
          description: "Apprentissage intensif des langages et frameworks à travers la pratique et la réalisation de projets concrets.",
          points: ['HTML, CSS, JavaScript, PHP', 'Vue.js, React.js, Symfony', 'Projets personnels et pratiques']
        },
        {
          title: "BTS SIO option SLAM",
          date: "2021 - 2024",
          ecole: "ESUPEC Cholet",
          description: "Études en initial avec spécialisation en développement d'applications et gestion de bases de données.",
          points: ['Développement full-stack', 'Bases de données', "Travail d'équipe"]
        }
      ];

const experienceItems = [
        {
          title: "Technicien Helpdesk - Intérim",
          date: "2026",
          company: "Helpline - Nantes",
          description: "Mission d'intérim en support utilisateur et assistance informatique, avec prise en charge des incidents et suivi des demandes.",
          points: [
            "Prise en charge des tickets utilisateurs",
            "Diagnostic et résolution de niveau 1",
            "Support à distance et suivi des incidents",
            "Escalade vers les équipes concernées si nécessaire"
          ]
        },
        {
          title: "Développeur Fullstack en alternance",
          date: "2025 - 2026",
          company: "DAWAN - Nantes",
          description: "Participation au développement et à l'amélioration d'un projet interne autour d'Angular, d'API et de Spring Boot.",
          points: ["Débogage et correction d'erreurs", 'Développement de nouvelles fonctionnalités', 'Amélioration du site et mise en place du RGPD', "Réunions d'équipe quotidiennes"]
        },
        {
          title: "Développeur d'applications - Stage",
          date: "Mai - Juin 2023 / Janvier - Février 2024",
          company: "A3Multimedia - Cholet",
          description: "Développement d'une application de gestion des stocks Desktop / Mobile avec WinDev et WinDev Mobile.",
          points: ['Développement WinDev et WinDev Mobile', 'Scan produit sur mobile', "Refonte UX/UI", "Intégration de modules IA internes"]
        },
        {
          title: "Jobs étudiants",
          date: "2022 - 2024",
          company: "Lidl puis Leclerc",
          description: "Expériences professionnelles complémentaires en grande distribution.",
          points: ['Autonomie et adaptabilité', 'Travail en équipe', 'Gestion du relationnel client']
        }
      ];

export default {
  name: 'TimelineSection',
  data() {
    return { educationItems, experienceItems };
  }
};
</script>
