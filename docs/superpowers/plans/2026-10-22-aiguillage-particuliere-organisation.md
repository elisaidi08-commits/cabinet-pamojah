# Aiguillage « Une particulière / Une organisation » — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal :** poser « Vous êtes… Une particulière / Une organisation » sur la première image du film, et faire suivre ce choix au film, à l'accueil, à l'en-tête et au menu.

**Architecture :**
- Le profil vit dans `sessionStorage` (`pamojah-profil`) et sur `<html data-profil="organisation">` (absent = particulière).
- Deux règles CSS globales masquent les éléments `data-pour` qui ne correspondent pas au profil.
- Un script global (Base) gère tous les liens `data-choisir-profil`. Le film écoute l'évènement `pamojah:profil` pour avancer jusqu'à « Bienvenue ».
- La page Organisations devient un composant réutilisé sous le film.

**Tech Stack :** Astro 7 (pages statiques), TypeScript dans les `<script>` Astro, Keystatic (JSON), CSS du site (`global.css`).

**Spec :** `docs/superpowers/specs/2026-10-22-aiguillage-particuliere-organisation-design.md`

**Règle de session :** pas de commit ni d'envoi sans l'accord explicite de Sady. Chaque tâche se termine par une construction (`npm run build`) au lieu d'un commit.

**Tests :** le site n'a pas de suite de tests. Chaque tâche est vérifiée sur le HTML construit (`dist/client/…`, commandes `grep` avec résultat attendu), puis dans le navigateur à la tâche 8.

---

## Carte des fichiers

| Fichier | Rôle |
|---|---|
| `src/contenu/organisations.json` (modifier) | Ajoute `aiguillage` (question, libellés, liens de changement) et `film` (quatre légendes B2B) |
| `keystatic.config.tsx` (modifier) | Les deux blocs, éditables |
| `src/data/organisations.ts` (créer) | Contenu B2B et lien email prérempli, construit une seule fois |
| `src/styles/global.css` (modifier) | Règles `data-pour` |
| `src/layouts/Base.astro` (modifier) | Profil appliqué dans le `<head>`, zone d'annonce, script des liens `data-choisir-profil` |
| `src/components/Organisations.astro` (créer) | Tout le contenu de la page Organisations, avec ou sans photo d'entrée |
| `src/pages/organisations.astro` (réécrire) | La page : `Base` + `Organisations` |
| `src/pages/index.astro` (modifier) | `#bienvenue` englobe les deux versions ; lien de changement dans le Parvis |
| `src/components/FilmEntree.astro` (modifier) | Question dans l'ouverture, légendes B2B, avancée vers « Bienvenue » |
| `src/components/Header.astro` (modifier) | Bouton de l'en-tête et du menu selon le profil |

---

### Task 1 : Contenus et données

**Files:**
- Modify: `src/contenu/organisations.json` (ajout de deux clés après `"devise"`)
- Create: `src/data/organisations.ts`
- Modify: `keystatic.config.tsx` (singleton `organisations`)

- [ ] **Step 1 : ajouter les deux blocs au JSON**, juste après la ligne `"devise": …,` :

