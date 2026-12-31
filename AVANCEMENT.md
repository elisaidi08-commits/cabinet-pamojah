# Site du Cabinet Pamojah — avancement

> Site codé sur mesure avec **Astro 7** : des pages statiques, sans base de données, déposables chez n'importe quel hébergeur.
> Références : `09_SITE_V2/02-conception-site-public.md` (architecture, sections, interactions) · `09_SITE_V2/05-film-d-entree.md` (film) · `CONTENU-SOURCE.md` (textes des sources, cités mot pour mot).

## En ligne

| | |
|---|---|
| **Site** | https://www.cabinetpamojah.pro (fermé aux moteurs de recherche jusqu'au lancement) |
| **Administration** | https://www.cabinetpamojah.pro/keystatic — à activer (voir `ADMIN.md`) |
| **Code** | dépôt privé https://github.com/elisaidi08-commits/cabinet-pamojah |
| **Hébergement** | Vercel, projet `cabinet-pamojah` (compte elisaidi08-5994) ; chaque envoi sur la branche `main` remet le site en ligne automatiquement |

## Utiliser le site

| Action | Commande (dans ce dossier) |
|---|---|
| Voir le site en travaillant (rechargement automatique) | `npm run dev` puis ouvrir http://localhost:4321 |
| Construire la version à mettre en ligne | `npm run build` → dossier `dist/` (dont ≈ 29 Mo de film) |
| Voir la version construite | `npx astro preview` |

Mise en ligne : déposer le contenu de `dist/` chez l'hébergeur (Netlify, Vercel, OVH, Hostinger…), puis faire pointer le domaine. Si Odoo garde le domaine principal, le mettre sur un sous-domaine (ex. `gestion.`) pour le CRM et la facturation.

## Décisions de fond (28/09/2026) — à respecter partout

Elles remplacent les décisions du 18/09/2026 et priment en cas de conflit avec le reste de ce document.

- **La Consultation d'Axe est le point de départ obligatoire**, suivie de **trois programmes** : Bilan de soi, Madame la CEO et **Leadership durable & Influence maîtrisée**. Leadership durable devient un programme à part entière, avec sa carte et sa page (cela remplace la décision du 18/09 qui le cantonnait à une mention).
- **Phrase d'accès unique, reprise partout** : « Les programmes sont accessibles uniquement sur candidature, à l'issue d'une Consultation d'Axe. » Version courte dans les listes « en bref » : « Sur candidature, après une Consultation d'Axe ».
- **Aucun prix sur le site** : ni montant, ni « sur proposition personnalisée ». Le paiement est seulement mentionné (« paiement sécurisé pour confirmer votre créneau ») ; le montant n'apparaît que dans Calendly.
- **Format** : visio par défaut ; **présentiel possible sur demande particulière par mail** à contact@cabinetpamojah.com.
- **Décor à venir** : un hôtel particulier parisien, maison de famille confidentielle et cocooning luxueux. Les images actuelles restent en place ; chaque service porte son image dans `src/data/services.ts`, avec le décor cible en commentaire (une ligne à changer le moment venu).
- **La page de l'architecte est écrite à la 3e personne**, à l'exception de la citation signée.

## Parcours organisation immersif (29/10/2026)

Demande de Sady : sur la page Organisations, l'en-tête proposait encore les pages des particulières. Le parcours organisation (B2B / B2G) a désormais sa propre navigation ; on ne rejoint les particulières que par le pied de page. Branche `navigation-organisations`.

| Fait | Où |
|---|---|
| **En-tête et menu plein écran** en profil organisation : Le constat · L'approche · Le dispositif · Les ateliers · Leadership Lab · Résultats (sections de la page Organisations, sur place sur l'accueil et sur la page, sinon vers `/organisations/#…`). Le logo et « Accueil » mènent à `/organisations/` | `data/organisations.ts` (`navOrganisation`), `components/Header.astro` |
| **Pied de page** en profil organisation : colonne « Executive Leadership & Health » (mêmes sections) et, à la place de « Réserver », « Vous êtes une particulière ? · Entrer dans le cabinet » : le seul lien vers les particulières, qui fait aussi changer de profil | `components/Footer.astro` |
| **Arriver sur `/organisations/` fait toujours passer en profil organisation**, même après avoir choisi « Une particulière » (avant : seulement sans choix préalable). Posé dès le HTML (fonctionne sans JavaScript) et réappliqué au retour arrière | `layouts/Base.astro` |
| Le lien « Vous êtes une particulière ? » du haut de la section Organisations est retiré (page et accueil) : il est dans le pied de page | `components/Organisations.astro` |

Vérifié dans le navigateur (1440, 1280, 1180, 1081 et 390 px) : parcours particulière → Organisations → pied de page → accueil des particulières → retour arrière ; L'architecte et l'accueil en profil organisation ; ancres jusqu'à leur section ; menu téléphone ; sans JavaScript. Aucun défilement horizontal. Entre 1081 et 1240 px, le bouton de l'en-tête passe sur deux lignes, en profil particulière comme organisation (déjà le cas avant ce changement).

## Vidéos et appels à l'action de la section Organisations (22/10/2026)

Demande de Sady : des vidéos ultra réalistes pour la section B2B/B2G et des appels à l'action clairs. Spec : `docs/superpowers/specs/2026-10-22-videos-et-cta-organisations-design.md` · plan : `docs/superpowers/plans/2026-10-22-videos-et-cta-organisations.md`.

