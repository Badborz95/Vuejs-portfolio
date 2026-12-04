# Portfolio — Turpal Djabrailov

Portfolio personnel en **Vue 3 + Vite**, déployé sur **Netlify**.
Il présente le parcours, les projets et les compétences de Turpal Djabrailov,
développeur web en Mastère Big Data & IA, à la recherche d'une alternance.

## Développement

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build de production

```bash
npm run build    # génère dist/
npm run preview  # vérifie le build localement
```

## Déploiement Netlify

Le fichier `netlify.toml` contient déjà toute la configuration : commande de build,
dossier publié, version de Node, redirections, en-têtes de cache et de sécurité.

**Via l'interface Netlify**

1. *Add new site* → *Import an existing project* → GitHub → `Badborz95/Vuejs-portfolio`.
2. Laisser les valeurs détectées (`npm run build`, dossier `dist`) : elles viennent de `netlify.toml`.
3. *Deploy site*.

**Via la CLI**

```bash
npx netlify-cli login
npx netlify-cli link      # associe le dossier au site
npx netlify-cli deploy --build --prod
```

Aucune variable d'environnement n'est nécessaire. Le compteur de visites s'appuie sur
**Netlify Blobs**, activé automatiquement sur Netlify ; en local (`npm run dev`) le
compteur est simplement masqué.

## Structure

```
index.html                  métadonnées SEO / Open Graph / JSON-LD
netlify.toml                build, redirections SPA, en-têtes
netlify/functions/visitors.mjs   compteur de visites (Netlify Blobs)
public/img/                 images du site (PNG + équivalents WebP)
public/doc/                 CV en PDF
src/assets/main.css         styles et variables de thème
src/components/             sections du portfolio
```

## Mettre à jour le contenu

- **Textes, projets, parcours** : `src/components/` (`ProjectsSection.vue`,
  `TimelineSection.vue`, `AboutSection.vue`, `ContactSection.vue`).
- **Images** : déposer les fichiers dans `public/img/`. Pour garder le site rapide,
  redimensionner à **900 px de large maximum** et fournir un `.webp` du même nom
  (le composant `ProjectsSection.vue` le sert automatiquement aux navigateurs compatibles).
- **CV** : remplacer les PDF dans `public/doc/` en conservant les noms de fichiers.
- **Partage social** : `public/img/og-image.jpg` (1200 × 630). Une fois le domaine
  définitif connu, passer `og:image` et `twitter:image` en URL absolue dans `index.html`.