```json
  "aiguillage": {
    "question": "Vous êtes…",
    "particuliere": "Une particulière",
    "organisation": "Une organisation",
    "versOrganisation": "Vous représentez une organisation ?",
    "versParticuliere": "Vous êtes une particulière ?"
  },
  "film": {
    "salon": {
      "surtitre": "Executive Leadership & Health",
      "nom": "Accompagnement individuel",
      "devise": "Consultations de souveraineté exécutive",
      "texte": "Des rencontres confidentielles sur le lieu de travail, pour aider les femmes en responsabilité à penser plus clairement, décider avec plus de justesse et exercer leur leadership sans s’abandonner elles-mêmes.",
      "acces": "Confidentialité · Personnalisation · Exigence"
    },
    "reunion": {
      "surtitre": "Executive Leadership & Health",
      "nom": "Parcours collectif",
      "devise": "Six ateliers signature",
      "texte": "Des ateliers de sensibilisation pour faire évoluer les pratiques et détecter les risques : les actions de prévention doivent dépasser la seule responsabilisation des femmes.",
      "acces": "Dans vos locaux, en séminaire ou à distance"
    },
    "executif": {
      "surtitre": "Executive Leadership & Health",
      "nom": "Audit stratégique",
      "devise": "Audit · Restitution · Feuille de route",
      "texte": "Un audit de leadership, de santé organisationnelle et de conditions de performance, restitué à la direction avec une feuille de route à 6 ou 12 mois.",
      "acces": "Restitutions anonymisées, centrées sur les tendances collectives"
    },
    "accueil": {
      "surtitre": "Pour les entreprises et les institutions",
      "nom": "Executive Leadership & Health",
      "devise": "Audit · Accompagnement · Parcours collectif",
      "texte": "Un dispositif d’audit, d’accompagnement individuel et d’intervention collective pour soutenir les femmes en responsabilité dans des environnements exigeants.",
      "acces": "Pour aller plus loin : le Leadership Lab, 12 mois, 6 à 10 personnes"
    }
  },
```

- [ ] **Step 2 : créer `src/data/organisations.ts`**

```ts
// Le contenu B2B (page Organisations, film, en-tête) et l'email de prise de rendez-vous, construit une seule fois.
import o from '../contenu/organisations.json';
import { site } from './site';

export const organisations = o;

// Un email prérempli : l'organisation sait quoi écrire, Huguette reçoit d'emblée l'essentiel.
const corps = ['Organisation :', 'Votre fonction :', 'Votre enjeu :', 'Nombre de personnes concernées :', ''].join('\n');
export const rendezVousOrganisation = `mailto:${site.email}?subject=${encodeURIComponent(o.contact.objet)}&body=${encodeURIComponent(corps)}`;
```

- [ ] **Step 3 : Keystatic.** Dans `keystatic.config.tsx`, singleton `organisations`, après `devise: texte(…),`, ajouter :

```tsx
        aiguillage: fields.object(
          {
            question: ligne('Question', 'ex. « Vous êtes… »'),
            particuliere: ligne('Choix particulière'),
            organisation: ligne('Choix organisation'),
            versOrganisation: ligne('Lien vers le parcours organisation (haut de l’accueil)'),
            versParticuliere: ligne('Lien vers le parcours particulière (haut de la version organisation)'),
          },
          { label: 'La question d’entrée (première image du film)' },
        ),
        film: fields.object(
          {
            salon: legendeFilm('Le salon'),
            reunion: legendeFilm('La table de réunion'),
            executif: legendeFilm('Le bureau exécutif'),
            accueil: legendeFilm('Le bureau d’accueil (dernière pièce)'),
          },
          { label: 'Le film, parcours organisation (une légende par pièce)' },
        ),
```

et, avec les autres aides en tête du fichier (après `titreTexte`) :

```tsx
// Une légende du film : la pièce présente un service.
const legendeFilm = (piece: string) =>
  fields.object(
    { surtitre: ligne('Surtitre'), nom: ligne('Nom'), devise: ligne('Devise'), texte: texte('Texte'), acces: ligne('Ligne finale (en doré)') },
    { label: piece },
  );
```

- [ ] **Step 4 : construire**

Run: `npm run build 2>&1 | grep -iE "error|Complete!"`
Expected: `[build] Complete!`, sans erreur.

---

### Task 2 : Le profil dans tout le site (CSS + Base)

**Files:**
- Modify: `src/styles/global.css` (fin de la section « Mise en page »)
- Modify: `src/layouts/Base.astro` (`<head>` après le script `js` ; `<body>` ; script de fin)

- [ ] **Step 1 : règles globales.** Dans `global.css`, après `.grille { … }`, ajouter :

```css
/* Le profil de la visite (particulière par défaut, ou organisation) : posé sur <html> par Base.astro.
   Un élément data-pour n'est affiché que pour son profil. */
html[data-profil='organisation'] [data-pour='particuliere'],
html:not([data-profil='organisation']) [data-pour='organisation'] { display: none !important; }
```