| Fait | Où |
|---|---|
| **Quatre vidéos** générées avec OpenArt (Kling 3 Omni, 1080p, 8 s, sans son), en boucle sans saut de 7 s (la dernière seconde se fond sur la première), en version ordinateur et téléphone recadrée en 9:16. Elles montrent l'escalier (haut de page, aussi sur l'accueil en parcours organisation), un atelier de sept dirigeantes, une consultation individuelle et la fenêtre du Leadership Lab. Les deux scènes avec personnes partent d'images générées d'abord (Nano Banana Pro), pour maîtriser cadrage et visages ; personnes générées, jamais présentées comme des clientes ni comme Huguette | `public/film/org-*.mp4`, `assets/images/cabinet/hp-org-*.jpg`, bruts dans `03_ASSETS_VISUELS/organisations-b2b-b2g/` |
| **Chargement** : la photo d'abord, la vidéo se fond dessus quand son bloc approche de l'écran, après le premier geste ; pause hors de l'écran ; rien en mouvement réduit, économie de données, 2G/3G ; un bloc du parcours masqué ne charge rien | `components/VideoAmbiance.astro` |
| **Deux bandeaux vidéo** plein écran : l'atelier (avant les six ateliers, qu'il annonce) et la consultation (après les engagements). Chacun porte une phrase, un grand bouton doré et le lien de la brochure | `components/Organisations.astro`, `contenu/organisations.json` (`bandeaux`) |
| **Libellé** « Échanger sur votre projet » sur tous les boutons de la section et dans la dernière pièce du film (organisation) ; l'en-tête garde « Prendre rendez-vous ». Bouton du Leadership Lab plein (doré) | `contenu/organisations.json` (`contact.bouton`) |
| **Brochure** téléchargeable (« Télécharger la brochure (PDF, 4 Mo) ») en haut de page, dans les bandeaux et en fin de page | `public/brochure-executive-leadership-health.pdf` |

Crédits OpenArt dépensés pour cette étape : **1 280** (images des deux scènes 160, vidéos 4 × 280) ; solde 10 320 au 22/10/2026. Les deux scènes avec personnes (atelier, consultation) se jouent une fois et restent sur leur dernière image, puis reprennent quand le bandeau revient à l'écran : leur mouvement de caméra aurait fait sauter une boucle. L'escalier et la fenêtre tournent en boucle.

**À faire avant le lancement** : remplacer la brochure par une version corrigée par Huguette (coquilles « documennt », « vigilence », « Ce que tu analyses », phrase tronquée de la phase 1, « normes RSE ») — même nom de fichier, aucune autre modification nécessaire.

## Aiguillage « Une particulière / Une organisation » (22/10/2026)

Demande de Sady : dès la première image, la visiteuse dit si elle vient comme particulière ou pour une organisation, et toute l'expérience en découle. Spec : `docs/superpowers/specs/2026-10-22-aiguillage-particuliere-organisation-design.md` · plan : `docs/superpowers/plans/2026-10-22-aiguillage-particuliere-organisation.md`. Branche `organisations-b2b-b2g`.

