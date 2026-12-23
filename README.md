# ODart — site de l'artiste

Site vitrine statique d'**ODart** (pop art, street art, digital art, mixed art),
artiste né en 1982 sur les bords de la rade de Toulon.

- Instagram : [@odart3](https://www.instagram.com/odart3/)
- Artsper : [page artiste](https://www.artsper.com/fr/artistes-contemporains/france/92007/odart)
- Galerie : Studio Tangerine

## Contenu

- `index.html` — Accueil : hero, carousel des 62 œuvres, aperçus catalogue/prix
  et artiste, portes vers les autres pages
- `oeuvres.html` — catalogue filtrable 19 œuvres avec statuts de disponibilité
  prudents, grille des prix publics constatés en décembre 2026 sur Artsper /
  Artalistic / galeries partenaires (filtrable disponibles/vendues), séries
- `chez-vous.html` — « Voir chez vous » (import ou prise de photo directe,
  choix parmi les 62 œuvres, cadre noir ou sans cadre, pincement tactile ;
  photo traitée uniquement dans le navigateur ; œuvre présélectionnable
  via `?oeuvre=c:N` ou `?oeuvre=d:N`)
- `artiste.html` — biographie, photos d'atelier, journal d'atelier
- `galeries.html` — galeries et plateformes, expositions, réassurance achat
  (certificat / encadrement / livraison)
- `sur-mesure.html` — création sur mesure avec brief guidé, contact,
  liste d'attente sans envoi
- `sitemap.xml`, `robots.txt` — référencement des six pages
- Navigation commune (page active marquée, menu mobile), pied de page commun,
  bascule FR/EN sur chaque page avec choix conservé (localStorage), effets de
  défilement sobres (révélations, parallaxe douce, en-tête condensé,
  progression de lecture, compteurs). Les anciennes ancres de la version
  monopage (`#oeuvres`, `#chez-vous`…) redirigent vers les nouvelles pages.
- `css/style.css` — direction éditoriale blanc cassé / bleu profond / or
- `js/main.js` — carousel, filtres, lightbox, projection « chez vous »
  (glisser-déplacer + échelle), journal, formulaires « message copiable »
  (aucun envoi automatique, aucune donnée transmise), i18n FR/EN
- `assets-hero.js` + `assets-carousel-*.js`, `assets-oeuvres-*.js`,
  `assets-atelier.js` — les 89 images du site (dont deux photos d'ODart dans son atelier, fournies par un proche) en WebP base64 (data URIs),
  exposées via `window.ODART_IMAGES`. Seul le chunk hero est chargé d'emblée ;
  les autres sont demandés paresseusement quand l'image approche de l'écran
  (IntersectionObserver), pour un premier affichage léger sur mobile.
  Aucun fichier image binaire : le dépôt ne contient que du texte.
- `favicon.svg` — monogramme OD blanc cassé / bleu profond / or.

## Déploiement Vercel

Aucun build nécessaire, c'est du HTML/CSS/JS vanilla.

1. Importer le dépôt GitHub dans [Vercel](https://vercel.com/new).
2. Framework Preset : **Other**. Build Command : laisser vide.
   Output Directory : laisser la racine du dépôt.
3. Déployer. Chaque push sur `main` redéploiera automatiquement.

En local, ouvrir simplement `index.html` dans un navigateur,
ou servir le dossier : `python3 -m http.server`.

## Note

Maquette en attente de validation de l'artiste. Les photos proviennent de son
compte Instagram public ; les prix affichés sont les prix publics constatés
en décembre 2026 sur Artsper et chez les galeries partenaires, susceptibles
d'évoluer et à confirmer auprès de l'artiste ou de la galerie.