- [ ] **Step 2 : profil appliqué avant l'affichage.** Dans `Base.astro`, juste après `<script is:inline>document.documentElement.classList.add('js');</script>` :

```html
    <!-- Le profil de la visite, appliqué avant l'affichage (pas de clignotement du bouton de l'en-tête).
         Arrivée directe sur la page Organisations sans choix préalable : profil organisation. -->
    <script is:inline>
      try {
        var profil = sessionStorage.getItem('pamojah-profil');
        if (!profil && location.pathname.indexOf('/organisations') === 0) sessionStorage.setItem('pamojah-profil', (profil = 'organisation'));
        if (profil === 'organisation') document.documentElement.dataset.profil = 'organisation';
      } catch (e) {}
    </script>
```

- [ ] **Step 3 : zone d'annonce.** Dans `<body>`, juste après `<a class="skip-link" …>` :

```html
    <p class="visually-hidden" aria-live="polite" data-annonce-profil></p>
```

- [ ] **Step 4 : les liens de choix.** Dans le `<script>` de fin de `Base.astro`, après le bloc des apparitions :

```ts
      // Le choix « Une particulière / Une organisation » : mémorisé pour la visite, appliqué à tout le site.
      // data-sur-place : le changement se fait sans quitter la page (film, haut de l'accueil) ; sinon le lien suit son adresse.
      const choixFait = () => {
        try { return Boolean(sessionStorage.getItem('pamojah-profil')); } catch { return false; }
      };
      const marquerChoix = () => {
        const profil = document.documentElement.dataset.profil === 'organisation' ? 'organisation' : 'particuliere';
        const fait = choixFait();
        document.querySelectorAll<HTMLElement>('[data-choisir-profil]').forEach((l) => {
          if (fait && l.dataset.choisirProfil === profil) l.setAttribute('aria-current', 'true');
          else l.removeAttribute('aria-current');
        });
      };
      document.addEventListener('click', (e) => {
        const lien = (e.target as Element | null)?.closest<HTMLElement>('[data-choisir-profil]');
        if (!lien) return;
        const profil = lien.dataset.choisirProfil === 'organisation' ? 'organisation' : 'particuliere';
        try { sessionStorage.setItem('pamojah-profil', profil); } catch {}
        if (profil === 'organisation') document.documentElement.dataset.profil = 'organisation';
        else delete document.documentElement.dataset.profil;
        marquerChoix();
        if (!lien.hasAttribute('data-sur-place')) return;
        e.preventDefault();
        const annonce = document.querySelector<HTMLElement>('[data-annonce-profil]');
        if (annonce) annonce.textContent = lien.dataset.annonce ?? '';
        // Le film peut prendre la suite (il avance jusqu'à « Bienvenue ») ; sinon on va au début de l'accueil.
        const suite = new CustomEvent('pamojah:profil', { cancelable: true, detail: { profil, lien } });
        if (document.dispatchEvent(suite)) {
          const cible = document.getElementById('bienvenue');
          const doux = !matchMedia('(prefers-reduced-motion: reduce)').matches;
          cible?.scrollIntoView({ behavior: doux ? 'smooth' : 'instant' });
          cible?.focus({ preventScroll: true });
        }
      });
      marquerChoix();
```

- [ ] **Step 5 : construire et vérifier**

Run: `npm run build 2>&1 | grep -iE "error|Complete!" && grep -o "pamojah-profil" dist/client/index.html | wc -l`
Expected: `Complete!` ; au moins `2` (script de tête + script de fin, ou script de fin regroupé dans un fichier `_astro` : alors `grep -rl pamojah-profil dist/client/_astro` renvoie un fichier).

---

### Task 3 : Le composant Organisations

**Files:**
- Create: `src/components/Organisations.astro` (contenu et styles repris de `src/pages/organisations.astro`)
- Rewrite: `src/pages/organisations.astro`

- [ ] **Step 1 : créer le composant.**
  - Copier dans `src/components/Organisations.astro` tout le corps de `src/pages/organisations.astro` (sections, de `<section class="entree …">` à la section `#contact`, et le bloc `<style>`), sans `<Base>`.
  - Remplacer l'en-tête frontmatter par :

