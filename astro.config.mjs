// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';
import typographie from './typographie.mjs';

// Le site est statique (pages pré-construites) ; seul l'espace d'administration /keystatic tourne sur le serveur Vercel.
// Adresse publique du site, pour les liens canoniques, le plan du site et les aperçus de partage.
// Fixée ici, et non lue dans VERCEL_PROJECT_PRODUCTION_URL : Vercel peut y renvoyer un autre domaine rattaché au projet.
const adresse = 'https://www.cabinetpamojah.pro';

export default defineConfig({
  site: adresse,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Navigation fluide : les pages des liens visibles à l'écran se préchargent en arrière-plan
  // (le survol n'existe pas sur téléphone) ; rien n'est préchargé en économie de données ou connexion lente.
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  integrations: [react(), keystatic(), typographie()],
  adapter: vercel({ webAnalytics: { enabled: false } }),
});
