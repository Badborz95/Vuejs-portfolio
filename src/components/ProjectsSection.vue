<template>
  <section id="projets" class="section section--alt">
    <div class="container">
      <div class="section__head">
        <p class="section__label">02 — Projets</p>
        <h2 class="section__title">Ce que j’ai construit</h2>
        <p class="section__intro">
          Des applications en entreprise, des projets d’équipe et des expérimentations
          personnelles. Chaque projet est en ligne ou son code est disponible.
        </p>
      </div>

      <div class="filters" role="group" aria-label="Filtrer les projets">
        <button
          v-for="filter in filters"
          :key="filter.id"
          type="button"
          class="filter"
          :class="{ 'is-active': activeFilter === filter.id }"
          :aria-pressed="(activeFilter === filter.id).toString()"
          @click="activeFilter = filter.id"
        >
          {{ filter.label }} <span aria-hidden="true">{{ filter.count }}</span>
        </button>
      </div>

      <div class="projects">
        <article v-for="project in filteredProjects" :key="project.id" class="project">
          <div class="project__media">
            <picture>
              <source :srcset="project.image.replace(/\.(png|jpe?g)$/i, '.webp')" type="image/webp">
              <img
                :src="project.image"
                :alt="'Capture d’écran du projet ' + project.title"
                loading="lazy"
                decoding="async"
              >
            </picture>
            <span class="project__pill" :class="{ 'is-pro': project.type === 'pro' }">
              {{ project.type === 'pro' ? 'Professionnel' : 'Personnel' }}
            </span>
          </div>

          <div class="project__body">
            <h3 class="project__title">{{ project.title }}</h3>
            <p class="project__desc">{{ project.description }}</p>

            <ul class="chips" aria-label="Technologies utilisées">
              <li v-for="tech in project.technologies" :key="tech" class="chip">{{ tech }}</li>
            </ul>

            <div class="project__links">
              <a
                v-if="project.demoLink"
                class="link-arrow"
                :href="project.demoLink"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="'Voir le site de ' + project.title + ' (nouvel onglet)'"
              >
                Voir le site
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M14 5h5v5M19 5l-8 8M9 5H5v14h14v-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>
              <a
                v-if="project.githubLink"
                class="link-arrow link-arrow--muted"
                :href="project.githubLink"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="'Code source de ' + project.title + ' (nouvel onglet)'"
              >
                Code source
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M14 5h5v5M19 5l-8 8M9 5H5v14h14v-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
const projects = [
  {
    id: 7, type: "pro",
    title: "DawanSkills — Plateforme de formation",
    description: "Plateforme de formation en ligne développée en alternance chez Dawan : fonctionnalités, corrections de bugs, amélioration UI et mise en conformité RGPD.",
    technologies: ["Angular", "Spring Boot", "Java", "MariaDB", "Bootstrap", "TypeScript", "Git", "SQL"],
    image: "/img/DawanSkills.png",
    demoLink: "https://skills.dawan.fr/#/"
  },
  {
    id: 4, type: "pro",
    title: "InstantGeek — E-commerce de jeux vidéo",
    description: "Site e-commerce développé en groupe avec Vue.js, du catalogue au panier, dans le cadre de la POE.",
    technologies: ["Vue.js", "Vue Router", "Vuex", "Firebase", "Bootstrap", "Pinia"],
    image: "/img/project-instantgeek.png",
    githubLink: "https://github.com/Badborz95/projet-groupe",
    demoLink: "https://instantgeek.netlify.app/"
  },
  {
    id: 8, type: "perso",
    title: "Doc Search AI — Recherche documentaire",
    description: "Application qui interroge des documents avec un modèle de langage exécuté en local, pour retrouver rapidement l’information utile.",
    technologies: ["Python", "Flask", "OLLAMA API", "Bootstrap", "LLM local"],
    image: "/img/DocSearchAI.png",
    githubLink: "https://github.com/Badborz95/DocSearch-AI"
  },
  {
    id: 1, type: "perso",
    title: "Portfolio HTML / CSS / JS",
    description: "Portfolio personnel développé sans framework, pour travailler les bases du responsive et de l’accessibilité.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/img/project-portfolio.png",
    githubLink: "https://github.com/Badborz95/Portfolio-HTML-CSS-JS",
    demoLink: "https://super-dragon-cdcca5.netlify.app/"
  },
  {
    id: 3, type: "perso",
    title: "Livre Ouvert — Librairie en ligne",
    description: "Site de librairie permettant de parcourir un catalogue et de préparer une commande.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/img/Livre-Ouvert.png",
    githubLink: "https://github.com/Badborz95/site-livres",
    demoLink: "https://bookyclub.netlify.app/"
  },
  {
    id: 2, type: "perso",
    title: "Site de presse — Vitrine",
    description: "Site vitrine d’actualités en ligne, réalisé en HTML et CSS avec une mise en page éditoriale.",
    technologies: ["HTML", "CSS"],
    image: "/img/project-site-presse.png",
    githubLink: "https://github.com/Badborz95/Site-presse",
    demoLink: "https://pressfly.netlify.app/"
  },
  {
    id: 5, type: "perso",
    title: "GemuStore — Vente de jeux vidéo",
    description: "Boutique de jeux vidéo développée durant la POE avec HTML, CSS et JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/img/Gemu-Store.png",
    githubLink: "https://github.com/Badborz95/Gemustore",
    demoLink: "https://gemustory.netlify.app/"
  },
  {
    id: 6, type: "perso",
    title: "Knight’s Quest — Jeu Godot",
    description: "Jeu d’aventure où le joueur incarne un chevalier en quête de sauver son royaume.",
    technologies: ["Godot", "GDScript"],
    image: "/img/Knight.png",
    githubLink: "https://github.com/Badborz95/Godot-projet",
    demoLink: "https://badborz95.itch.io/knights-story"
  }
];

export default {
  name: 'ProjectsSection',
  data() {
    return {
      projects,
      activeFilter: 'all'
    };
  },
  computed: {
    filters() {
      const count = (type) =>
        type === 'all' ? this.projects.length : this.projects.filter((p) => p.type === type).length;

      return [
        { id: 'all', label: 'Tous', count: count('all') },
        { id: 'pro', label: 'Professionnels', count: count('pro') },
        { id: 'perso', label: 'Personnels', count: count('perso') }
      ];
    },
    filteredProjects() {
      return this.activeFilter === 'all'
        ? this.projects
        : this.projects.filter((project) => project.type === this.activeFilter);
    }
  }
};
</script>
