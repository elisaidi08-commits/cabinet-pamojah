# Vidéos et appels à l'action de la section Organisations — design

Date : 22/10/2026 · Validé par Sady (conversation du 22/10/2026) · Branche `organisations-b2b-b2g`

## But

Rendre la section B2B/B2G (page `/organisations/` et version « organisation » de l'accueil) vivante et ultra réaliste en vidéo, et rendre la prise de contact évidente.

## Vidéos

Toutes générées avec OpenArt, Kling 3 Omni (`pro`, 8 s, sans son). Budget d'environ 1 300 crédits, plafond 2 000.

| # | Scène | Fabrication | Où |
|---|---|---|---|
| 1 | L'escalier, la caméra monte lentement | image vers vidéo depuis `hp-escalier.jpg` | Entrée de `/organisations/` et entrée B2B de l'accueil (qui gagne ce visuel) |
| 2 | Sept dirigeantes en atelier dans le salon (parcours collectif) | image fixe générée (Nano Banana Pro, références du salon), puis animée | Bandeau vidéo 1, juste avant les six ateliers (qu'il annonce ; après eux, il aurait touché le bandeau vidéo du Leadership Lab) |
| 3 | Consultation individuelle en tête-à-tête | idem | Bandeau vidéo 2, après les engagements, texte aligné à gauche pour dégager les visages |
| 4 | La fenêtre : rideaux, léger mouvement de la femme | image vers vidéo depuis `hp-fenetre-blazer.jpg` | Leadership Lab |

- Personnes générées : jamais présentées comme des clientes ni comme Huguette. Texte alternatif vide, image décorative.
- Fichiers dans `public/film/` :
  - `org-escalier`, `org-atelier`, `org-consultation`, `org-lab` ;
  - chacun en version ordinateur (≤ 4 Mo) et téléphone, recadrée en 9:16 (`-tel`) ;
  - escalier et fenêtre : boucle sans saut par fondu de la fin sur le début ;
  - atelier et consultation : jouées une fois, arrêtées sur la dernière image, reprises quand le bandeau revient à l'écran (leur mouvement de caméra rendait la boucle visible) ;
  - adresse avec empreinte (`empreinte()`).
- L'affiche (première image) sert de photo : `src/assets/images/cabinet/hp-org-*.jpg`.

### Chargement (comme les vidéos d'ambiance des programmes)

- La photo s'affiche d'abord. La vidéo ne se charge qu'après le premier geste de la visiteuse, et seulement quand son bloc approche de l'écran.
- Elle se fond sur la photo une fois lancée, et se met en pause hors de l'écran.
- Jamais en mouvement réduit, en économie de données ni en 2G/3G.
- Si la lecture est refusée, la photo reste.
- Le composant `components/VideoAmbiance.astro` porte la photo, la vidéo et ce script, pour toutes les vidéos de la section.

## Appels à l'action

- **Libellé principal** de la section : « Échanger sur votre projet » (`organisations.json` → `contact.bouton`). Il est repris :
  - en haut de page ;
  - dans les bandeaux ;
  - dans le Leadership Lab (bouton plein, doré) ;
  - en fin de page ;
  - dans la dernière pièce du film en parcours organisation.
- L'en-tête et le menu gardent « Prendre rendez-vous » (libellé plus court).
- **Deux bandeaux vidéo** plein écran. Chacun porte une phrase courte, le bouton doré et le lien « Télécharger la brochure (PDF) ». Phrases éditables (`organisations.json` → `bandeaux`) :
  1. avant le parcours collectif : « Un parcours collectif conçu pour votre organisation : six ateliers, et d'autres thématiques possibles. »
  2. après les engagements : « Chaque dispositif commence par une compréhension de votre contexte et de vos enjeux. »
- **Brochure** : `public/brochure-executive-leadership-health.pdf` (la brochure du 15/10/2026 telle quelle, 4 Mo).
  - Le lien est en `download`, avec poids et format indiqués.
  - Aussi en haut de page et en fin de page.
  - **À remplacer** par une version corrigée par Huguette avant le lancement (coquilles, phrase tronquée, « normes RSE »).

## Vérifications

- Construction sans erreur.
- axe-core 0 violation (`/organisations/`, accueil en profil organisation).
- Contrastes mesurés sur les bandeaux vidéo.
- 1440 px et 390 px.
- Vidéos : chargées seulement après un geste, en pause hors de l'écran, absentes en mouvement réduit.