```astro
---
// Le contenu de la page Organisations (B2B / B2G), réutilisé sous le film de l'accueil pour le profil « organisation ».
// accueil : entrée sur fond noir sans photo (le film vient de passer) et changement de parcours sur place.
// Textes : src/contenu/organisations.json (« Organisations (B2B / B2G) » dans l'administration).
import Titre from './Titre.astro';
import Photo from './Photo.astro';
import { site, citer } from '../data/site';
import { organisations as o, rendezVousOrganisation as contact } from '../data/organisations';
import escalier from '../assets/images/cabinet/hp-escalier.jpg';
import audit from '../assets/images/cabinet/hp-bureau-audit.jpg';
import mains from '../assets/images/cabinet/hp-mains-tasse.jpg';
import atelier from '../assets/images/cabinet/hp-salon-atelier.jpg';
import fenetre from '../assets/images/cabinet/hp-fenetre-blazer.jpg';

interface Props {
  accueil?: boolean;
}
const { accueil = false } = Astro.props;

// Une image par phase, dans l'ordre (la dernière phase, une liste, n'en a pas).
const imagesPhases = [
  { src: audit, ratio: '4 / 3', position: '50% 55%' },
  { src: mains, ratio: '4 / 5', position: '50% 60%' },
  { src: atelier, ratio: '4 / 3', position: '50% 60%' },
];
const nombres = ['une', 'deux', 'trois', 'quatre', 'cinq', 'six'];
const enLettres = (n: number) => nombres[n - 1] ?? String(n);
// « Une approche clinique » → « Clinique », pour le titre de la section.
// Espace insécable avant le point médian : il reste en fin de ligne, jamais en début.
const approchesCourtes = o.approches
  .map((a) => a.titre.replace(/^une approche\s+/i, ''))
  .map((t) => t.charAt(0).toUpperCase() + t.slice(1))
  .join(' · ');
---
```

- [ ] **Step 2 : l'entrée avec ou sans photo.** Dans le composant, remplacer l'ouverture de la première section et sa photo :

```astro
  <section class:list={['entree', 'fond-noir', { 'entree--photo': !accueil }]}>
    {!accueil && (
      <Photo
        src={escalier}
        alt="L’escalier de pierre de l’hôtel particulier, sa rampe de fer forgé et ses suspensions de laiton."
        widths={[768, 1280, 1920, 2400]}
        sizes="100vw"
        class="entree__image"
        loading="eager"
        fetchpriority="high"
      />
    )}
    {!accueil && <div class="entree__voile" aria-hidden="true"></div>}
```

et, à la fin de `.entree__texte`, après `<div class="actions">…</div>` :

```astro
      <p class="aiguillage">
        {accueil ? (
          <a class="lien" href="/" data-choisir-profil="particuliere" data-sur-place data-annonce="Parcours particulière : l’accueil présente les accompagnements.">{o.aiguillage.versParticuliere}</a>
        ) : (
          <a class="lien" href="/" data-choisir-profil="particuliere">{o.aiguillage.versParticuliere}</a>
        )}
      </p>
```

- [ ] **Step 3 : styles de l'entrée.** Dans le `<style>` du composant :

  1. Remplacer la règle `.entree { … min-height: min(92vh, 900px); … }` par :

```css
  .entree { position: relative; display: grid; align-items: end; overflow: hidden; }
  .entree--photo { min-height: min(92vh, 900px); }
```

  2. Remplacer `.entree .surtitre { color: var(--ivoire); }` par :

```css
  .entree--photo .surtitre { color: var(--ivoire); }
```

  3. Ajouter :

```css
  .aiguillage { margin-top: var(--e-6); }
```

- [ ] **Step 4 : réécrire la page**

