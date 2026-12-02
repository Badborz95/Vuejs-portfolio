<template>
  <section id="projects" class="section section-alt">
    <div class="container split">
      <h2 class="section-title">Projets</h2>
      <div>
        <article v-for="project in projects" :key="project.id" :class="['projet', { pro: project.type === 'pro' }]">
          <img :src="project.image" :alt="'Capture de ' + project.title" loading="lazy">
          <div>
            <h3>{{ project.title }}</h3>
            <p class="projet-type"><span>{{ project.type === 'pro' ? 'Projet professionnel' : 'Projet personnel' }}</span></p>
            <p>{{ project.description }}</p>
            <p class="techs">{{ project.technologies.join(', ') }}</p>
            <p class="liens">
              <a v-if="project.githubLink" :href="project.githubLink" target="_blank" rel="noopener noreferrer">Code source</a>
              <a v-if="project.demoLink" :href="project.demoLink" target="_blank" rel="noopener noreferrer">Voir le site</a>
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
const projects = [
  {
    id: 1, type: "perso",
    title: "Portfolio HTML/CSS/JS",
    description: "Un portfolio personnel développé avec HTML, CSS et JavaScript, mettant en avant mes projets et compétences.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/img/project-portfolio.png",
    githubLink: "https://github.com/Badborz95/Portfolio-HTML-CSS-JS",
    demoLink: "https://super-dragon-cdcca5.netlify.app/"
  },
  {
    id: 2, type: "perso",
    title: "Site presse HTML/CSS",
    description: "Un site vitrine développé avec HTML et CSS, mettant en avant les actualités d'une presse en ligne.",
    technologies: ["HTML", "CSS"],
    image: "/img/project-site-presse.png",
    githubLink: "https://github.com/Badborz95/Site-presse",
    demoLink: "https://pressfly.netlify.app/"
  },
  {
    id: 3, type: "perso",
    title: "Site Librairie HTML/CSS/JS",
    description: "Un site de librairie en ligne permettant aux utilisateurs de parcourir et acheter des livres.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/img/Livre-Ouvert.png",
    githubLink: "https://github.com/Badborz95/site-livres",
    demoLink: "https://bookyclub.netlify.app/"
  },
  {
    id: 4, type: "pro",
    title: "InstantGeek - Vente de jeux vidéo VueJS",
    description: "Un site e-commerce développé avec Vue.js, permettant de vendre des jeux vidéo en ligne. Réalisé en groupe durant la POE.",
    technologies: ["Vue.js", "Vue Router", "Vuex", "Firebase", "Bootstrap", "Pinia"],
    image: "/img/project-instantgeek.png",
    githubLink: "https://github.com/Badborz95/projet-groupe",
    demoLink: "https://instantgeek.netlify.app/"
  },
  {
    id: 5, type: "perso",
    title: "GemuStore - Vente de jeux vidéo",
    description: "Un site de ventes de jeux vidéo développé durant la POE avec HTML, CSS et JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: "/img/Gemu-Store.png",
    githubLink: "https://github.com/Badborz95/Gemustore",
    demoLink: "https://gemustory.netlify.app/"
  },
  {
    id: 6, type: "perso",
    title: "Knight's Quest - Jeu GODOT",
    description: "Un jeu d'aventure développé avec le moteur Godot, où le joueur incarne un chevalier en quête de sauver son royaume.",
    technologies: ["Godot", "GDScript"],
    image: "/img/Knight.png",
    githubLink: "https://github.com/Badborz95/Godot-projet",
    demoLink: "https://badborz95.itch.io/knights-story"
  },
  {
    id: 7, type: "pro",
    title: "DawanSkills - Plateforme de formation",
    description: "Plateforme de formation en ligne développée en alternance chez Dawan. Développement de fonctionnalités, correction de bugs, amélioration UI et mise en conformité RGPD.",
    technologies: ["Angular", "Spring Boot", "Java", "MariaDB", "Bootstrap", "TypeScript", "Git", "SQL"],
    image: "/img/DawanSkills.png",
    demoLink: "https://skills.dawan.fr/#/"
  },
  {
    id: 8, type: "perso",
    title: "Doc Search AI - Recherche documentaire avec IA",
    description: "Un projet personnel utilisant l'intelligence artificielle pour effectuer des recherches documentaires avancées, permettant aux utilisateurs de trouver rapidement des informations pertinentes.",
    technologies: ["Python", "Flask", "OLLAMA API", "Bootstrap", "LLM Local"],
    image: "/img/DocSearchAI.png",
    githubLink: "https://github.com/Badborz95/DocSearch-AI"
  }
];

export default {
  name: 'ProjectsSection',
  data() {
    return { projects };
  }
};
</script>