| Fait | Où |
|---|---|
| **La question** sur la 1re image du film, sous les textes d'ouverture : « Vous êtes… » · **Une particulière** · **Une organisation**. Le choix fait avancer le film jusqu'à « Bienvenue ». Sans choix, on défile en parcours particulière (l'actuel) | `components/FilmEntree.astro` |
| **Les pièces du film suivent le profil** (même vidéo, même calage) : salon = Accompagnement individuel, table de réunion = Parcours collectif, bureau exécutif = Audit stratégique, bureau d'accueil = Executive Leadership & Health + Leadership Lab (« Prendre rendez-vous », « Découvrir le dispositif ») | `components/FilmEntree.astro`, `contenu/organisations.json` (`film`) |
| **L'accueil bascule** sous le film : version particulière (inchangée) ou version organisation (le contenu de la page Organisations, devenu un composant, entrée sans photo avec les phases en colonne). Un lien en tête de chaque version permet de changer | `pages/index.astro`, `components/Organisations.astro`, `pages/organisations.astro` |
| **L'en-tête et le menu** : « Consultation d'Axe » ou « Prendre rendez-vous » (email prérempli) selon le profil, sur tout le site | `components/Header.astro`, `data/organisations.ts` |
| **Le profil** : `sessionStorage` `pamojah-profil` (pour la visite, pas de cookie), posé sur `<html data-profil="organisation">` avant l'affichage ; les éléments `data-pour="particuliere|organisation"` ne s'affichent que pour leur profil. Arrivée directe sur `/organisations/` sans choix : profil organisation | `layouts/Base.astro`, `styles/global.css` |
| **Ombre du film renforcée** : le surtitre des légendes longues (bureau d'accueil) tombait sur les fenêtres claires, à 1,6:1 (défaut antérieur, aussi sur la légende de la Consultation). L'ombre monte désormais jusqu'en haut de l'image et les surtitres sont en ivoire plein : 5,1 à 6,2:1 mesurés, téléphone et ordinateur | `components/FilmEntree.astro` |

Vérifié dans le navigateur (1440 px et 390 px) :
- choix au clic (une écriture, le film s'arrête sur « Bienvenue ») ;
- légendes B2B dans chaque pièce, accueil B2B, bouton de l'en-tête ;
- profil conservé au rechargement, retour au parcours particulière ;
- mouvement réduit (affiche fixe, question visible, saut vers le bon contenu) ;
- arrivée directe sur `/organisations/` ;
- axe-core WCAG 2.2 AA : **0 violation** sur l'accueil dans les deux profils, `/organisations/` et `/le-cabinet/`.

Sans JavaScript, les deux choix sont de simples liens (« Une organisation » → `/organisations/`, « Une particulière » → `#bienvenue`).

**À valider par Huguette** : les quatre légendes du film du parcours organisation sont écrites à partir de la brochure (`V2`), notamment « Six ateliers signature », « Audit · Restitution · Feuille de route » et « Pour aller plus loin : le Leadership Lab, 12 mois, 6 à 10 personnes ».

## Organisations (B2B / B2G) et article d'Huguette (22/10/2026)

Deux documents d'Huguette, rangés dans `01_SOURCES` : la brochure **Executive Leadership & Health** (15/10/2026, 18 p.) et l'article **« Vous avez réussi, mais votre trajectoire ne vous ressemble plus »** (magazine « WIN-GI », 21/10/2026, 3 p.). Branche `organisations-b2b-b2g`.

| Fait | Où |
|---|---|
| **Page `/organisations/`** : la brochure dans son ordre (constat, conviction et expertise, cinq approches, publics, dispositif et enjeux, quatre phases, parcours signature en six ateliers, Leadership Lab, modalités, engagements, résultats attendus, presse, prise de rendez-vous). Aucun prix, aucun formulaire : les boutons ouvrent un email prérempli (objet « Executive Leadership & Health — demande de rendez-vous », champs Organisation · fonction · enjeu · nombre de personnes) | `pages/organisations.astro`, `contenu/organisations.json` |
| **Éditable** dans l'administration : « Pages → Organisations (B2B / B2G) » | `keystatic.config.tsx`, `ADMIN.md` |
| **Accès** : pied de page (colonne « Le cabinet »), menu plein écran (tablette, téléphone), lien en fin de « À qui s'adresse le Cabinet » sur la page Le Cabinet, plan du site. **Pas dans la barre du haut** : un 7e lien fait passer le bouton « Consultation d'Axe » sur deux lignes dès 1440 px | `data/site.ts` (`navOrganisations`), `Header.astro`, `Footer.astro`, `le-cabinet.astro`, `sitemap.xml.ts` |
| **Cinq images** de l'hôtel particulier, générées avec OpenArt (Nano Banana Pro, 2K) à partir de trois plans du film en référence : l'escalier (haut de page), le bureau de l'audit, les mains et la tasse (visage hors cadre), le salon en atelier, la fenêtre (Leadership Lab). Variantes non retenues : `03_ASSETS_VISUELS/organisations-b2b-b2g/` | `assets/images/cabinet/hp-escalier.jpg`, `hp-bureau-audit.jpg`, `hp-mains-tasse.jpg`, `hp-salon-atelier.jpg`, `hp-fenetre-blazer.jpg` |
| **Article** `/apprendre/retrouver-son-axe-professionnel/` (thème Souveraineté), texte d'Huguette mot pour mot ; le titre du magazine est scindé (titre court + premier intertitre « Retrouver son axe professionnel et exercer sa souveraineté ») ; les encadrés (Sophie, la question « Quelle est votre vision de la réussite ? ») deviennent des citations au filet doré | `content/articles/retrouver-son-axe-professionnel.md`, `layouts/PageTexte.astro` |
| **Descriptions des articles** limitées à 155 signes (le résumé du nouvel article en faisait 207) | `pages/apprendre/[slug].astro` |

Vérifié : construction sans erreur (20 pages) ; axe-core WCAG 2.2 AA **0 violation** sur `/organisations/`, l'article, `/le-cabinet/` et `/apprendre/` ; contrastes mesurés sur photo (texte ivoire ≥ 5,3:1 en haut de page, ≥ 10:1 sur le Leadership Lab, ordinateur et téléphone) — les surtitres posés sur photo passent en ivoire, l'or n'y tenait pas 4,5:1 ; aucun défilement horizontal à 390 px et 1440 px.

### À valider par Huguette (page Organisations et article)

1. **Normes RSE** : « Parce que les normes RSE confèrent à l'employeur l'obligation de protéger… » est devenu « Parce que l'employeur a l'obligation de protéger… » (l'obligation vient du Code du travail, art. L4121-1, pas des normes RSE).
2. **Phrase tronquée retirée** (phase 1) : « L'objectif est de comprendre les enjeux de leadership, de santé et de charge » — la compléter si elle veut la garder.
3. **Vocabulaire santé** : la brochure B2B emploie « prévenir l'épuisement », « burn-out », « santé mentale au travail » ; repris tels quels (son texte du 15/10), alors que ces formules ont été retirées des pages B2C le 28/09. À confirmer pour les organisations.
4. **Intertitres écrits pour la page** (absents de la brochure) : « Un dispositif en quatre phases », « Au plus près de la réalité de votre organisation », « Les engagements du Cabinet Pamojah », surtitres « Le constat », « Résultats attendus », « Le parcours collectif ».
5. **Presse** : citation de *BRUNE* n° 109 sans les pages scannées (droits du magazine) ; ajouter le lien de l'article s'il est en ligne. Madame Afya n'est pas mentionnée.
6. **Article** : titre scindé en titre + intertitre (le titre complet ferait 6 à 9 lignes) ; « Une Femme que tout le monde admire » écrit « femme ».
7. **Menu** : la page est-elle à mettre dans la barre du haut ? Il faudrait alors raccourcir un libellé ou basculer sur le menu « Menu » dès ≈ 1380 px.

## Ce qui est fait (18/09/2026)

**18 pages** : accueil · **Accompagnements** · Consultation d'Axe · Bilan de soi · Madame la CEO · **Leadership durable & Influence maîtrisée** · La Sphère de pouvoir · L'architecte · Le Cabinet · Apprendre + 3 articles · mentions légales · confidentialité et cookies · conditions de la Consultation · confirmation de réservation · page 404. Plus `robots.txt` et `sitemap.xml`.

- **Film d'entrée** piloté par le scroll (voir la section « Film d'entrée : l'hôtel particulier » plus bas).
- **Accueil** dans l'ordre validé : phrase-miroir → « Elles tiennent. Elles réussissent. Elles avancent. » et les 5 situations → le Passage → les 3 services (Consultation d'Axe, Bilan de soi, Madame la CEO) et la mention de Leadership durable → la Consultation d'Axe → l'architecte → les avis → la Sphère → la Bibliothèque → retour au seuil et questions fréquentes.
- **Réservation** : le calendrier Calendly (paiement Stripe) ne se charge que quand la visiteuse clique sur « Voir les créneaux disponibles » ; après la réservation, elle est renvoyée vers `/confirmation/`.
- **Logos vectorisés** depuis la charte (`src/assets/logos/`) : le Pilier prend la couleur du texte, la bande reste dorée. Icône d'onglet : le Pilier.
- **Photos Pexels choisies par la cliente**, étalonnées (chaud, désaturé) : portraits de la cible, jamais présentées comme clientes ni comme Huguette.
- **Bandeau cookies** conforme CNIL (refus par défaut, choix conservé 6 mois, « Gérer les cookies » dans le pied de page) : mesure d'audience Vercel Analytics et affichage automatique du calendrier seulement après accord. Polices hébergées sur le site (pas de Google Fonts).
- **Administration Keystatic** (`/keystatic`) : Huguette modifie les textes de l'accueil et du film, sa page et son portrait, la Consultation, les deux programmes, les articles, la FAQ, les avis et les coordonnées. Mode d'emploi : `ADMIN.md`.
- **Vérifié dans Brave**, ordinateur (1440 px) et téléphone (390 px) : 17 pages sans erreur, aucun lien interne cassé, film testé dans les deux sens, menu mobile (focus gardé, fermeture par Échap).
- **Accessibilité** : audit axe-core WCAG 2.2 AA — **0 violation** sur les 13 pages auditées.

## Fluidité (18/09/2026, soir)

| Mesure sur une connexion 4G simulée (10 Mbit/s) | Avant | Après |
|---|---|---|
| Film réactif au scroll, ordinateur | 36,9 s | **5,4 s** |
| Film réactif au scroll, téléphone | 8,8 s | **2,2 s** |
| Page affichée | 3,9 s | 0,5 s |

- **Film en deux temps** : version légère d'abord (6,5 Mo ordinateur, 2,3 Mo téléphone), puis HD chargée en arrière-plan et substituée sans saut. Pas de HD en mode économie de données ou en 2G/3G.
- **« Passer le film »** saute immédiatement dans le site ; **retour à l'accueil pendant la même visite** (logo, menu) : on arrive directement après le film.
- **Pages préchargées au survol** des liens, **fondu enchaîné de 450 ms** entre les pages (Chrome, Edge, Safari récents), défilement doux vers les ancres, polices préchargées. Tout est désactivé si la visiteuse demande moins d'animations.
- **Données structurées** (schema.org) : fiche du Cabinet sur toutes les pages, questions fréquentes sur l'accueil et la page Consultation.

## Conformité et sécurité (28/09/2026)

Passage de la liste « ce qu'il nous faut absolument », point par point.

| Point | État |
|---|---|
| Page RGPD / confidentialité | Complétée : bases légales, destinataires, transferts hors UE, absence de profilage, sécurité, droits (dont directives post-mortem) et délai de réponse, date de mise à jour |
| CGU | Nouvelle page `/conditions-generales/`, distincte des conditions de la Consultation (qui régissent la prestation) |
| API hors du navigateur | Aucun secret dans le code livré ; le site est statique, les seules clés (Keystatic) sont des variables d'environnement côté serveur |
| HTTPS forcé | Redirection 308 depuis http, HSTS deux ans avec `includeSubDomains; preload` |
| Bandeau cookies | Conforme CNIL : refus par défaut, refus aussi simple que l'acceptation, choix conservé 6 mois, modifiable depuis le pied de page |
| Titres et descriptions | Uniques sur les 18 pages, descriptions ≤ 160 signes |
| Image réseaux sociaux | `partage.jpg` 1200 × 630 (le couloir et le logo), avec dimensions et texte alternatif déclarés |
| Favicon | SVG + icônes 180/192/512 px et manifeste web (écran d'accueil des téléphones) |
| Sitemap et robots.txt | 13 pages au plan du site ; robots ouvert, `noindex` sur chaque page jusqu'au lancement |
| Textes des images | Toutes les images décoratives en `alt=""`, les autres décrites ; 0 violation axe |
| Compression des images | AVIF et WebP générés par Astro, JPEG en secours |
| Vitesse | 130 à 408 Ko par page, affichage en moins de 0,16 s en local ; le film ne charge sa version HD que si la visiteuse le fait défiler |
| Contrastes | 0 violation axe sur 15 pages ; voile renforcé sous les textes du film |
| Responsive | Vérifié de 320 à 1920 px, en portrait et en paysage |
| Page 404 | Page personnalisée « Cette porte n'existe pas », servie avec le vrai statut 404 |
| Liens cassés | 17 liens internes vérifiés, aucun cassé |
| Validation de formulaire | Aucun formulaire sur le site : la réservation et le paiement se font dans Calendly |
| Anti-spam | Pas de formulaire donc pas de spam ; l'adresse email reste un lien `mailto:` volontairement lisible |
| Outil analytique | Vercel Analytics câblé et conditionné au consentement — **reste à activer dans le tableau de bord Vercel** |
| CTA clairs | « Réserver ma Consultation d'Axe » partout ; les libellés courts portent un intitulé complet pour les lecteurs d'écran |

En-têtes de sécurité (`vercel.json`) : politique de sécurité de contenu (scripts, images, polices et vidéos limités au site ; iframes limités à Calendly et Stripe), HSTS, `nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`. L'espace d'administration est exclu de la CSP pour ne pas gêner Keystatic.

Dépendances : `npm audit` à **0 vulnérabilité** (la faille `path-to-regexp` est corrigée par une surcharge dans `package.json`), versions figées par `package-lock.json`.

## Film d'entrée : l'hôtel particulier (28/09/2026)

Le film de la villa est remplacé par un film tourné dans un **hôtel particulier parisien**. On part du couloir aux arches, chaque pièce présente ensuite un accompagnement, et l'on finit sur le bureau d'accueil (souhait d'Huguette, 28/09/2026). **Cinq plans de six secondes**, fondus d'une seconde, 26 s en tout ; le film ralentit à chaque texte pour laisser lire.

| Temps du film | Plan | Texte affiché |
|---|---|---|
| 0 → 3,2 s | le couloir aux arches | « Le Cabinet Pamojah », « Un espace confidentiel pour les femmes leaders multipotentielles. » |
| 4 → 5,6 s | le couloir | le logo et « Bienvenue » |
| 6,6 → 9,8 s | le salon | Bilan de soi |
| 11,4 → 14,8 s | la table de réunion | Madame la CEO |
| 16,4 → 19,8 s | le bureau exécutif | Leadership durable & Influence maîtrisée |
| 21,6 s → fin | le bureau d'accueil | « Le point d'entrée de notre univers » : la Consultation d'Axe et ses deux boutons |

Les deux formats racontent le même film (`CINQ_PLANS` dans `FilmEntree.astro`) :

| Format | Poids (léger → HD) |
|---|---|
| Téléphone 720 × 1280 | 3,0 Mo → 12 Mo |
| Ordinateur 1280 × 720 | 4,6 Mo → 16 Mo |

Depuis le 28/09 au soir, **chaque plan est tourné dans son format** : le couloir en 16:9 (clip 10) et le bureau exécutif en vertical (clip 8) ont été ajoutés. Plus aucun recadrage ni travelling de substitution.

Les adresses des vidéos et des affiches portent l'empreinte du fichier (`src/data/fichiers.ts`) : quand un film est remplacé, les visiteuses déjà venues le voient tout de suite, sans attendre l'expiration du cache d'un jour.

Réglages : `duree`, `rythme` (`[début, fin, poids]`, poids 2,5 = la caméra se pose) et `legendes` (`[apparition, disparition]`, la clé d'un programme est son slug). La section du film mesure 900vh. Le décor étant très clair, le voile des deux premiers textes est à 0,58. Le reste du mécanisme est inchangé : version légère puis HD, compatibilité Safari et iPhone, flèche « Passer le film », mémorisation de la visite, affiche fixe sans JavaScript ou en mouvement réduit.

### Les clips sources et comment refabriquer le film

Les 11 clips sont dans `03_ASSETS_VISUELS/deco intérieur news assets /news home /` (attention aux espaces en fin de nom de dossier), tous en 15,04 s à 24 i/s :

| Pièce | 16:9 | 9:16 |
|---|---|---|
| couloir aux arches | `(10)` | `(7)` |
| salon | sans numéro | `(4)` |
| table de réunion | `(2)` | `(6)` |
| bureau exécutif | `(3)` | `(8)` (= `(9)`, fichiers identiques) |
| bureau d'accueil | `(1)` | `(5)` |

```bash
SRC="<dossier des clips>/grok-video-05c7789a-d340-4b6a-8158-25c7964796c6"
X=(-c:v libx264 -preset slow -pix_fmt yuv420p -g 6 -keyint_min 6 -sc_threshold 0 -bf 0 -movflags +faststart -an)

# 1. Un segment de 6 s par pièce (ordinateur : 10, salon, 2, 3, 1 · téléphone : 7, 4, 6, 8, 5)
#    Le bureau d'accueil est pris à la fin du clip (-ss 9), quand la caméra est près de l'ordinateur.
ffmpeg -y -ss 0 -t 6 -i "$SRC (10).mp4" -vf "fps=24,scale=1280:720,setsar=1" -c:v libx264 -crf 12 -preset fast -an seg/o1.mp4
# … idem pour les quatre autres plans, puis les cinq plans verticaux en scale=720:1280

# 2. Le montage : quatre fondus d'une seconde, soit 26 s
F="[0:v]settb=AVTB[a0];[1:v]settb=AVTB[a1];[2:v]settb=AVTB[a2];[3:v]settb=AVTB[a3];[4:v]settb=AVTB[a4];\
[a0][a1]xfade=transition=fade:duration=1:offset=5[x1];[x1][a2]xfade=transition=fade:duration=1:offset=10[x2];\
[x2][a3]xfade=transition=fade:duration=1:offset=15[x3];[x3][a4]xfade=transition=fade:duration=1:offset=20,setsar=1[v]"
ffmpeg -y -i seg/o1.mp4 -i seg/o2.mp4 -i seg/o3.mp4 -i seg/o4.mp4 -i seg/o5.mp4 -filter_complex "$F" -map "[v]" -c:v libx264 -crf 12 -preset slow -an master-ordinateur.mp4

# 3. Les fichiers du site
ffmpeg -y -i master-ordinateur.mp4 "${X[@]}" -crf 22 public/film/film-ordinateur.mp4
ffmpeg -y -i master-ordinateur.mp4 -vf scale=960:540 "${X[@]}" -crf 27 public/film/film-ordinateur-leger.mp4
ffmpeg -y -i master-ordinateur.mp4 -frames:v 1 -q:v 3 public/film/affiche-ordinateur.jpg
# téléphone : mêmes commandes sur master-telephone.mp4, en crf 24 et scale=406:720
```

Les deux montages partagent désormais les mêmes réglages dans `MONTAGES` (29,04 s, mêmes rythme et légendes). Viser moins de 20 Mo par version HD : au-delà, monter le `crf` de 2. En zsh, écrire les options communes dans un tableau (`X=(…)` puis `"${X[@]}"`) — une variable simple n'est pas découpée en mots.

## Le décor du site (28/09/2026)

Tout le site est passé dans l'hôtel particulier : les photos sont extraites des clips du film (`src/assets/images/cabinet/hp-*.jpg`, 1280 × 720). L'ancien décor (villa, cabinet de bois sombre, lampe, livre) n'est plus affiché nulle part ; les fichiers `S0`–`S4` restent dans le dossier au cas où.

| Image | Où elle sert |
|---|---|
| `hp-bureau-accueil` | la Consultation d'Axe : carte, haut de page, cartes « autres services » |
| `hp-salon` | Bilan de soi · page Consultation (ce que vous recevrez) · bandeau de la page L'architecte |
| `hp-table-reunion` | Madame la CEO · haut de la page Le Cabinet |
| `hp-bureau-executif` | Leadership durable & Influence maîtrisée |
| `hp-bureau-plan-serre` | l'accueil, à côté de la Consultation d'Axe |
| `hp-enfilade` | ouverture de la page Accompagnements · bandeaux « toutes les portes s'ouvrent » (accueil, Le Cabinet) |

Vérifié : aucune page n'affiche deux fois la même image. Les photos viennent de vidéos en 1280 × 720 ; sur un très grand écran, les bandeaux pleine largeur sont donc un peu moins nets que les anciennes images (2752 px). À remplacer si des images haute définition du même appartement sont générées.

## Vidéos d'ambiance des programmes (28/09/2026)

Le haut de chaque page programme montre sa pièce en mouvement : la photo s'affiche d'abord, la vidéo s'y fond ensuite. Elle ne se charge **qu'au premier geste** de la visiteuse (défilement, toucher, clic), jamais avant, et jamais en mouvement réduit, en économie de données ou en 2G/3G. Si la lecture est refusée (iPhone en économie d'énergie), la photo reste, sans message ni trou.

| Programme | Pièce | Ordinateur | Téléphone |
|---|---|---|---|
| Bilan de soi | le salon | `ambiance-salon.mp4` · 3,8 Mo | `ambiance-salon-tel.mp4` · 2,3 Mo |
| Madame la CEO | la table de réunion | `ambiance-reunion.mp4` · 3,5 Mo | `ambiance-reunion-tel.mp4` · 1,5 Mo |
| Leadership durable | le bureau exécutif | `ambiance-executif.mp4` · 3,9 Mo | `ambiance-executif-tel.mp4` · 1,7 Mo |

Chaque boucle est le plan joué puis rembobiné (30 s) : le raccord ne saute pas. Pour en refabriquer une :

```bash
B="[0:v]fps=24,format=yuv420p,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1,setsar=1[v]"
E=(-c:v libx264 -preset slow -pix_fmt yuv420p -g 48 -movflags +faststart -an)
ffmpeg -y -i "<clip>.mp4" -filter_complex "$B" -map "[v]" "${E[@]}" -crf 29 public/film/ambiance-<pièce>.mp4
# version téléphone : ajouter scale=540:-2 dans le filtre, à partir du clip vertical
```

## Retours de la cliente (28/09/2026) — ce qui est fait

Branche `retours-huguette-2809`, un commit par bloc. Construction sans erreur, 0 violation d'accessibilité sur 15 pages, aucun lien interne cassé, contrôlé à 390 px et 1440 px.

| Bloc | Fait | Fichiers |
|---|---|---|
| **A — Accueil** | Surtitre du Parvis « Un espace confidentiel pour les femmes leaders multipotentielles » ; section des services en « Trois programmes · un même point de départ » (4 cartes) ; mention séparée de Leadership durable remplacée par la phrase d'accès ; « Visio ou présentiel sur demande » | `contenu/accueil.json`, `pages/index.astro`, `data/services.ts` |
| **B — Consultation** | Nouveau titre « Renforcer l'axe qui soutient votre pouvoir d'agir et de devenir. » ; fin de « prévenir l'épuisement » retirée ; section « Pour qui » fusionnée ; champ `mentionLeadership` supprimé partout ; lien vers `/accompagnements/` suivi de la phrase d'accès ; présentiel dans les conditions | `contenu/consultation.json`, `pages/consultation-axe.astro`, `data/site.ts`, `keystatic.config.tsx` |
| **C — Accompagnements + Leadership durable** | Page `/accompagnements/` ; Leadership durable devient le 3e programme (page, carte, contenu éditable) ; cartes mutualisées en composant ; menu et plan du site mis à jour ; FAQ reformulée | `pages/accompagnements.astro`, `components/CartesServices.astro`, `contenu/programme-leadership-durable.json`, `contenu/faq.json`, `pages/sitemap.xml.ts` |
| **D — L'architecte** | Textes à la 3e personne ; « Étudiante à vie » → « Une signature d'évolution permanente » ; citation signée ; portrait branché ; texte « bien-vivre ensemble » déplacé | `contenu/huguette.json`, `pages/huguette.astro` |
| **E — Le Cabinet** | Bandeau « Le Cabinet Pamojah » : bien-vivre ensemble + « Pamojah signifie ensemble », éditable ; commentaire du format corrigé | `contenu/le-cabinet.json`, `pages/le-cabinet.astro` |
| **F — Film et images** | « Bienvenue » sous le logo ; une image par service ; citation du Bilan de soi. Décor remplacé le 28/09 par l'hôtel particulier | `contenu/accueil.json`, `data/services.ts`, `contenu/programme-bilan-de-soi.json` |
| **G — La Sphère** | Textes de la cliente mot pour mot, éditables ; « La Sphère » dans le menu, doublons retirés ; accueil aligné | `contenu/la-sphere.json`, `pages/la-sphere.astro`, `data/site.ts`, `components/Header.astro`, `components/Footer.astro` |
| **H — Contrôles** | Présentiel dans les questions fréquentes (adresse cliquable) ; données structurées avec les quatre accompagnements ; vérifications globales (aucun prix, aucun lien `#accompagnements`, aucune mention « pas proposé en accès direct ») | `contenu/faq.json`, `components/Faq.astro`, `layouts/Base.astro` |

### Textes complétés le 28/09/2026 (accord de Sady) — à relire par Huguette

| Où | Ce qui a été écrit |
|---|---|
| `contenu/consultation.json` → `diagnostic.intro` | Rien à compléter : le texte du site est déjà celui de Calendly, en entier (voir CONTENU-SOURCE B9). |
| `contenu/accueil.json` → `services.intro` | Phrase complétée avec ses propres mots : « …une trajectoire **cohérente et alignée** avec qui vous êtes, ce que vous portez et l'impact que vous souhaitez créer. » |
| `pages/le-cabinet.astro` → pilier « Clinique et préventive » et article « Clinique du leadership » | « la prévention de la surcharge, du burn-out » devient « l'attention portée aux signaux de surcharge et à l'équilibre global », dans la même logique que le retrait de « prévenir l'épuisement ». |
| `contenu/consultation.json` → `souhaits` | « structurer leur intensité pour éviter l'épuisement » devient « …pour préserver leur énergie ». |
| `pages/conditions-consultation.astro` | **Projet** de politique de report, d'annulation et de rétractation (48 h sans frais, report unique sous 3 mois, séance non honorée due, rétractation de 14 jours avec exécution immédiate demandée). **À faire relire par un juriste avant le lancement.** |
| `pages/confidentialite.astro` | Durées de conservation : trois ans après le dernier contact, dix ans pour les pièces comptables. |
| `contenu/programme-leadership-durable.json` | Textes repris du brief (p.7) et de l'optimisation éditoriale (p.6) : à relire, aucun champ vide. |

**Reste à fournir par Huguette** (données réelles, impossibles à écrire à sa place) : raison sociale et forme juridique, adresse du siège, numéro SIRET, RCS/RNE et TVA le cas échéant — dans les mentions légales et la page Confidentialité.

### À valider par Sady

- **Surtitre de l'accueil** : tranché le 28/09 par Sady — « Un espace confidentiel pour les femmes leaders multipotentielles » reste **dans le film** (texte d'ouverture) et le Parvis reprend « Le Cabinet Pamojah · Clinique du leadership multi-talents ». La phrase n'apparaît qu'à un seul endroit.
- **Citation de la page L'architecte** : seule parole à la 1re personne, entre guillemets et signée « — Huguette Tolo-Tolo Ngemeyeme ».
- **Images provisoires** : Madame la CEO (le livre) et Leadership durable (le cabinet) en attendant le décor « hôtel particulier ».
- **Titre de section** ajouté sur la page Consultation : « À qui s'adresse la Consultation d'Axe » (l'ancien « Pour les femmes qui souhaitent » faisait doublon avec la nouvelle introduction).
- **Fin de la page L'architecte** : le bandeau reprend la phrase « Toutes les portes du cabinet s'ouvrent par la Consultation d'Axe » à la place du texte déplacé.

### Assets manquants

1. **Portrait HD d'Huguette** (cadrage buste) : à déposer dans `src/assets/images/portraits/huguette.jpg` ou dans l'administration. Tant qu'il manque, le Pilier s'affiche.
2. ~~Quatre images du décor « hôtel particulier »~~ — **fait le 28/09/2026** : extraites des clips (voir « Le décor du site » ci-dessous).

### Hors périmètre (phase vidéos)

Nouveau décor du film, un seul arrêt sur l'ordinateur pour présenter la Consultation d'Axe comme le point d'entrée de l'univers, suppression des arrêts lampe et livre.

## Retours d'Huguette (07/10/2026)

- **Son portrait** (`portraits/huguette.jpg`) remplace la photo assise dans le Vestibule de l'accueil.
- **Sa vidéo** en haut de la page L'architecte (`public/film/huguette.mp4`, verticale, sous-titrée) : en boucle sans le son, bouton « Activer le son ».
- **Lien LinkedIn** vers son profil sur ces deux emplacements (réglage `linkedin`, modifiable dans « Coordonnées et réglages »).
- **Photo assise** retirée du site à sa demande.
- **Fluidité** : apparitions des textes plus rapides (600 ms au lieu de 1 s, déclenchées dès l'entrée dans l'écran, décalages divisés par deux) ; fondu entre les pages de 200 ms au lieu de 450 ms ; préchargement des pages des liens visibles (le survol n'existe pas sur téléphone) ; le film d'entrée suit le scroll de plus près.

## Audit complet du site (18/09/2026, soir)

Relecture du code, des textes et tests dans Brave et Safari iPhone (6 largeurs d'écran, clavier, sans JavaScript, mouvement réduit, connexion lente). Corrigé :

- **Réservation** : le message « Chargement du calendrier… » restait affiché au-dessus de Calendly ; le calendrier débordait à 320 px ; en affichage automatique il volait le focus ; le retrait de l'accord cookies n'arrêtait pas l'affichage automatique.
- **Administration** : effacer la date d'un article bloquait toute mise en ligne ; un lien Calendly ou un email vidé cassait la réservation → champs désormais obligatoires. Les images glissées dans un article sont rangées et optimisées. Tant que la connexion en ligne n'est pas activée, `/keystatic` affiche un message au lieu d'un espace vide.
- **Film** : la vidéo HD (41 Mo) ne se charge plus que si la visiteuse fait défiler le film ; rien n'est chargé quand elle arrive directement dans le site ; sur connexion lente, les textes et le bouton suivent le scroll avant même que la vidéo soit prête ; le téléphone ne télécharge plus que son affiche ; le bouton Retour rend la position quittée (il renvoyait au début du site).
- **Navigation** : l'en-tête ne réapparaît plus en scroll lent ; menu mobile : page courante signalée, état ouvert/fermé annoncé ; anneau de focus visible sur fond noir ; bandeau cookies rouvert au clavier (focus dedans, Échap, retour du focus).
- **Sans JavaScript** : tous les textes s'affichent (ils restaient invisibles).
- **Textes** : espace manquante (« d'Axe.C'est »), grammaire (page Le Cabinet, article, Consultation, page de l'architecte), **typographie française** automatique sur tout le site (espaces insécables avant : ; ? ! et dans « »), titres et descriptions pour les moteurs de recherche (nom d'Huguette dans le titre de sa page, descriptions ≤ 160 signes), bouton du pied de page (texte doré sur doré au survol).
- **Partage et cache** : l'image d'aperçu et l'adresse canonique pointaient vers l'ancien site → elles utilisent maintenant https://www.cabinetpamojah.pro, fixé dans `astro.config.mjs` ; les fichiers du site sont mis en cache par les navigateurs ; en-têtes de sécurité ajoutés (`vercel.json`).
- **Robustesse du contenu** : guillemets tapés en double, section d'avis ou d'articles vide, portrait en .JPG, texte de FAQ contenant « < » : tout est géré.

Vérifié : 0 violation d'accessibilité (axe, 13 pages), aucun défilement horizontal de 320 à 1920 px, film iPhone toujours fonctionnel.

## Textes : propositions à faire valider par Huguette

Ce sont ses mots ; rien n'a été changé sans son accord. La mention « qui aide à prévenir l'épuisement » a été retirée le 28/09 à sa demande. Objectif : ne jamais présenter la lectrice comme fragile ni faire de promesse de santé (le site précise qu'il ne remplace pas un soin).

| Où | Aujourd'hui | Proposition |
|---|---|---|
| Consultation (`souhaits`) | « structurer leur intensité pour éviter l'épuisement » | « …pour préserver leur énergie » |
| Consultation (`approche`) | « la prévention des risques professionnels liés à la santé mentale » | « l'attention portée à l'équilibre au travail » |
| Le Cabinet + article « Clinique » | « la prévention de la surcharge, du burn-out » | « l'attention portée aux signaux de surcharge et à l'équilibre global » |
| Consultation (`decalage`) | « un décalage intérieur… perte de sens, surcharge et fatigue mentale » | « Vous sentez qu'un nouveau cap se dessine : plus de responsabilités, des choix à arbitrer, une trajectoire à réaligner. » |
| Consultation (`travail`, FAQ) | « zones de rupture », « mécanismes internes qui perturbent votre stabilité », « l'axe qui doit être restauré » | « zones de tension », « mécanismes qui orientent vos décisions », « l'axe à consolider » |
| Consultation (`sortie`) | « un état intérieur apaisé » (ressemble à une promesse thérapeutique) | à retirer |
| Bilan de soi | « fatigue mentale » ; « (phase de diagnostic approfondi) » ; « une consultation d'intégration » (confusion possible avec la Consultation d'Axe) | « une énergie dispersée » ; retirer la parenthèse ; « une séance d'intégration » |
| Madame la CEO | « manquez de structure » ; « trop d'idées et pas assez de priorités » | « …et voulez la structurer » ; « beaucoup d'idées à hiérarchiser » |
| L'architecte (genèse) | burn-out, maladie, syndrome de l'imposteur | son histoire, à elle de choisir ce qu'elle garde |

## Décisions prises en construisant (main libre donnée par Sady)

- Les textes du film sont réglés par montage, dans `MONTAGES` (`FilmEntree.astro`) : une fenêtre `[apparition, disparition]` par légende nommée. Si un montage change, ce sont les seules valeurs à recaler.
- **Téléphone : plus de barre de réservation fixe en bas de l'écran** (jugée trop présente par Sady). Le bouton « Réserver » est dans l'en-tête, qui se cache en descendant et revient en remontant ; les boutons dans la page et dans le menu restent.
- Les pages des programmes affichent la liste complète du brief (7 et 9 points), plutôt qu'une sélection de 6.
- Texte Calendly : « qui protège du burn-out » est devenu « qui aide à prévenir l'épuisement » le 18/09, puis la mention a été retirée le 28/09 à la demande de la cliente.
- Non publiés sur la page de l'architecte, en attendant sa validation : le rôle en église, la formation de décoratrice, les autres entreprises (Pamojaah, Madame Afya).
- Le cadre « visio et présentiel » n'est pas repris : la Consultation est en visio uniquement et aucune adresse n'est donnée.
- La Lettre (inscription email) n'est pas en ligne : il faut d'abord choisir un outil d'envoi (Brevo, Mailchimp…). Un formulaire qui ne mène nulle part serait pire que pas de formulaire.

## À fournir ou valider par la cliente avant la mise en ligne

1. **Mentions légales** : raison sociale, adresse du siège, SIRET (seuls champs « À compléter » restants, dans les mentions légales et la page Confidentialité).
2. **Politique d'annulation, de report et de remboursement** : un projet complet est en ligne depuis le 28/09/2026 (page Conditions de la Consultation) — à faire relire par un juriste et valider par Huguette.
3. **Le domaine** : réglé, le site est sur `www.cabinetpamojah.pro` (l'email reste sur `cabinetpamojah.com`). La carte de visite porte encore l'ancienne adresse.
4. **Portrait d'Huguette** (shooting) : la page L'architecte est prête à l'accueillir.
5. **Validation des textes** : les textes ynn design (« en attente de validation finale »), la page La Sphère et les 3 articles de départ, composés à partir de ses propres textes.
6. **Calendly** : régler la redirection après réservation vers `https://www.cabinetpamojah.pro/confirmation/` ; les couleurs du module intégré nécessitent un abonnement Calendly payant.
7. **Le libellé du bouton** : « Réserver ma Consultation d'Axe » (site) ou « Demander… » (brochure ynn).

## Points ouverts côté production

- **Film** : l'enfilade en 16:9 reste à générer (le format ordinateur montre seulement le bureau d'accueil) ; le bureau exécutif en 9:16 et l'upscale 1080p des plans horizontaux restent à faire.
- **Poids du film** : version légère (2,5 Mo ordinateur, 3,1 Mo téléphone) à l'arrivée sur l'accueil ; la HD (11 Mo / 12 Mo) seulement si la visiteuse fait défiler le film.

## Structure du code

```
src/
  pages/        une page = un fichier ([service].astro génère les 2 programmes)
  components/   FilmEntree, Header (menu), Footer, Consentement (cookies), Reservation, CartesServices, Faq, Citations, Cercles, Logo, Photo, Titre
  layouts/      Base (en-tête, pied, métadonnées) · PageTexte (pages de lecture)
  contenu/      les textes modifiables dans l'administration (JSON)
  data/         lecture de ces textes pour les pages (services, consultation, faq, avis, site)
  middleware.ts ferme /keystatic en ligne tant que la connexion n'est pas activée
  content/      articles/*.md — un fichier Markdown par article
  styles/       global.css — couleurs, typographie, espacements, boutons
  assets/       logos (SVG), images du cabinet, portraits étalonnés
public/film/    le film (ordinateur, téléphone) et ses affiches
typographie.mjs espaces insécables ajoutées à la construction du site
vercel.json     cache et en-têtes de sécurité
```
