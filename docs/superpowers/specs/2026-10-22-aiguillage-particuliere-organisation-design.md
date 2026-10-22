# Aiguillage « Une particulière / Une organisation » — design

Date : 22/10/2026 · Validé par Sady (conversation du 22/10/2026) · Branche `organisations-b2b-b2g`

## But

Dès la première image du site, la visiteuse indique si elle vient comme **particulière** ou pour une **organisation**. Tout le reste en découle : les pièces du film présentent les services de ce profil, l'accueil sous le film bascule, et le bouton de l'en-tête suit le choix sur tout le site.

## Décisions

| Sujet | Décision |
|---|---|
| Où | Sur la 1re image du film (le couloir), dans la légende d'ouverture, sous les textes actuels (inchangés) |
| Libellés | « Vous êtes… » · **Une particulière** · **Une organisation** |
| Sans choix | Parcours particulière (l'actuel) : défiler sans cliquer suffit |
| Après le clic | Le choix s'applique et le film avance doucement jusqu'à « Bienvenue » |
| Mémoire | `sessionStorage` (clé `pamojah-profil`), pour la visite, comme `pamojah-film-vu` : pas de cookie, rien à ajouter au bandeau |
| Arrivée directe sur `/organisations/` | Profil « organisation » si aucun choix n'a encore été fait |
| Hors périmètre | Nouvelle vidéo ; version B2B des autres pages (Consultation, programmes, L'architecte…) |

## Ce qui change

### 1. Le profil (tout le site)

- Un script en ligne dans le `<head>` (`Base.astro`) lit `pamojah-profil` et pose `data-profil="organisation"` sur `<html>` avant l'affichage (pas de clignotement). Sans attribut = particulière.
- Deux règles globales (`global.css`) : un élément `data-pour="organisation"` n'est affiché qu'en profil organisation, un élément `data-pour="particuliere"` seulement sinon.
- Tout lien `data-choisir-profil="organisation|particuliere"` change le profil (script global dans `Base.astro`) :
  - sur l'accueil, le changement se fait sur place (film ou haut de l'accueil) ;
  - ailleurs, le lien suit son adresse.
- Chaque lien a une vraie adresse : sans JavaScript, « Une organisation » mène à `/organisations/` et « Une particulière » à `/#bienvenue`.

### 2. Le film

- **Légende d'ouverture** : sous les textes actuels, « Vous êtes… » et les deux choix (style `bouton bouton--contour`). Le choix en cours est signalé (`aria-current="true"`), et un message discret (`aria-live`) annonce le parcours choisi.
- **Une légende B2B par pièce**, avec le même calage que la légende B2C de la pièce (même clé `data-legende`), marquée `data-pour="organisation"`. Les légendes B2C sont marquées `data-pour="particuliere"`.

| Pièce (clé) | Particulière (inchangé) | Organisation |
|---|---|---|
| salon (`bilan-de-soi`) | Bilan de soi | Accompagnement individuel · consultations de souveraineté exécutive |
| table de réunion (`madame-la-ceo`) | Madame la CEO | Parcours collectif · six ateliers |
| bureau exécutif (`leadership-durable`) | Leadership durable | Audit stratégique · restitution et feuille de route |
| bureau d'accueil (`consultation`) | Consultation d'Axe · Réserver | Executive Leadership & Health · Leadership Lab · « Prendre rendez-vous » · « Découvrir le dispositif » |

- Clic sur un choix pendant que le film tourne : défilement doux jusqu'au temps de « Bienvenue » (fonction inverse du rythme du montage). En mouvement réduit : pas d'animation, on va directement à `#bienvenue`.

### 3. L'accueil sous le film

- `#bienvenue` devient un conteneur qui englobe deux versions : la version particulière (contenu actuel, `data-pour="particuliere"`) et la version organisation (`data-pour="organisation"`).
- La version organisation est le **même composant** que la page `/organisations/` : `components/Organisations.astro` (une source, un seul endroit à modifier dans Keystatic).
  - Sur la page : entrée avec la photo de l'escalier.
  - Sur l'accueil : entrée sur fond noir, sans photo (le film vient de passer).
- En tête de chaque version, un lien discret pour changer : « Vous représentez une organisation ? » / « Vous êtes une particulière ? ».

### 4. L'en-tête et le menu

- Le bouton de l'en-tête existe en deux versions (`data-pour`) :
  - particulière : « Consultation d'Axe » / « Réserver », inchangé ;
  - organisation : « Prendre rendez-vous » / « Contact », qui ouvre l'email prérempli.
- Le bouton du bas du menu plein écran suit la même règle.
- L'email prérempli est construit à un seul endroit : `data/organisations.ts`.

### 5. Contenus éditables

`contenu/organisations.json` reçoit deux blocs, éditables dans Keystatic :

- `aiguillage` : la question, les deux libellés, les deux liens de changement ;
- `film` : les quatre légendes B2B, chacune avec surtitre, nom, devise, texte et ligne finale.

## Accessibilité et robustesse

- Les choix sont de vrais liens, atteignables au clavier. Après un choix sur l'accueil, le focus va vers la suite (`#bienvenue` ou la légende « Bienvenue »).
- Sans JavaScript ou en mouvement réduit, l'affiche fixe montre l'ouverture avec la question, et les liens fonctionnent.
- Contenu masqué en `display: none` : rien n'est lu par les lecteurs d'écran ni chargé (images paresseuses).
- Les moteurs de recherche voient la version particulière par défaut, et `/organisations/` reste une page à part entière.

## Vérifications

- Construction sans erreur. axe-core WCAG 2.2 AA à 0 violation sur l'accueil (dans les deux profils), sur `/organisations/` et sur une page intérieure.
- Parcours testés dans le navigateur (1440 px et 390 px) :
  - choix organisation : légendes B2B dans chaque pièce, accueil B2B, bouton de l'en-tête, rechargement de la page ;
  - retour au profil particulière par le lien du haut de l'accueil ;
  - mouvement réduit ;
  - arrivée directe sur `/organisations/` puis clic sur le logo.
