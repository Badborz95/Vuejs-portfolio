<template>
  <section id="about" class="section">
    <div class="container split">
      <h2 class="section-title">À propos</h2>
      <div>
        <p>
          Développeur web passionné, actuellement en <strong>Mastère Big Data &amp; IA chez Sup de Vinci Nantes</strong>.
          J’aime concevoir des interfaces claires, des expériences fluides et des applications robustes,
          tout en développant mes compétences autour de la donnée et de l’intelligence artificielle.
        </p>
        <p>
          J’ai travaillé avec Vue.js, React.js, Angular, Symfony, JavaScript, TypeScript, Java, Spring Boot et des API REST.
          J’utilise aussi Python et SQL pour relier le développement web aux besoins data et aux cas d’usage IA.
        </p>
        <dl class="liste">
          <div v-for="row in rows" :key="row.label">
            <dt>{{ row.label }}</dt>
            <dd>{{ row.value }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutSection',
  data() {
    return {
      rows: [
        { label: 'Web', value: 'Vue.js, React.js, Angular, Symfony, TypeScript, JavaScript, HTML / CSS, Bootstrap, Tailwind CSS, Git' },
        { label: 'Backend', value: 'Java, Spring Boot, API REST, PHP, Node.js' },
        { label: 'Data', value: 'Python, SQL, Big Data, IA, Machine Learning, ETL' },
        { label: 'Méthodes', value: "Agile, Scrum, autonomie, esprit d'équipe, curiosité, rigueur, adaptabilité" },
        { label: 'Langues', value: 'Français, anglais, russe, polonais' },
        { label: 'Recherche', value: 'Une alternance en France entière, en priorité en Pays de la Loire, Nouvelle-Aquitaine et Rhône-Alpes' }
      ]
    };
  }
};
</script>