```astro
---
// Organisations (B2B / B2G) : le dispositif Executive Leadership & Health, ses quatre phases et le Leadership Lab.
// Textes de la brochure du 15/10/2026 (01_SOURCES/brochure-b2b-b2g-executive-leadership-health-2026-10-15.pdf).
// Le contenu est un composant : il sert aussi sous le film de l'accueil pour le profil « organisation ».
import Base from '../layouts/Base.astro';
import Organisations from '../components/Organisations.astro';
---
<Base
  title="Organisations — Executive Leadership & Health"
  description="Executive Leadership & Health : audit, accompagnement individuel et ateliers pour faire du leadership féminin un levier de performance durable."
>
  <Organisations />
</Base>
```

- [ ] **Step 5 : construire et vérifier**

Run: `npm run build 2>&1 | grep -iE "error|Complete!" && grep -c "Un dispositif en quatre phases" dist/client/organisations/index.html`
Expected: `Complete!` puis `1`.

---

### Task 4 : L'accueil bascule

**Files:**
- Modify: `src/pages/index.astro`

- [ ] **Step 1 : imports.** Ajouter sous les imports existants :

```astro
import Organisations from '../components/Organisations.astro';
import { organisations } from '../data/organisations';
```

- [ ] **Step 2 : le conteneur.**
  - Remplacer `<section id="bienvenue" class="parvis fond-noir" tabindex="-1">` par :

```astro
  <!-- Sous le film, deux versions de l'accueil : particulière (par défaut) et organisation (data-pour). -->
  <div id="bienvenue" class="bienvenue" tabindex="-1">
  <div data-pour="particuliere">

  <!-- 1. Le Parvis : la phrase-miroir -->
  <section class="parvis fond-noir">
```

  - Puis, juste avant `</Base>` (après la section des questions fréquentes) :

```astro
  </div>
  <div data-pour="organisation">
    <Organisations accueil />
  </div>
  </div>
```

- [ ] **Step 3 : le lien de changement dans le Parvis.** Après `<div class="parvis__actions">…</div>` :

```astro
        <p class="parvis__aiguillage">
          <a class="lien" href="/organisations/" data-choisir-profil="organisation" data-sur-place data-annonce="Parcours organisation : l’accueil présente le dispositif pour les organisations.">{organisations.aiguillage.versOrganisation}</a>
        </p>
```

- [ ] **Step 4 : styles.** Remplacer `.parvis:focus { outline: none; }` par :

```css
  .bienvenue:focus { outline: none; }
  .parvis__aiguillage { margin-top: var(--e-6); }
```

- [ ] **Step 5 : construire et vérifier**

