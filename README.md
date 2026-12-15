# ODart — site de l'artiste

Site vitrine statique d'**ODart** (pop art, street art, digital art, mixed art),
artiste né en 1982 sur les bords de la rade de Toulon.

- Instagram : [@odart3](https://www.instagram.com/odart3/)
- Artsper : [page artiste](https://www.artsper.com/fr/artistes-contemporains/france/92007/odart)
- Galerie : Studio Tangerine

## Contenu

- `index.html` — page unique (hero, carousel des 62 œuvres, catalogue filtrable,
  séries, artiste/atelier, création sur mesure, contact)
- `css/style.css` — direction éditoriale blanc cassé / bleu profond / or
- `js/main.js` — carousel, filtres, lightbox, formulaire « message copiable »
  (aucun envoi automatique)
- `assets-data-1.js` à `assets-data-4.js` — les 87 images du site embarquées
  en base64 (data URIs), exposées via `window.ODART_IMAGES`.
  Aucun fichier image binaire : le dépôt ne contient que du texte.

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
compte Instagram public ; les prix affichés sont ceux constatés sur
Artsper / Studio Tangerine et sont susceptibles d'évoluer.
