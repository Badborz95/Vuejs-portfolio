import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  server: {
    // Hôtes supplémentaires autorisés (prévisualisations distantes), fournis par
    // l'environnement : aucun nom d'hôte n'est codé en dur dans le dépôt.
    allowedHosts: (process.env.VITE_ALLOWED_HOSTS || '')
      .split(',')
      .map((host) => host.trim())
      .filter(Boolean)
  }
});