Run: `npm run build 2>&1 | grep -iE "error|Complete!" && grep -o 'data-pour="[a-z]*"' dist/client/index.html | sort | uniq -c`
Expected : `Complete!` puis une ligne `data-pour="organisation"` et une ligne `data-pour="particuliere"` (le nombre d'occurrences augmentera aux tâches 5 et 6).

---

### Task 5 : Le film

**Files:**
- Modify: `src/components/FilmEntree.astro`

- [ ] **Step 1 : import.** Après `import accueil from '../contenu/accueil.json';` :

```astro
import { organisations, rendezVousOrganisation } from '../data/organisations';
const ag = organisations.aiguillage;
const fo = organisations.film;
// Les pièces du film, parcours organisation : même calage que la légende B2C de la pièce (même clé).
const piecesOrganisation = [
  ['bilan-de-soi', fo.salon],
  ['madame-la-ceo', fo.reunion],
  ['leadership-durable', fo.executif],
] as const;
```

- [ ] **Step 2 : la question dans l'ouverture.** Entre `<p class="film__description">{f.ouvertureTexte}</p>` et `<p class="film__indice" …>` :

```astro
      <div class="film__choix" role="group" aria-labelledby="film-question">
        <p class="film__question" id="film-question">{ag.question}</p>
        <div class="film__choix-liens">
          <a class="bouton bouton--contour" href="#bienvenue" data-choisir-profil="particuliere" data-sur-place data-annonce="Parcours particulière : le film présente les accompagnements.">{ag.particuliere}</a>
          <a class="bouton bouton--contour" href="/organisations/" data-choisir-profil="organisation" data-sur-place data-annonce="Parcours organisation : le film présente les services pour les organisations.">{ag.organisation}</a>
        </div>
      </div>
```

- [ ] **Step 3 : marquer les légendes B2C.**
  - Dans la boucle `services.map`, la légende devient `<div class="film__legende film__service" data-legende={s.slug} data-pour="particuliere" data-ombre>`.
  - La légende `data-legende="consultation"` reçoit aussi `data-pour="particuliere"`.

- [ ] **Step 4 : les légendes B2B.** Juste après la légende de la Consultation :

```astro
    <!-- Parcours organisation : les mêmes pièces présentent le dispositif Executive Leadership & Health -->
    {piecesOrganisation.map(([cle, p]) => (
      <div class="film__legende film__service" data-legende={cle} data-pour="organisation" data-ombre>
        <p class="surtitre">{p.surtitre}</p>
        <p class="film__nom">{p.nom}</p>
        <p class="devise">{p.devise}</p>
        <p class="film__description">{p.texte}</p>
        <p class="film__acces">{p.acces}</p>
      </div>
    ))}
    <div class="film__legende film__service" data-legende="consultation" data-pour="organisation" data-ombre>
      <p class="surtitre">{fo.accueil.surtitre}</p>
      <p class="film__nom">{fo.accueil.nom}</p>
      <p class="devise">{fo.accueil.devise}</p>
      <p class="film__description">{fo.accueil.texte}</p>
      <p class="film__acces">{fo.accueil.acces}</p>
      <div class="film__actions">
        <a class="bouton" href={rendezVousOrganisation}>{organisations.contact.bouton}<span class="visually-hidden"> par email</span></a>
        <a class="lien" href="#dispositif">Découvrir le dispositif</a>
      </div>
    </div>
```

- [ ] **Step 5 : styles de la question.** Après la règle `.film__ouverture .film__description { … }` :

```css
  .film__choix { display: grid; justify-items: center; gap: var(--e-3); margin-top: var(--e-5); }
  .film__question { font-size: var(--t-chapo); font-style: italic; }
  .film__choix-liens { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--e-3); }
  .film__choix .bouton { min-width: 15rem; }
  .film__choix .bouton[aria-current='true'] { background: rgba(179, 140, 61, 0.28); border-color: var(--or); }
```

- [ ] **Step 6 : avancer jusqu'à « Bienvenue ».** Dans le script, juste après le gestionnaire de `.film__passer` :

```ts
    // Après le choix « Une particulière / Une organisation » : le film avance doucement jusqu'à « Bienvenue ».
    // avancementPour est l'inverse de tempsPour : le temps du film → la part du défilement.
    const avancementPour = (t: number) => {
      const fin = duree || DUREE_FILM;
      const segments = RYTHME.map(([a, b, poids]) => [a, Math.min(b, fin), poids]).filter(([a, b]) => b > a);
      const total = segments.reduce((s, [a, b, poids]) => s + (b - a) * poids, 0);
      let parcouru = 0;
      for (const [a, b, poids] of segments) {
        if (t <= b) return (parcouru + (Math.max(t, a) - a) * poids) / total;
        parcouru += (b - a) * poids;
      }
      return 1;
    };
    document.addEventListener('pamojah:profil', (e) => {
      const { lien } = (e as CustomEvent<{ lien: HTMLElement }>).detail;
      if (!film.contains(lien) || !film.classList.contains('est-anime')) return;
      e.preventDefault();
      const [debut, fin] = montage.legendes.bienvenue;
      const course = film.offsetHeight - window.innerHeight;
      const haut = film.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: haut + avancementPour((debut + fin) / 2) * course, behavior: 'smooth' });
    });
```

- [ ] **Step 7 : construire et vérifier**

Run: `npm run build 2>&1 | grep -iE "error|Complete!" && grep -o 'data-legende="[a-z-]*" data-pour="[a-z]*"' dist/client/index.html | sort | uniq -c`
Expected: `Complete!` puis 8 lignes (4 clés × 2 profils), une occurrence chacune.

---

### Task 6 : L'en-tête et le menu

**Files:**
- Modify: `src/components/Header.astro`

- [ ] **Step 1 : import.** `import { rendezVousOrganisation } from '../data/organisations';`

- [ ] **Step 2 : bouton de l'en-tête.** Remplacer le lien `.entete__action` actuel par :

```astro
    <a class="bouton entete__action" data-pour="particuliere" href="/consultation-axe/#reserver" aria-label={`Réserver ma ${site.consultation.name}`}>
      <span class="entete__action-long">{site.consultation.name}</span>
      <span class="entete__action-court" aria-hidden="true">Réserver</span>
    </a>
    <a class="bouton entete__action" data-pour="organisation" href={rendezVousOrganisation} aria-label="Prendre rendez-vous par email">
      <span class="entete__action-long">Prendre rendez-vous</span>
      <span class="entete__action-court" aria-hidden="true">Contact</span>
    </a>
```

- [ ] **Step 3 : bouton du menu.** Dans `.menu__bas`, remplacer le bouton par :

```astro
    <a class="bouton" data-pour="particuliere" href="/consultation-axe/#reserver">Réserver ma {site.consultation.name}</a>
    <a class="bouton" data-pour="organisation" href={rendezVousOrganisation}>Prendre rendez-vous<span class="visually-hidden"> par email</span></a>
```

- [ ] **Step 4 : construire et vérifier**

Run: `npm run build 2>&1 | grep -iE "error|Complete!" && grep -c 'aria-label="Prendre rendez-vous par email"' dist/client/le-cabinet/index.html`
Expected: `Complete!` puis `1`.

---

### Task 7 : Suivi

**Files:**
- Modify: `AVANCEMENT.md` (nouvelle section en tête des sections datées)
- Modify: `ADMIN.md` (ligne « Pages → Organisations »)

- [ ] **Step 1 : ADMIN.md.** Ajouter à la ligne Organisations : « la question d'entrée du film (« Vous êtes… », les deux choix, les liens de changement) et les quatre légendes du film pour le parcours organisation ».
- [ ] **Step 2 : AVANCEMENT.md.** Ajouter la section « Aiguillage particulière / organisation (22/10/2026) » :
  - ce qui a été fait (tableau fichiers) ;
  - où vit le profil (`sessionStorage` `pamojah-profil`, `data-profil`, `data-pour`) ;
  - les textes de légendes écrits pour le film B2B (`V2`, à valider par Huguette).

---

### Task 8 : Vérification dans le navigateur

- [ ] **Step 1 :** servir `dist/client` (`python3 -m http.server 4330 --bind 127.0.0.1`, en arrière-plan).
- [ ] **Step 2 : particulière, 1440 px.**
  - Accueil : la question est visible sur la 1re image.
  - Défiler sans cliquer : les légendes B2C (Bilan de soi, Madame la CEO, Leadership durable, Consultation d'Axe) ; le Parvis actuel ; en-tête « Consultation d'Axe ».
- [ ] **Step 3 : organisation, 1440 px.**
  - Cliquer « Une organisation » : défilement jusqu'à « Bienvenue ».
  - Défiler : légendes B2B dans les 4 pièces.
  - Sous le film : entrée « Leadership féminin, santé et performance durable » ; en-tête « Prendre rendez-vous ».
  - Recharger : profil conservé.
  - « Vous êtes une particulière ? » : retour au Parvis B2C.
- [ ] **Step 4 :** 390 px, mêmes parcours. La question et les deux boutons tiennent dans l'écran ; la légende du bureau d'accueil B2B tient à l'écran.
- [ ] **Step 5 :** mouvement réduit. L'affiche fixe montre la question ; « Une organisation » mène au contenu B2B (`#bienvenue`).
- [ ] **Step 6 :** arrivée directe sur `/organisations/` dans un onglet neuf. L'en-tête affiche « Prendre rendez-vous » ; clic sur le logo : accueil en profil organisation.
- [ ] **Step 7 :** axe-core WCAG 2.2 AA sur l'accueil (deux profils), `/organisations/` et `/le-cabinet/`. Attendu : 0 violation.
- [ ] **Step 8 :** arrêter le serveur.
