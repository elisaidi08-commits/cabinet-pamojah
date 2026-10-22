# Vidéos et appels à l'action de la section Organisations — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal :** quatre vidéos ultra réalistes (escalier, atelier, consultation, fenêtre) dans la section Organisations, deux bandeaux vidéo d'appel à l'action, le libellé « Échanger sur votre projet » et le lien de la brochure.

**Architecture :**
- Un composant `VideoAmbiance.astro` porte la photo, la vidéo (chargée après un geste, quand le bloc approche de l'écran) et son script, pour toutes les vidéos.
- `Organisations.astro` l'utilise en haut de page, dans deux nouveaux bandeaux et dans le Leadership Lab.
- Les textes nouveaux vivent dans `organisations.json` (Keystatic).

**Tech Stack :** OpenArt MCP (Nano Banana Pro pour les images, Kling 3 Omni pour les vidéos), ffmpeg, Astro 7, Keystatic.

**Spec :** `docs/superpowers/specs/2026-10-22-videos-et-cta-organisations-design.md`

**Règle de session :** pas de commit ni d'envoi sans accord explicite de Sady. Vérification par construction et dans le navigateur.

---

## Carte des fichiers

| Fichier | Rôle |
|---|---|
| `03_ASSETS_VISUELS/organisations-b2b-b2g/` | Images et vidéos brutes générées (variantes comprises) |
| `public/film/org-{escalier,atelier,consultation,lab}{,-tel}.mp4` (créer) | Vidéos du site, boucle sans saut |
| `src/assets/images/cabinet/hp-org-atelier.jpg`, `hp-org-consultation.jpg` (créer) | Affiches des deux scènes |
| `src/components/VideoAmbiance.astro` (créer) | Photo + vidéo + script de chargement |
| `src/components/Organisations.astro` (modifier) | Haut de page vidéo, bandeaux, Leadership Lab, brochure |
| `src/contenu/organisations.json`, `keystatic.config.tsx` (modifier) | `contact.bouton`, `contact.brochure`, `bandeaux` |
| `public/brochure-executive-leadership-health.pdf` (créer) | La brochure, copie du PDF de `01_SOURCES` |

---

### Task 1 : Générer les images des deux scènes

- [ ] **Step 1 : envoyer les références.** Envoyer `hp-salon-atelier.jpg` (`openart_upload_sign` puis PUT `curl --data-binary`, puis `openart_upload_metadata_get`). Réutiliser `hp-salon.jpg`, déjà envoyée (id `oHBBBKOJTuTPGFXW09Pg`).
- [ ] **Step 2 : l'atelier.** Nano Banana Pro `image2image`, 16:9, 2K, 2 images. Références : salon atelier et salon. Consigne :
  - sept dirigeantes (majoritairement noires et afro-descendantes), en tailleurs ivoire, camel, noir et sable, assises en cercle dans les fauteuils bouclés autour de la table de marbre ;
  - l'une parle, les autres écoutent ; une animatrice de dos au premier plan ;
  - style documentaire ultra réaliste, personne ne regarde l'objectif, sans texte.
- [ ] **Step 3 : la consultation.** Même modèle, 16:9, 2K, 2 images. Référence : le salon. Consigne :
  - deux femmes noires face à face dans les fauteuils, près de la fenêtre, tasses sur une petite table de marbre ;
  - au premier plan à droite, l'écoutante de dos ou de profil, visage presque caché ;
  - en face, une dirigeante en blazer camel qui parle ;
  - espace libre à gauche pour le texte.
- [ ] **Step 4 :** télécharger les quatre images dans `03_ASSETS_VISUELS/organisations-b2b-b2g/`.
  - Choisir la meilleure de chaque scène : réalisme des mains et des visages, pas de doublon de personnes.
  - L'exporter en JPEG 2000 px, qualité 84 : `src/assets/images/cabinet/hp-org-atelier.jpg` et `hp-org-consultation.jpg`.

### Task 2 : Générer les quatre vidéos

- [ ] **Step 1 : envoyer les images de départ.** `hp-escalier.jpg`, `hp-fenetre-blazer.jpg`, `hp-org-atelier.jpg`, `hp-org-consultation.jpg`.
- [ ] **Step 2 : lancer les quatre générations.** Kling 3 Omni `image2video`, `resolution: "pro"`, `duration: 8`, `generateSound: false`, 1 vidéo chacune, au plus 3 en parallèle (limite OpenArt). Consignes :
  - **escalier** : lente montée de caméra le long de l'escalier vers la fenêtre cintrée ; suspensions de laiton immobiles ; aucune personne ;
  - **fenêtre** : rideaux de lin qui ondulent ; la femme immobile, qui respire et tourne à peine la tête, visage caché ; caméra fixe, très léger avancé ;
  - **atelier** : gestes naturels (celle qui parle, les autres qui hochent la tête, prise de notes, une gorgée d'eau) ; très lente dérive latérale ; personne ne regarde l'objectif ;
  - **consultation** : la dirigeante parle avec de petits gestes, l'écoutante hoche la tête ; très lent avancé.
- [ ] **Step 3 :** télécharger les quatre MP4 bruts dans `03_ASSETS_VISUELS/organisations-b2b-b2g/` et les regarder (planche d'images toutes les 2 s). Regénérer au plus une fois une vidéo défectueuse (mains, visages, objets qui se déforment). Budget total plafonné à 2 000 crédits.

### Task 3 : Encoder les vidéos du site

- [ ] **Step 1 : boucle sans saut, ordinateur** (pour chaque `<nom>`). La dernière seconde se fond sur la première : la vidéo dure 7 s et repart sans saut.

```bash
SRC="03_ASSETS_VISUELS/organisations-b2b-b2g/<nom>.mp4"
B="[0:v]fps=24,split[a][b];[a]trim=1:8,setpts=PTS-STARTPTS[corps];[b]trim=0:1,setpts=PTS-STARTPTS[debut];[corps][debut]xfade=transition=fade:duration=1:offset=6,scale=1920:-2,setsar=1,format=yuv420p[v]"
ffmpeg -y -i "$SRC" -filter_complex "$B" -map "[v]" -c:v libx264 -preset slow -crf 26 -g 48 -movflags +faststart -an "10_SITE/public/film/org-<nom>.mp4"
```

- [ ] **Step 2 : téléphone** (recadrage 9:16 centré, sauf l'escalier, décalé à droite, `x=iw*0.42`) :

```bash
B="[0:v]fps=24,split[a][b];[a]trim=1:8,setpts=PTS-STARTPTS[corps];[b]trim=0:1,setpts=PTS-STARTPTS[debut];[corps][debut]xfade=transition=fade:duration=1:offset=6,crop=ih*9/16:ih:(iw-ih*9/16)/2:0,scale=540:960,setsar=1,format=yuv420p[v]"
ffmpeg -y -i "$SRC" -filter_complex "$B" -map "[v]" -c:v libx264 -preset slow -crf 28 -g 48 -movflags +faststart -an "10_SITE/public/film/org-<nom>-tel.mp4"
```

- [ ] **Step 3 : vérifier les poids.**

Run: `ls -la 10_SITE/public/film/org-*`
Expected : versions ordinateur ≤ 4 Mo, téléphone ≤ 2 Mo. Sinon, monter le `crf` de 2 et recommencer.

### Task 4 : Contenus et brochure

- [ ] **Step 1 :** `organisations.json`.
  - `contact.bouton` → `"Échanger sur votre projet"`.
  - Ajouter `contact.brochure` : `"Télécharger la brochure (PDF, 4 Mo)"`.
  - Ajouter le bloc :

```json
  "bandeaux": {
    "atelier": "Un parcours collectif conçu pour votre organisation : six ateliers, et d’autres thématiques possibles.",
    "consultation": "Chaque dispositif commence par une compréhension de votre contexte et de vos enjeux."
  },
```

- [ ] **Step 2 :** Keystatic, singleton `organisations`.
  - Dans `contact`, ajouter `brochure: ligne('Libellé du lien de la brochure')`.
  - Après `parcours`, ajouter :

```tsx
        bandeaux: fields.object(
          { atelier: texte('Bandeau vidéo après les ateliers'), consultation: texte('Bandeau vidéo après les engagements') },
          { label: 'Les bandeaux vidéo (phrase au-dessus du bouton)' },
        ),
```

- [ ] **Step 3 :** `cp "01_SOURCES/brochure-b2b-b2g-executive-leadership-health-2026-10-15.pdf" "10_SITE/public/brochure-executive-leadership-health.pdf"`

### Task 5 : Le composant VideoAmbiance

- [ ] **Step 1 : créer `src/components/VideoAmbiance.astro`**

```astro
---
// Une photo qui s'anime : la vidéo se fond dessus quand son bloc approche de l'écran, après le premier geste
// de la visiteuse (comme les vidéos d'ambiance des programmes), et se met en pause hors de l'écran.
// Jamais en mouvement réduit, en économie de données ni en 2G/3G ; si la lecture est refusée, la photo reste.
// Un bloc masqué (parcours de l'autre profil, data-pour) n'approche jamais de l'écran : rien n'est chargé.
import type { ImageMetadata } from 'astro';
import Photo from './Photo.astro';
import { empreinte } from '../data/fichiers';

interface Props {
  image: ImageMetadata;
  video: string;         // chemin dans public/, ex. /film/org-escalier.mp4
  videoTel?: string;     // version verticale pour téléphone
  alt?: string;
  position?: string;     // cadrage (object-position), le même pour la photo et la vidéo
  eager?: boolean;       // haut de page : la photo se charge tout de suite
}
const { image, video, videoTel, alt = '', position = '50% 50%', eager = false } = Astro.props;
---
<div class="ambiance" data-video-ambiance data-video={empreinte(video)} data-video-tel={videoTel && empreinte(videoTel)} style={`--cadrage: ${position}`}>
  <Photo
    src={image}
    alt={alt}
    widths={[768, 1280, 1920, 2400]}
    sizes="100vw"
    class="ambiance__image"
    loading={eager ? 'eager' : 'lazy'}
    fetchpriority={eager ? 'high' : undefined}
  />
  <video class="ambiance__video" muted loop playsinline preload="none" aria-hidden="true"></video>
</div>

<style>
  .ambiance { position: absolute; inset: 0; overflow: hidden; }
  .ambiance :global(.ambiance__image),
  .ambiance__video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: var(--cadrage); }
  .ambiance__video { opacity: 0; transition: opacity 900ms var(--courbe); }
  .ambiance__video.est-visible { opacity: 1; }
</style>

<script>
  const blocs = [...document.querySelectorAll<HTMLElement>('[data-video-ambiance]')];
  const connexion = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const permise =
    !matchMedia('(prefers-reduced-motion: reduce)').matches &&
    !(connexion?.saveData || /(^|-)(2g|3g)$/.test(connexion?.effectiveType ?? ''));

  if (blocs.length && permise) {
    const vertical = matchMedia('(max-width: 860px) and (orientation: portrait)').matches;
    const proches = new Set<HTMLElement>();
    let geste = false;

    const lancer = (bloc: HTMLElement) => {
      const video = bloc.querySelector<HTMLVideoElement>('video');
      if (!video) return;
      if (!video.getAttribute('src')) {
        const source = (vertical && bloc.dataset.videoTel) || bloc.dataset.video;
        if (!source) return;
        video.addEventListener('playing', () => video.classList.add('est-visible'), { once: true });
        video.src = source;
      }
      video.play().catch(() => {});   // refusée (économie d'énergie) : la photo reste, sans bruit
    };

    const guet = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          const bloc = e.target as HTMLElement;
          if (e.isIntersecting) {
            proches.add(bloc);
            if (geste) lancer(bloc);
          } else {
            proches.delete(bloc);
            bloc.querySelector('video')?.pause();
          }
        }
      },
      { rootMargin: '200px 0px' },
    );
    blocs.forEach((b) => guet.observe(b));

    const auPremierGeste = () => {
      if (geste) return;
      geste = true;
      proches.forEach(lancer);
    };
    for (const g of ['scroll', 'touchstart', 'pointerdown', 'keydown'] as const) {
      window.addEventListener(g, auPremierGeste, { once: true, passive: true });
    }
  }
</script>
```

### Task 6 : Organisations.astro

- [ ] **Step 1 : imports.**
  - Ajouter `import VideoAmbiance from './VideoAmbiance.astro';`, plus les affiches `atelierScene` (`hp-org-atelier.jpg`) et `consultationScene` (`hp-org-consultation.jpg`).
  - Constante : `const brochure = '/brochure-executive-leadership-health.pdf';`
- [ ] **Step 2 : haut de page vidéo, dans les deux modes.**
  - Remplacer l'ouverture de section, la `Photo` et le voile par :

```astro
  <section class="entree fond-noir">
    <VideoAmbiance image={escalier} video="/film/org-escalier.mp4" videoTel="/film/org-escalier-tel.mp4" position="60% 50%" eager={!accueil} />
    <div class="entree__voile" aria-hidden="true"></div>
```

  - Dans les styles :
    - `.entree--photo { min-height … }` devient la règle `.entree { … min-height: min(92vh, 900px); }` ;
    - `.entree--photo .surtitre` devient `.entree .surtitre` (ivoire, sur la vidéo).
  - Supprimer la règle `:global(.entree__image)` : le composant la remplace.
  - Après `.actions`, ajouter le lien de la brochure :

```astro
      <p class="brochure"><a class="lien" href={brochure} download>{o.contact.brochure}</a></p>
```

- [ ] **Step 3 : bandeau vidéo 1**, juste après la section `#parcours` :

```astro
  <section class="bandeau" aria-labelledby="bandeau-atelier">
    <VideoAmbiance image={atelierScene} video="/film/org-atelier.mp4" videoTel="/film/org-atelier-tel.mp4" />
    <div class="bandeau__voile" aria-hidden="true"></div>
    <div class="conteneur centre bandeau__texte">
      <h2 class="bandeau__phrase" id="bandeau-atelier">{o.bandeaux.atelier}</h2>
      <div class="bandeau__actions">
        <a class="bouton bouton--grand" href={contact}>{o.contact.bouton}<span class="visually-hidden"> par email</span></a>
        <a class="lien" href={brochure} download>{o.contact.brochure}</a>
      </div>
    </div>
  </section>
```

- [ ] **Step 4 : bandeau vidéo 2**, juste après la section `#engagements`. Même structure, avec `consultationScene`, `org-consultation(-tel).mp4`, `id="bandeau-consultation"`, `{o.bandeaux.consultation}` et `position="35% 50%"`.
- [ ] **Step 5 : Leadership Lab.**
  - La `Photo` du lab devient `<VideoAmbiance image={fenetre} video="/film/org-lab.mp4" videoTel="/film/org-lab-tel.mp4" position="70% 50%" />`.
  - Le bouton passe de `bouton bouton--contour` à `bouton`.
  - Supprimer la règle `:global(.lab__image)`.
- [ ] **Step 6 : fin de page.** Sous le bouton du contact :

```astro
      <p class="contact__email"><a class="lien" href={brochure} download>{o.contact.brochure}</a></p>
```

- [ ] **Step 7 : styles des bandeaux et de la brochure.**

```css
  .brochure { margin-top: var(--e-4); }
  /* Bandeaux vidéo : une phrase, le bouton doré, la brochure. Voile plein : le texte reste lisible sur toute la vidéo. */
  .bandeau { position: relative; overflow: hidden; color: var(--ivoire); padding-block: calc(var(--section) * 1.1); }
  .bandeau__voile { position: absolute; inset: 0; background: rgba(13, 13, 13, 0.62); }
  .bandeau__texte { position: relative; max-width: 52rem; }
  .bandeau__phrase { font-size: clamp(30px, 2.2vw + 18px, 50px); font-style: italic; line-height: 1.2; text-wrap: balance; }
  .bandeau__actions { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: var(--e-4) var(--e-6); margin-top: var(--e-7); }
  .bandeau .lien { color: var(--ivoire); }
  .bouton--grand { min-height: 60px; padding: 18px 38px; font-size: 15px; }
```

- [ ] **Step 8 : construire.**

Run: `npm run build 2>&1 | grep -iE "error|Complete!" && grep -c "data-video-ambiance" dist/client/organisations/index.html`
Expected : `Complete!`. Le HTML tient sur une ligne : vérifier plutôt `grep -o "data-video-ambiance" dist/client/organisations/index.html | wc -l` → `4`.

### Task 7 : Vérifications

- [ ] 1440 px et 390 px, `/organisations/` et accueil en profil organisation :
  - les photos s'affichent ;
  - après un défilement, les vidéos proches se chargent et se fondent ;
  - hors de l'écran, `video.paused === true` ;
  - en mouvement réduit, aucune requête `org-*.mp4` (`performance.getEntriesByType('resource')`).
- [ ] Contrastes mesurés sur les bandeaux et le haut de page (texte masqué, capture, script de contraste) : ≥ 4,5:1 (petit texte) et ≥ 3:1 (phrase des bandeaux, grand texte).
- [ ] axe-core : 0 violation sur `/organisations/` et sur l'accueil en profil organisation.
- [ ] Mise à jour de `AVANCEMENT.md` (vidéos, crédits dépensés, brochure à remplacer) et `ADMIN.md` (bandeaux, libellé de la brochure).
