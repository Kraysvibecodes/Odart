/* ODart — site statique, aucune dépendance.
   Les images sont embarquées en WebP base64 dans des chunks texte
   (assets-hero.js chargé d'emblée ; les autres assets-*.js à la demande,
   quand l'image approche de l'écran). Map window.ODART_IMAGES : clé -> data URI.
   Aucune donnée du visiteur n'est transmise : photo « chez vous », brief
   sur mesure et liste d'attente restent dans le navigateur. */
(function () {
  "use strict";
  var IMAGES = window.ODART_IMAGES || {};
  /* Chunks d'images chargés paresseusement (clé -> fichier) */
  var CHUNKS = {
    "assets-atelier.js": ["oeuvres/atelier-mickey-chevalet", "oeuvres/main-dessin-regard", "oeuvres/main-dessin-portrait", "oeuvres/portrait-tablette", "oeuvres/artiste-dos-veste", "oeuvres/interieur-barils", "oeuvres/artiste-atelier-1", "oeuvres/artiste-atelier-2"],
    "assets-carousel-0.js": ["carousel/04", "carousel/05", "carousel/06", "carousel/07"],
    "assets-carousel-1.js": ["carousel/08", "carousel/09", "carousel/10", "carousel/11", "carousel/12", "carousel/13", "carousel/14", "carousel/15"],
    "assets-carousel-2.js": ["carousel/16", "carousel/17", "carousel/18", "carousel/20", "carousel/21", "carousel/22", "carousel/23", "carousel/24"],
    "assets-carousel-3.js": ["carousel/25", "carousel/26", "carousel/27", "carousel/28", "carousel/29", "carousel/30", "carousel/31", "carousel/32"],
    "assets-carousel-4.js": ["carousel/33", "carousel/34", "carousel/35", "carousel/36", "carousel/37", "carousel/38", "carousel/39", "carousel/40"],
    "assets-carousel-5.js": ["carousel/41", "carousel/42", "carousel/43", "carousel/44", "carousel/45", "carousel/46", "carousel/47", "carousel/48"],
    "assets-carousel-6.js": ["carousel/49", "carousel/50", "carousel/51", "carousel/52", "carousel/53", "carousel/54", "carousel/55", "carousel/56"],
    "assets-carousel-7.js": ["carousel/57", "carousel/58", "carousel/59", "carousel/60", "carousel/61", "carousel/62"],
    "assets-oeuvres-1.js": ["oeuvres/contemplation", "oeuvres/birth-of-medusa", "oeuvres/renaissance", "oeuvres/monopoly-street", "oeuvres/women-of-the-world", "oeuvres/thousands-fight", "oeuvres/masters-of-the-world", "oeuvres/am-i-a-boy", "oeuvres/dreamer"],
    "assets-oeuvres-2.js": ["oeuvres/not-a-liar", "oeuvres/peaky-scrooge", "oeuvres/double-trouble", "oeuvres/scrooge-daddy", "oeuvres/the-one-and-only", "oeuvres/i-need-your-money", "oeuvres/lion", "oeuvres/vuitton-scrooge", "oeuvres/barils-hermes-chanel"]
  };
  var CHUNK_PAR_CLE = {};
  Object.keys(CHUNKS).forEach(function (fichier) {
    CHUNKS[fichier].forEach(function (cle) { CHUNK_PAR_CLE[cle] = fichier; });
  });
  var chunksEnCours = {};
  function chargerChunk(fichier) {
    if (!chunksEnCours[fichier]) {
      chunksEnCours[fichier] = new Promise(function (resolve) {
        var script = document.createElement("script");
        script.src = fichier;
        script.onload = function () { IMAGES = window.ODART_IMAGES || IMAGES; resolve(); };
        script.onerror = function () { resolve(); };
        document.head.appendChild(script);
      });
    }
    return chunksEnCours[fichier];
  }
  /* Renvoie une promesse de data URI pour la clé (charge le chunk si besoin) */
  function assurerImage(cle) {
    if (IMAGES[cle]) return Promise.resolve(IMAGES[cle]);
    var fichier = CHUNK_PAR_CLE[cle];
    if (!fichier) return Promise.resolve("");
    return chargerChunk(fichier).then(function () { return IMAGES[cle] || ""; });
  }
  function poserImage(img, cle) {
    img.dataset.cle = cle;
    assurerImage(cle).then(function (src) {
      if (src && img.dataset.cle === cle) img.src = src;
    });
  }
  /* Chargement paresseux : le chunk n'est demandé que lorsque l'image
     approche de la zone visible (700 px de marge, horizontal compris
     pour le carousel). */
  var observateurImages = ("IntersectionObserver" in window)
    ? new IntersectionObserver(function (entrees) {
        entrees.forEach(function (entree) {
          if (entree.isIntersecting) {
            observateurImages.unobserve(entree.target);
            poserImage(entree.target, entree.target.dataset.cle);
          }
        });
      }, { rootMargin: "700px 700px" })
    : null;
  function imageDifferee(img, cle) {
    img.dataset.cle = cle;
    if (IMAGES[cle]) { img.src = IMAGES[cle]; return; }
    if (observateurImages) observateurImages.observe(img);
    else poserImage(img, cle);
  }
  var langue = "fr";
  try {
    var langueSauvee = window.localStorage.getItem("odart-langue");
    if (langueSauvee === "en" || langueSauvee === "fr") langue = langueSauvee;
  } catch (e) { /* stockage indisponible : français par défaut */ }

  /* ---------- Textes FR / EN ---------- */
  var T = {
    fr: {
      navAccueil: "Accueil", navDefile: "Le défilé", navOeuvres: "Œuvres", navChezVous: "Chez vous", navArtiste: "L'artiste", navGaleries: "Galeries", navSurMesure: "Sur mesure",
      apercuOeuvresTitre: "Œuvres choisies & disponibles",
      apercuOeuvresIntro: "Dix-neuf pièces numérotées façon cartels de galerie, et les œuvres proposées en galerie avec leurs prix publics constatés sur Artsper. Les pièces vendues sont signalées comme telles.",
      apercuOeuvresBouton: "Voir le catalogue et les prix",
      apercuArtisteBouton: "Découvrir l'artiste et son journal",
      apercuPagesSurTitre: "Explorer", apercuPagesTitre: "Le site, en quelques portes",
      apercuChezVous: "Importez ou prenez une photo de votre intérieur et accrochez-y une œuvre, à la bonne échelle.",
      apercuGaleries: "Studio Tangerine, Artsper, Artalistic : galeries, expositions et conditions d'acquisition.",
      apercuSurMesure: "Portrait, toile pop ou customisation : décrivez votre idée, le message à l'artiste se prépare tout seul.",
      heroSurTitre: "Toulon — Naples · Pop art · Street art",
      heroAccroche: "Une ode à la vie, à la joie<br>et à la liberté.",
      heroIntro: "Digital art, mixed art, portraits et icônes de la pop culture : des œuvres comme des partitions, où se mêlent rythme, émotion et mouvement, entre la rade de Toulon et la lumière de Naples.",
      heroBouton1: "Voir le défilé des œuvres", heroBouton2: "Voir une œuvre chez vous",
      heroVertical: "Né en 1982 · Rade de Toulon",
      defileTitre: "Toute l'œuvre, en un défilé",
      defileIntro: "Soixante-deux pièces, des premiers dessins au crayon aux grandes toiles récentes. Faites défiler, cliquez pour agrandir.",
      catSurTitre: "Catalogue", catTitre: "Œuvres choisies",
      catIntro: "Une sélection numérotée, façon cartels de galerie. Les prix indiqués sont les prix publics constatés sur Artsper et chez les galeries partenaires ; les pièces vendues sont signalées comme telles. Pour les autres, prix sur demande.",
      fToutes: "Toutes", fPortraits: "Portraits & figures", fPop: "Pop & street", fEditions: "Éditions limitées", fObjets: "Objets & déco",
      fDispo: "Disponibilité :", fTousStatuts: "Tous statuts",
      statutArtsper: "Disponible sur Artsper", statutEdition: "Édition limitée", statutDemande: "Disponibilité sur demande",
      statutVendue: "Vendue",
      catVide: "Aucune œuvre ne correspond à ces filtres.", prixDemande: "Prix sur demande", voirChezVous: "Voir chez vous",
      dispoSurTitre: "Prix publics", dispoTitre: "Œuvres disponibles",
      dispoIntro: "Les œuvres proposées en galerie, avec leurs prix publics constatés sur Artsper, Artalistic et chez les galeries partenaires. Cliquez sur la source pour voir la fiche d'origine.",
      dispoToutes: "Toutes", dispoDisponibles: "Disponibles", dispoVendues: "Vendues",
      dispoDisponible: "Disponible", voirSur: "Voir sur",
      dispoNote: "Prix publics constatés en décembre 2026 sur Artsper et chez les galeries partenaires (Studio Tangerine, Artalistic, ArtMajeur) ; ils sont susceptibles d'évoluer et restent à confirmer auprès de l'artiste ou de la galerie avant toute acquisition.",
      cvSurTitre: "Projection", cvTitre: "Voir l'œuvre chez vous",
      cvIntro: "Chargez une photo de votre mur, choisissez une œuvre, déplacez-la et réglez sa taille. Tout se passe dans votre navigateur : votre photo n'est envoyée nulle part.",
      cvOeuvre: "Œuvre (catalogue et défilé complet)", cvPhoto: "Photo de votre intérieur", cvImporter: "Importer une photo", cvPrendre: "Prendre une photo",
      cvPhotoNote: "Depuis votre galerie, ou directement avec l'appareil photo. La photo reste dans votre navigateur.",
      cvCadre: "Cadre", cvCadreNoir: "Cadre noir", cvSansCadre: "Sans cadre",
      cvRetirer: "Retirer la photo", cvTaille: "Taille de l'œuvre",
      cvLargeurMur: "Largeur du mur photographié (cm, pour l'échelle)",
      cvAide: "Glissez l'œuvre sur la photo pour la placer, pincez à deux doigts pour la redimensionner. Sans photo, un mur neutre de démonstration est utilisé.",
      cvEchelleConnue: function (titre, l, h, affiche) { return titre + " mesure " + l + " × " + h + " cm. À l'écran, elle occupe environ " + affiche + " cm de large sur votre mur : ajustez le curseur jusqu'à approcher " + l + " cm pour une échelle fidèle."; },
      cvEchelleInconnue: function (titre, affiche) { return "Dimensions de " + titre + " non connues : à l'écran, elle occupe environ " + affiche + " cm de large sur votre mur (échelle indicative, à confirmer avec l'artiste)."; },
      seriesSurTitre: "Séries", seriesTitre: "Des mondes qui se répondent",
      serie1: "Des visages de femmes du monde entier, voilés de matière, de motifs et de fragments d'ailleurs. La série la plus contemplative d'ODart.",
      serie2: "Scrooge en maître du monde, couronné d'or et d'ironie : une satire tendre du luxe, de l'argent et de ceux qui le thésaurisent.",
      serie3: "Monopoly, Mickey, Donald, Basquiat, Warhol : les icônes de la pop culture passées au tamis du street art et du billet de banque.",
      artSurTitre: "L'artiste", artTitre: "Né sur les bords de la plus belle rade d'Europe",
      artP1: "ODart naît en <strong>1982</strong>, sur les bords de la rade de Toulon. Son pseudonyme s'impose naturellement, formé des initiales de son nom : ODart, comme une <em>ode à la vie, à la joie et à la liberté</em>.",
      artCitation: "« Le monde est un poème sous le regard d'un enfant. »",
      artP2: "Cette phrase résonne comme un fil conducteur dans son parcours : il aborde la création avec la curiosité et la sensibilité d'un explorateur, dans un émerveillement permanent face à un monde en perpétuelle mutation.",
      artP3: "<strong>Autodidacte</strong>, il délaisse costumes et conventions pour plonger dans un univers qui le fascine depuis l'enfance. Porté par une passion insatiable pour le cinéma, les sports, la pop culture, la géopolitique et les voyages, il s'ouvre à toutes les formes d'expression : de la légèreté d'une esquisse à la densité d'une toile, chaque œuvre devient une partition, une musique visuelle.",
      artP4: "Ses œuvres sont présentées par la galerie <strong>Studio Tangerine</strong> et sur <a href=\"https://www.artsper.com/fr/artistes-contemporains/france/92007/odart\" target=\"_blank\" rel=\"noopener\">Artsper</a>.",
      atelier0: "ODart dans son atelier, entouré de ses toiles.", atelier7: "Deux autres grandes toiles, présentées à l'atelier.",
      atelierAlt0: "ODart debout dans son atelier entre deux grandes toiles encadrées, Scrooge pilote et personnage Monopoly",
      atelierAlt7: "ODart dans son atelier entre deux grandes toiles Scrooge encadrées, haut-de-forme et keffieh vert",
      journalUneDate: "À l'atelier", journalUneTitre: "Entre ses toiles, les dernières grandes pièces",
      statOeuvres: "œuvres en défilé", statNaissance: "né à Toulon", statPeriode: "cinq ans de création",
      atelier1: "À l'atelier, une toile en cours sur le chevalet.", atelier2: "« Dessine-moi un regard… »",
      atelier3: "Portrait en cours, d'après modèle.", atelier4: "Dessin au trait, tenu à la main.",
      atelier5: "Les barils, pièces de décoration.", atelier6: "Customisation : une veste peinte, portée en soirée.",
      galSurTitre: "Galeries & plateformes", galTitre: "Où voir et acquérir ses œuvres",
      gal1Type: "Galerie", gal1: "La galerie qui présente ODart et ses œuvres en vente.",
      gal2Type: "Plateforme", gal2: "Sa page artiste : œuvres, prix et acquisition en ligne.",
      gal3Type: "Plateforme", gal3: "Biographie et œuvres présentées via Studio Tangerine.",
      expoTitre: "Expositions", expoTexte: "La liste des expositions passées et à venir sera complétée avec l'artiste.",
      rea1Titre: "Certificat d'authenticité",
      rea1: "À confirmer selon l'œuvre : demandez à l'artiste ou à la galerie le certificat qui accompagne la pièce avant l'acquisition.",
      rea2Titre: "Encadrement",
      rea2: "Certaines pièces sont présentées encadrées, d'autres prêtes à accrocher : l'encadrement éventuel est à confirmer selon l'œuvre.",
      rea3Titre: "Livraison",
      rea3: "Pour les ventes via Artsper, la livraison suit les conditions de la plateforme ; en direct, les modalités sont à convenir avec l'artiste ou la galerie.",
      journalSurTitre: "Journal d'atelier", journalTitre: "Dernières pièces",
      journalIntro: "Les publications récentes de l'artiste, de la plus récente à la plus ancienne. Cliquez pour voir le post d'origine.",
      smSurTitre: "Création sur mesure", smTitre: "Un projet, une pièce unique",
      smIntro: "Portrait, toile pop, customisation d'un objet ou d'un vêtement : décrivez votre idée, le site prépare un message prêt à envoyer à l'artiste via Instagram. Rien n'est transmis automatiquement.",
      smEx1: "Customisation de vêtement — veste peinte portée en soirée",
      smEx2: "Objets décorés — barils Hermès / Chanel",
      smEx3: "Toiles originales — pièce en cours à l'atelier",
      smEtape1T: "1. Échange", smEtape1: "Vous décrivez votre idée avec le brief ci-dessous, l'artiste vous répond sur la faisabilité.",
      smEtape2T: "2. Proposition", smEtape2: "Format, technique, tarif et délai sont convenus ensemble avant de commencer.",
      smEtape3T: "3. Création", smEtape3: "La pièce prend forme à l'atelier ; le délai exact est à confirmer avec l'artiste selon le projet.",
      smEtape4T: "4. Livraison", smEtape4: "Remise ou expédition de la pièce terminée, modalités à convenir ensemble.",
      smNom: "Votre nom", smNomPh: "Prénom Nom", smType: "Type de pièce",
      smType1: "Toile originale", smType2: "Portrait", smType3: "Édition limitée",
      smType4: "Customisation (objet, vêtement…)", smType5: "Autre projet",
      smFormat: "Format envisagé", smFormat0: "À définir ensemble", smFormat5: "Grand format / sur mesure",
      smTheme: "Thème", smThemePh: "Ex. portrait, pop culture, Méditerranée…",
      smBudget: "Budget indicatif", smBudget0: "À discuter", smBudget1: "Moins de 500 €", smBudget4: "Plus de 2 000 €",
      smDimensions: "Dimensions précises (si connues)", smIdee: "Votre idée", smIdeePh: "Couleurs, références, délai souhaité…",
      smPreparer: "Préparer le message", smCopier: "Copier le message", smInstagram: "Ouvrir Instagram",
      smMessagePret: "Message prêt à envoyer",
      msgPrepare: "Message préparé : copiez-le puis envoyez-le à @odart3 sur Instagram.",
      msgCopie: "Message copié. Il ne reste plus qu'à le coller dans Instagram.",
      contactTitre: "Suivre & acquérir", contactArtsper: "Page artiste ODart",
      contactNote: "Œuvres présentées par la galerie Studio Tangerine. Pour toute demande d'acquisition ou de création sur mesure, contactez l'artiste via Instagram.",
      nlTitre: "Prévenez-moi des nouvelles œuvres",
      nlTexte: "La liste d'attente sera activée avec l'artiste. En attendant, préparez votre demande : rien n'est transmis automatiquement, vous l'envoyez vous-même via Instagram.",
      nlEmail: "Votre e-mail", nlBouton: "Préparer ma demande",
      nlPrepare: "Demande préparée : copiez-la puis envoyez-la à @odart3 sur Instagram. L'inscription automatique sera activée avec l'artiste.",
      footerLigne: "Pop art · Street art · Digital art · Mixed art — Toulon / Naples",
      footerMention: "Maquette en attente de validation de l'artiste — photos issues de son compte Instagram public.",
      lbLien: "Voir le post Instagram"
    },
    en: {
      navAccueil: "Home", navDefile: "The parade", navOeuvres: "Works", navChezVous: "In your home", navArtiste: "The artist", navGaleries: "Galleries", navSurMesure: "Bespoke",
      apercuOeuvresTitre: "Selected & available works",
      apercuOeuvresIntro: "Nineteen numbered pieces in the manner of gallery labels, plus the works offered through galleries with their public prices recorded on Artsper. Sold pieces are marked as such.",
      apercuOeuvresBouton: "See the catalogue and prices",
      apercuArtisteBouton: "Discover the artist and his journal",
      apercuPagesSurTitre: "Explore", apercuPagesTitre: "The site, through a few doors",
      apercuChezVous: "Import or take a photo of your interior and hang a work on it, at the right scale.",
      apercuGaleries: "Studio Tangerine, Artsper, Artalistic: galleries, exhibitions and acquisition terms.",
      apercuSurMesure: "Portrait, pop canvas or customisation: describe your idea and the message to the artist writes itself.",
      heroSurTitre: "Toulon — Naples · Pop art · Street art",
      heroAccroche: "An ode to life, to joy<br>and to freedom.",
      heroIntro: "Digital art, mixed art, portraits and pop-culture icons: works like musical scores, where rhythm, emotion and movement intertwine, between the harbour of Toulon and the light of Naples.",
      heroBouton1: "See the parade of works", heroBouton2: "See a work in your home",
      heroVertical: "Born in 1982 · Harbour of Toulon",
      defileTitre: "The whole body of work, in one parade",
      defileIntro: "Sixty-two pieces, from the first pencil drawings to the recent large canvases. Scroll through, click to enlarge.",
      catSurTitre: "Catalogue", catTitre: "Selected works",
      catIntro: "A numbered selection, like gallery labels. Prices shown are the public prices recorded on Artsper and with partner galleries; sold pieces are marked as such. For the others, price on request.",
      fToutes: "All", fPortraits: "Portraits & figures", fPop: "Pop & street", fEditions: "Limited editions", fObjets: "Objects & decor",
      fDispo: "Availability:", fTousStatuts: "All statuses",
      statutArtsper: "Available on Artsper", statutEdition: "Limited edition", statutDemande: "Availability on request",
      statutVendue: "Sold",
      catVide: "No work matches these filters.", prixDemande: "Price on request", voirChezVous: "See it in your home",
      dispoSurTitre: "Public prices", dispoTitre: "Available works",
      dispoIntro: "Works offered through galleries, with their public prices recorded on Artsper, Artalistic and with partner galleries. Click the source to see the original listing.",
      dispoToutes: "All", dispoDisponibles: "Available", dispoVendues: "Sold",
      dispoDisponible: "Available", voirSur: "View on",
      dispoNote: "Public prices recorded in December 2026 on Artsper and with partner galleries (Studio Tangerine, Artalistic, ArtMajeur); they may change and remain to be confirmed with the artist or the gallery before any acquisition.",
      cvSurTitre: "Preview", cvTitre: "See the work in your home",
      cvIntro: "Upload a photo of your wall, choose a work, move it and adjust its size. Everything happens in your browser: your photo is never sent anywhere.",
      cvOeuvre: "Work (catalogue and full parade)", cvPhoto: "Photo of your interior", cvImporter: "Import a photo", cvPrendre: "Take a photo",
      cvPhotoNote: "From your gallery, or straight from the camera. The photo stays in your browser.",
      cvCadre: "Frame", cvCadreNoir: "Black frame", cvSansCadre: "No frame",
      cvRetirer: "Remove photo", cvTaille: "Size of the work",
      cvLargeurMur: "Width of the photographed wall (cm, for scale)",
      cvAide: "Drag the work over the photo to place it, pinch with two fingers to resize it. Without a photo, a neutral demonstration wall is used.",
      cvEchelleConnue: function (titre, l, h, affiche) { return titre + " measures " + l + " × " + h + " cm. On screen it spans about " + affiche + " cm on your wall: adjust the slider until it approaches " + l + " cm for a true-to-life scale."; },
      cvEchelleInconnue: function (titre, affiche) { return "Dimensions of " + titre + " are not known: on screen it spans about " + affiche + " cm on your wall (indicative scale, to confirm with the artist)."; },
      seriesSurTitre: "Series", seriesTitre: "Worlds that answer one another",
      serie1: "Faces of women from all over the world, veiled in matter, patterns and fragments from elsewhere. ODart's most contemplative series.",
      serie2: "Scrooge as master of the world, crowned in gold and irony: a tender satire of luxury, money and those who hoard it.",
      serie3: "Monopoly, Mickey, Donald, Basquiat, Warhol: pop-culture icons filtered through street art and banknotes.",
      artSurTitre: "The artist", artTitre: "Born on the shores of Europe's most beautiful harbour",
      artP1: "ODart was born in <strong>1982</strong>, on the shores of the harbour of Toulon. His pseudonym came naturally, formed from the initials of his name: ODart, like an <em>ode to life, to joy and to freedom</em>.",
      artCitation: "\u201CThe world is a poem through a child's eyes.\u201D",
      artP2: "That line runs through his journey like a guiding thread: he approaches creation with the curiosity and sensitivity of an explorer, in permanent wonder at a world in perpetual change.",
      artP3: "<strong>Self-taught</strong>, he left suits and conventions behind to dive into a world that has fascinated him since childhood. Driven by an insatiable passion for cinema, sport, pop culture, geopolitics and travel, he embraces every form of expression: from the lightness of a sketch to the density of a canvas, each work becomes a score, a visual music.",
      artP4: "His works are presented by the <strong>Studio Tangerine</strong> gallery and on <a href=\"https://www.artsper.com/fr/artistes-contemporains/france/92007/odart\" target=\"_blank\" rel=\"noopener\">Artsper</a>.",
      atelier0: "ODart in his studio, surrounded by his canvases.", atelier7: "Two more large canvases, presented in the studio.",
      atelierAlt0: "ODart standing in his studio between two large framed canvases, pilot Scrooge and a Monopoly character",
      atelierAlt7: "ODart in his studio between two large framed Scrooge canvases, top hat and green keffiyeh",
      journalUneDate: "In the studio", journalUneTitre: "Among his canvases, the latest large pieces",
      statOeuvres: "works in the parade", statNaissance: "born in Toulon", statPeriode: "five years of creation",
      atelier1: "In the studio, a canvas in progress on the easel.", atelier2: "\u201CDraw me a gaze…\u201D",
      atelier3: "Portrait in progress, from a model.", atelier4: "Line drawing, held in hand.",
      atelier5: "The barrels, decorative pieces.", atelier6: "Customisation: a painted jacket, worn for an evening out.",
      galSurTitre: "Galleries & platforms", galTitre: "Where to see and acquire his works",
      gal1Type: "Gallery", gal1: "The gallery presenting ODart and his works for sale.",
      gal2Type: "Platform", gal2: "His artist page: works, prices and online acquisition.",
      gal3Type: "Platform", gal3: "Biography and works presented via Studio Tangerine.",
      expoTitre: "Exhibitions", expoTexte: "The list of past and upcoming exhibitions will be completed with the artist.",
      rea1Titre: "Certificate of authenticity",
      rea1: "To confirm depending on the work: ask the artist or the gallery for the certificate accompanying the piece before acquiring it.",
      rea2Titre: "Framing",
      rea2: "Some pieces are shown framed, others ready to hang: framing is to confirm depending on the work.",
      rea3Titre: "Delivery",
      rea3: "For sales through Artsper, delivery follows the platform's terms; for direct sales, arrangements are to be agreed with the artist or the gallery.",
      journalSurTitre: "Studio journal", journalTitre: "Latest pieces",
      journalIntro: "The artist's recent posts, from newest to oldest. Click to see the original post.",
      smSurTitre: "Bespoke creation", smTitre: "A project, a unique piece",
      smIntro: "Portrait, pop canvas, customised object or garment: describe your idea and the site prepares a message ready to send to the artist via Instagram. Nothing is transmitted automatically.",
      smEx1: "Garment customisation — painted jacket worn for an evening out",
      smEx2: "Decorated objects — Hermès / Chanel barrels",
      smEx3: "Original canvases — piece in progress in the studio",
      smEtape1T: "1. Conversation", smEtape1: "You describe your idea with the brief below; the artist replies on feasibility.",
      smEtape2T: "2. Proposal", smEtape2: "Format, technique, price and timing are agreed together before starting.",
      smEtape3T: "3. Creation", smEtape3: "The piece takes shape in the studio; the exact timing is to confirm with the artist depending on the project.",
      smEtape4T: "4. Delivery", smEtape4: "Hand-over or shipping of the finished piece, arrangements to be agreed together.",
      smNom: "Your name", smNomPh: "First Last", smType: "Type of piece",
      smType1: "Original canvas", smType2: "Portrait", smType3: "Limited edition",
      smType4: "Customisation (object, garment…)", smType5: "Other project",
      smFormat: "Envisaged format", smFormat0: "To define together", smFormat5: "Large format / bespoke",
      smTheme: "Theme", smThemePh: "E.g. portrait, pop culture, Mediterranean…",
      smBudget: "Indicative budget", smBudget0: "To discuss", smBudget1: "Under €500", smBudget4: "Over €2,000",
      smDimensions: "Exact dimensions (if known)", smIdee: "Your idea", smIdeePh: "Colours, references, desired timing…",
      smPreparer: "Prepare the message", smCopier: "Copy the message", smInstagram: "Open Instagram",
      smMessagePret: "Message ready to send",
      msgPrepare: "Message ready: copy it and send it to @odart3 on Instagram.",
      msgCopie: "Message copied. Just paste it into Instagram.",
      contactTitre: "Follow & acquire", contactArtsper: "ODart artist page",
      contactNote: "Works presented by the Studio Tangerine gallery. For any acquisition or bespoke request, contact the artist via Instagram.",
      nlTitre: "Tell me about new works",
      nlTexte: "The waiting list will be activated with the artist. In the meantime, prepare your request: nothing is transmitted automatically, you send it yourself via Instagram.",
      nlEmail: "Your e-mail", nlBouton: "Prepare my request",
      nlPrepare: "Request ready: copy it and send it to @odart3 on Instagram. Automatic sign-up will be activated with the artist.",
      footerLigne: "Pop art · Street art · Digital art · Mixed art — Toulon / Naples",
      footerMention: "Mock-up awaiting the artist's approval — photos from his public Instagram account.",
      lbLien: "See the Instagram post"
    }
  };
  function t(cle) { return T[langue][cle] || T.fr[cle] || cle; }

  /* Anciennes ancres de la version monopage : rediriger vers la bonne page */
  (function () {
    var page = window.location.pathname.split("/").pop() || "index.html";
    if (page !== "index.html" && page !== "") return;
    var ancres = { "#oeuvres": "oeuvres.html", "#disponibles": "oeuvres.html#disponibles",
      "#series": "oeuvres.html#series", "#chez-vous": "chez-vous.html",
      "#artiste": "artiste.html", "#journal": "artiste.html#journal",
      "#galeries": "galeries.html", "#sur-mesure": "sur-mesure.html", "#contact": "sur-mesure.html#contact" };
    var cible = ancres[window.location.hash];
    if (cible) window.location.replace(cible);
  })();

  /* Menu mobile */
  var burger = document.getElementById("nav-burger");
  var menuNav = document.getElementById("nav-menu");
  if (burger && menuNav) {
    burger.addEventListener("click", function () {
      var ouvert = menuNav.classList.toggle("ouvert");
      burger.setAttribute("aria-expanded", ouvert ? "true" : "false");
      burger.classList.toggle("ouvert", ouvert);
    });
    menuNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        menuNav.classList.remove("ouvert");
        burger.classList.remove("ouvert");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Images statiques du HTML (hero, séries, atelier, exemples) */
  document.querySelectorAll("img[data-img]").forEach(function (img) {
    imageDifferee(img, img.getAttribute("data-img"));
  });

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lbImage = document.getElementById("lightbox-image");
  var lbTitre = document.getElementById("lightbox-titre");
  var lbLien = document.getElementById("lightbox-lien");
  function ouvrirLightbox(cle, titre, url) {
    if (!lightbox || !lbImage) return;
    poserImage(lbImage, cle);
    lbImage.alt = titre;
    lbTitre.textContent = titre;
    if (url) { lbLien.href = url; lbLien.hidden = false; }
    else { lbLien.hidden = true; }
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function fermerLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lbImage.src = "";
    document.body.style.overflow = "";
  }
  var lbFermer = document.getElementById("lightbox-fermer");
  if (lbFermer) lbFermer.addEventListener("click", fermerLightbox);
  if (lightbox) lightbox.addEventListener("click", function (e) { if (e.target === lightbox) fermerLightbox(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && lightbox && !lightbox.hidden) fermerLightbox(); });


  /* ---------- Effets de défilement (sobres, une seule fois) ---------- */
  var mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var observateurRevelation = ("IntersectionObserver" in window && !mouvementReduit)
    ? new IntersectionObserver(function (entrees) {
        entrees.forEach(function (entree) {
          if (entree.isIntersecting) {
            entree.target.classList.add("visible");
            observateurRevelation.unobserve(entree.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" })
    : null;
  function observerRevelation(el) {
    if (!el) return;
    if (observateurRevelation) observateurRevelation.observe(el);
    else el.classList.add("visible");
  }
  document.querySelectorAll(".section-tete, .serie, .atelier figure, .galerie-carte, .reassurance article, .sm-exemples figure, .sm-etapes li, .journal-une, .artiste-texte, .expositions, .apercu-grille figure, .apercu-artiste-photo, .apercu-artiste-texte").forEach(function (el, i) {
    el.classList.add("reveal");
    el.style.transitionDelay = ((i % 3) * 90) + "ms";
    observerRevelation(el);
  });
  /* En-tête condensé + filet de progression + parallaxe douce */
  var nav = document.querySelector(".nav");
  var progression = document.getElementById("progression-lecture");
  var parallaxes = mouvementReduit ? [] : Array.prototype.slice.call(
    document.querySelectorAll(".hero-image img, .atelier-portrait img, .journal-une img"));
  var scrollEnAttente = false;
  function majScroll() {
    scrollEnAttente = false;
    var y = window.scrollY || 0;
    if (nav) nav.classList.toggle("compacte", y > 60);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (progression) progression.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    parallaxes.forEach(function (img) {
      var r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      var centre = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      img.style.transform = "translateY(" + (centre * -18).toFixed(1) + "px) scale(1.07)";
    });
  }
  window.addEventListener("scroll", function () {
    if (!scrollEnAttente) { scrollEnAttente = true; requestAnimationFrame(majScroll); }
  }, { passive: true });
  majScroll();
  /* Compteurs animés du hero */
  document.querySelectorAll("[data-compteur]").forEach(function (el) {
    var cible = parseInt(el.getAttribute("data-compteur"), 10);
    if (mouvementReduit || !("IntersectionObserver" in window)) { el.textContent = cible; return; }
    var obs = new IntersectionObserver(function (entrees) {
      if (!entrees[0].isIntersecting) return;
      obs.disconnect();
      var debut = null, duree = 1200, depart = cible > 500 ? cible - 44 : 0;
      function pas(ts) {
        if (!debut) debut = ts;
        var p = Math.min(1, (ts - debut) / duree);
        el.textContent = Math.round(depart + (cible - depart) * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(pas);
      }
      requestAnimationFrame(pas);
    }, { threshold: 0.4 });
    obs.observe(el);
  });

  /* ---------- Carousel : toute l'œuvre ---------- */
  var DEFILE = [{"img": "carousel/00", "titre": "JUNGL$", "annee": "2025", "url": "https://www.instagram.com/p/DRhTpSKiIx1/"}, {"img": "carousel/01", "titre": "Contemplation", "annee": "2025", "url": "https://www.instagram.com/p/DPBibZ4CKGT/"}, {"img": "carousel/02", "titre": "Birth of Medusa", "annee": "2025", "url": "https://www.instagram.com/p/DF49gk9Mb_G/"}, {"img": "carousel/03", "titre": "Renaissance", "annee": "2025", "url": "https://www.instagram.com/p/DFvCVpfM007/"}, {"img": "carousel/04", "titre": "Composition figurative", "annee": "2024", "url": "https://www.instagram.com/p/DD10E2psO4I/"}, {"img": "carousel/05", "titre": "Personnage Monopoly", "annee": "2024", "url": "https://www.instagram.com/p/DCl1oqzsBnK/"}, {"img": "carousel/06", "titre": "Portrait féminin", "annee": "2024", "url": "https://www.instagram.com/p/DCl1GXzMVTn/"}, {"img": "carousel/07", "titre": "Scrooge, street art", "annee": "2024", "url": "https://www.instagram.com/p/DCl0ginMwk0/"}, {"img": "carousel/08", "titre": "Portrait aux toucans", "annee": "2024", "url": "https://www.instagram.com/p/C_aUSyTMW9R/"}, {"img": "carousel/09", "titre": "Monopoly Street — édition limitée", "annee": "2024", "url": "https://www.instagram.com/p/C7oYruVsEiO/"}, {"img": "carousel/10", "titre": "Women of the World", "annee": "2024", "url": "https://www.instagram.com/p/C7UOFY1imbJ/"}, {"img": "carousel/11", "titre": "Thousands Fight — édition limitée", "annee": "2024", "url": "https://www.instagram.com/p/C68qnyMsYCA/"}, {"img": "carousel/12", "titre": "Women of the World", "annee": "2024", "url": "https://www.instagram.com/p/C4X8fiVCqk3/"}, {"img": "carousel/13", "titre": "Masters of the World", "annee": "2024", "url": "https://www.instagram.com/p/C4WF95usYtG/"}, {"img": "carousel/14", "titre": "Masters of the World", "annee": "2024", "url": "https://www.instagram.com/p/C4WFmfmMQof/"}, {"img": "carousel/15", "titre": "Donald, pop art", "annee": "2024", "url": "https://www.instagram.com/p/C4V9TScMyvV/"}, {"img": "carousel/16", "titre": "Master of the World", "annee": "2023", "url": "https://www.instagram.com/p/Cz3rhB8McZj/"}, {"img": "carousel/17", "titre": "Master of the World", "annee": "2023", "url": "https://www.instagram.com/p/Cz3pbkDMhkp/"}, {"img": "carousel/18", "titre": "Am I a Boy?!", "annee": "2023", "url": "https://www.instagram.com/p/Ct2DlDisUQa/"}, {"img": "carousel/20", "titre": "Women of the World — Italian Eternity", "annee": "2024", "url": "https://www.instagram.com/reel/C3z2uCPsn8t/"}, {"img": "carousel/21", "titre": "Women of the World", "annee": "2023", "url": "https://www.instagram.com/reel/C1CwKVUsr1I/"}, {"img": "carousel/22", "titre": "Women of the World", "annee": "2023", "url": "https://www.instagram.com/reel/CthWNvjOgGT/"}, {"img": "carousel/23", "titre": "Portrait au crayon", "annee": "2022", "url": "https://www.instagram.com/reel/CmypgUfIjUB/"}, {"img": "carousel/24", "titre": "Dreamer", "annee": "2023", "url": "https://www.instagram.com/p/CoUv3NJMXy6/"}, {"img": "carousel/25", "titre": "Not a Liar", "annee": "2022", "url": "https://www.instagram.com/p/CmyrcMeML6l/"}, {"img": "carousel/26", "titre": "70's VS 90's", "annee": "2022", "url": "https://www.instagram.com/p/CjDCi-fMMFU/"}, {"img": "carousel/27", "titre": "Création digitale", "annee": "2022", "url": "https://www.instagram.com/p/CjBcQlQsMQa/"}, {"img": "carousel/28", "titre": "Peaky Scrooge", "annee": "2022", "url": "https://www.instagram.com/p/Cd8KRYdMKYk/"}, {"img": "carousel/29", "titre": "Double Trouble", "annee": "2022", "url": "https://www.instagram.com/p/Cbz-so-su9U/"}, {"img": "carousel/30", "titre": "Scrooge Daddy", "annee": "2022", "url": "https://www.instagram.com/p/Cbz-QgGsVuT/"}, {"img": "carousel/31", "titre": "Donald — Money", "annee": "2022", "url": "https://www.instagram.com/p/CZZhEyuM2uo/"}, {"img": "carousel/32", "titre": "Statue pop art", "annee": "2022", "url": "https://www.instagram.com/p/CYwHzyhsWdN/"}, {"img": "carousel/33", "titre": "Zeus Is Back", "annee": "2022", "url": "https://www.instagram.com/p/CYqn7k_s8LZ/"}, {"img": "carousel/34", "titre": "Selfie", "annee": "2021", "url": "https://www.instagram.com/p/CXvkuxjsLNG/"}, {"img": "carousel/35", "titre": "Mickey noir et blanc, à l'atelier", "annee": "2021", "url": "https://www.instagram.com/p/CXdnKl5Mp-a/"}, {"img": "carousel/36", "titre": "The One and Only", "annee": "2021", "url": "https://www.instagram.com/p/CXL-a1qMQuW/"}, {"img": "carousel/37", "titre": "Mickey, pop art", "annee": "2021", "url": "https://www.instagram.com/p/CWtTxa-MgLv/"}, {"img": "carousel/38", "titre": "Love Is Alchemy", "annee": "2021", "url": "https://www.instagram.com/p/CWa7z_nsj7x/"}, {"img": "carousel/39", "titre": "Portrait au crayon", "annee": "2021", "url": "https://www.instagram.com/p/CWaxONSsxCK/"}, {"img": "carousel/40", "titre": "Love Addict", "annee": "2021", "url": "https://www.instagram.com/p/CWWPoWjMir9/"}, {"img": "carousel/41", "titre": "Portrait au crayon", "annee": "2021", "url": "https://www.instagram.com/p/CWT6NK5soTU/"}, {"img": "carousel/42", "titre": "Love at the First Sight", "annee": "2021", "prix": "800 €", "url": "https://www.instagram.com/p/CVx8hQoMq00/"}, {"img": "carousel/43", "titre": "So Girly", "annee": "2021", "prix": "800 €", "url": "https://www.instagram.com/p/CVs5U-ssHdJ/"}, {"img": "carousel/44", "titre": "I Need Your Money", "annee": "2021", "url": "https://www.instagram.com/p/CVGgLZbMlKW/"}, {"img": "carousel/45", "titre": "Aéro Supreme Rainbow", "annee": "2021", "url": "https://www.instagram.com/p/CUu1pe-M9G9/"}, {"img": "carousel/46", "titre": "Baril Rainbow Chanel", "annee": "2021", "url": "https://www.instagram.com/p/CUu1PdQM4jq/"}, {"img": "carousel/47", "titre": "Chanel Combo", "annee": "2021", "url": "https://www.instagram.com/p/CUSwVlPMGQ-/"}, {"img": "carousel/48", "titre": "Lion", "annee": "2021", "url": "https://www.instagram.com/p/CT4bKPBslLO/"}, {"img": "carousel/49", "titre": "Joker", "annee": "2021", "url": "https://www.instagram.com/p/CTnYI4Zsii9/"}, {"img": "carousel/50", "titre": "Composition abstraite", "annee": "2021", "url": "https://www.instagram.com/p/CTaStSbs-dr/"}, {"img": "carousel/51", "titre": "Dessine-moi un regard", "annee": "2021", "url": "https://www.instagram.com/p/CSxP_11sRJl/"}, {"img": "carousel/52", "titre": "Portrait au trait", "annee": "2021", "url": "https://www.instagram.com/p/CSr9SMxsJE2/"}, {"img": "carousel/53", "titre": "Scrooge Vuitton", "annee": "2021", "url": "https://www.instagram.com/p/CPJv5lvslvk/"}, {"img": "carousel/54", "titre": "Amore, pop culture", "annee": "2021", "url": "https://www.instagram.com/p/CMF2Ohvl_Uv/"}, {"img": "carousel/55", "titre": "Scrooge sur chevalet", "annee": "2021", "url": "https://www.instagram.com/p/CL7gsE4laaE/"}, {"img": "carousel/56", "titre": "Scrooge Vuitton, fond jaune", "annee": "2021", "url": "https://www.instagram.com/p/CLuaKy9FMd6/"}, {"img": "carousel/57", "titre": "Fuck Your Love", "annee": "2021", "url": "https://www.instagram.com/p/CLhr93VFpUU/"}, {"img": "carousel/58", "titre": "Tommy Shelby, dessin", "annee": "2021", "url": "https://www.instagram.com/p/CKbvWDVl1Xj/"}, {"img": "carousel/59", "titre": "Combo Hermès vs Chanel", "annee": "2020", "url": "https://www.instagram.com/p/CIDhKOXFWIo/"}, {"img": "carousel/60", "titre": "Tommy Shelby", "annee": "2020", "url": "https://www.instagram.com/p/CHGDKAvh4-p/"}, {"img": "carousel/61", "titre": "Joker, dessin", "annee": "2020", "url": "https://www.instagram.com/p/CHGCi2rhxL7/"}, {"img": "carousel/62", "titre": "Capitalism Great Again", "annee": "2020", "url": "https://www.instagram.com/p/CHFrFHhBW6g/"}];
  var piste = document.getElementById("carousel-piste");
  var compteur = document.getElementById("carousel-actuel");
  var progression = document.getElementById("carousel-progression-remplissage");
  if (piste && compteur && progression) {
  DEFILE.forEach(function (oeuvre, i) {
    var figure = document.createElement("figure");
    figure.className = "slide";
    var img = document.createElement("img");
    img.alt = oeuvre.titre + " (" + oeuvre.annee + "), œuvre d'ODart";
    if (i > 1) img.loading = "lazy";
    var legende = document.createElement("figcaption");
    legende.innerHTML =
      '<span><span class="slide-numero">N° ' + String(i + 1).padStart(2, "0") + " / " + DEFILE.length + '</span><br>' +
      '<span class="slide-titre"></span></span>' +
      '<span class="slide-droite"><span class="slide-annee">' + oeuvre.annee + "</span>" +
      (oeuvre.prix ? '<span class="slide-prix">' + oeuvre.prix + "</span>" : "") + "</span>";
    legende.querySelector(".slide-titre").textContent = oeuvre.titre;
    figure.appendChild(img);
    figure.appendChild(legende);
    imageDifferee(img, oeuvre.img);
    figure.addEventListener("click", function () {
      ouvrirLightbox(oeuvre.img, oeuvre.titre + " — " + oeuvre.annee, oeuvre.url);
    });
    piste.appendChild(figure);
  });
  var slides = piste.children;
  function indexActuel() {
    var centre = piste.scrollLeft + piste.clientWidth / 2;
    var meilleur = 0, distanceMin = Infinity;
    for (var i = 0; i < slides.length; i++) {
      var milieu = slides[i].offsetLeft + slides[i].offsetWidth / 2;
      var d = Math.abs(milieu - centre);
      if (d < distanceMin) { distanceMin = d; meilleur = i; }
    }
    return meilleur;
  }
  function allerA(index) {
    index = Math.max(0, Math.min(DEFILE.length - 1, index));
    /* Ne déplacer que la piste horizontale du carousel, jamais la page :
       scrollIntoView ferait aussi défiler verticalement la fenêtre pour
       ramener la slide à l'écran (bug signalé : la page revenait sur le
       carousel à chaque avance automatique). On calcule donc la position
       horizontale cible dans le conteneur et on défile uniquement lui. */
    var slide = slides[index];
    var rectPiste = piste.getBoundingClientRect();
    var rectSlide = slide.getBoundingClientRect();
    var gauche = piste.scrollLeft + (rectSlide.left - rectPiste.left)
      - (piste.clientWidth - slide.offsetWidth) / 2;
    piste.scrollTo({ left: gauche, behavior: mouvementReduit ? "auto" : "smooth" });
  }
  function majCompteur() {
    var i = indexActuel();
    compteur.textContent = String(i + 1).padStart(2, "0");
    progression.style.width = ((i + 1) / DEFILE.length * 100) + "%";
  }
  var ticking = false;
  piste.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () { majCompteur(); ticking = false; });
    }
  }, { passive: true });
  document.getElementById("carousel-prec").addEventListener("click", function () { allerA(indexActuel() - 1); });
  document.getElementById("carousel-suiv").addEventListener("click", function () { allerA(indexActuel() + 1); });
  piste.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); allerA(indexActuel() + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); allerA(indexActuel() - 1); }
  });
  var enPause = false;
  /* Pause aussi quand le carousel est hors de l'écran : inutile d'avancer
     (et de charger les images) pendant que l'utilisateur lit ailleurs. */
  var carouselVisible = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entrees) {
      carouselVisible = entrees[0].isIntersecting;
    }, { threshold: 0.1 }).observe(piste);
  }
  setInterval(function () {
    if (enPause || !carouselVisible || (lightbox && !lightbox.hidden) || document.hidden) return;
    var i = indexActuel();
    allerA(i >= DEFILE.length - 1 ? 0 : i + 1);
  }, 4500);
  ["mouseenter", "touchstart", "focusin"].forEach(function (evt) {
    piste.addEventListener(evt, function () { enPause = true; }, { passive: true });
  });
  ["mouseleave", "touchend", "focusout"].forEach(function (evt) {
    piste.addEventListener(evt, function () { enPause = false; }, { passive: true });
  });
  majCompteur();
  }

  /* ---------- Catalogue avec statuts ----------
     Statuts prudents : « artsper » seulement quand un prix public est constaté
     (relevé de décembre 2026, Artsper / Artalistic / galeries partenaires),
     « edition » quand la légende Instagram dit édition limitée,
     « vendue » seulement quand la galerie l'indique, sinon « demande ».
     Aucun prix inventé : sans prix public, « Prix sur demande ». */
  var CATALOGUE = [
    { img: "oeuvres/jungl", titre: "JUNGL$", annee: "2025", cat: "portraits", statut: "demande", details: "Portrait en collage floral, papillons et billets", detailsEn: "Floral collage portrait, butterflies and banknotes" },
    { img: "oeuvres/contemplation", titre: "Contemplation", annee: "2025", cat: "portraits", statut: "demande", details: "Portrait voilé, matière et lumière", detailsEn: "Veiled portrait, matter and light" },
    { img: "oeuvres/birth-of-medusa", titre: "Birth of Medusa", annee: "2025", cat: "portraits", statut: "demande", details: "Méduse de pierre, serpents et or patiné", detailsEn: "Stone Medusa, snakes and patinated gold" },
    { img: "oeuvres/renaissance", titre: "Renaissance", annee: "2025", cat: "portraits", statut: "demande", details: "Visage sculptural craquelé, grand format", detailsEn: "Cracked sculptural face, large format" },
    { img: "oeuvres/monopoly-street", titre: "Monopoly Street", annee: "2024", cat: "editions", statut: "edition", details: "Édition limitée", detailsEn: "Limited edition" },
    { img: "oeuvres/women-of-the-world", titre: "Women of the World", annee: "2024", cat: "portraits", statut: "demande", details: "Série Women of the World, pièce encadrée", detailsEn: "Women of the World series, framed piece" },
    { img: "oeuvres/thousands-fight", titre: "Thousands Fight", annee: "2024", cat: "editions", statut: "edition", details: "Édition limitée, hommage Basquiat / Warhol", detailsEn: "Limited edition, tribute to Basquiat / Warhol" },
    { img: "oeuvres/masters-of-the-world", titre: "Masters of the World", annee: "2024", cat: "pop", statut: "demande", details: "Série Masters of the World, Scrooge sur fond d'or", detailsEn: "Masters of the World series, Scrooge on gold" },
    { img: "oeuvres/am-i-a-boy", titre: "Am I a Boy?!", annee: "2023", cat: "pop", statut: "demande", details: "Dessin noir et blanc, grand format encadré", detailsEn: "Black-and-white drawing, large framed format" },
    { img: "oeuvres/dreamer", titre: "Dreamer", annee: "2023", cat: "pop", statut: "demande", details: "Mickey en couleurs, toile originale", detailsEn: "Mickey in colour, original canvas" },
    { img: "oeuvres/not-a-liar", titre: "Not a Liar", annee: "2022", cat: "pop", statut: "artsper", details: "Aérosol et acrylique · 80 × 60 cm", detailsEn: "Spray paint and acrylic · 80 × 60 cm", prix: "1 300 €", dims: [80, 60] },
    { img: "oeuvres/peaky-scrooge", titre: "Peaky Scrooge", annee: "2022", cat: "pop", statut: "demande", details: "Toile originale · 80 × 80 cm", detailsEn: "Original canvas · 80 × 80 cm", dims: [80, 80] },
    { img: "oeuvres/double-trouble", titre: "Double Trouble", annee: "2022", cat: "pop", statut: "artsper", details: "Technique mixte sur toile · 80 × 60 cm", detailsEn: "Mixed media on canvas · 80 × 60 cm", prix: "1 300 €", dims: [80, 60] },
    { img: "oeuvres/scrooge-daddy", titre: "Scrooge Daddy", annee: "2022", cat: "pop", statut: "artsper", details: "Aérosol et acrylique · 80 × 80 cm", detailsEn: "Spray paint and acrylic · 80 × 80 cm", prix: "1 300 €", dims: [80, 80] },
    /* Vendue (Artsper + ArtMajeur) ; dernier prix constaté 890 USD, prix EUR non confirmé : aucun prix EUR affiché. */
    { img: "oeuvres/the-one-and-only", titre: "The One and Only", annee: "2021", cat: "pop", statut: "vendue", details: "Acrylique sur toile · 116 × 73 cm", detailsEn: "Acrylic on canvas · 116 × 73 cm", prix: "Dernier prix constaté : 890 USD", prixEn: "Last recorded price: USD 890", dims: [116, 73] },
    /* Vendue sur Artsper (out of stock), prix constaté 650 €. */
    { img: "oeuvres/i-need-your-money", titre: "I Need Your Money", annee: "2021", cat: "pop", statut: "vendue", details: "Aérosol et acrylique · 80 × 60 cm", detailsEn: "Spray paint and acrylic · 80 × 60 cm", prix: "650 €", dims: [80, 60] },
    { img: "oeuvres/lion", titre: "Lion", annee: "2021", cat: "portraits", statut: "demande", details: "Portrait animalier, bleu et or", detailsEn: "Animal portrait, blue and gold" },
    { img: "oeuvres/vuitton-scrooge", titre: "Scrooge Vuitton", annee: "2021", cat: "pop", statut: "demande", details: "Pop art, luxe et dérision", detailsEn: "Pop art, luxury and irony" },
    { img: "oeuvres/barils-hermes-chanel", titre: "Barils Hermès / Chanel", annee: "2020", cat: "objets", statut: "demande", details: "Barils décorés, pièces de décoration", detailsEn: "Decorated barrels, decorative pieces" }
  ];
  var catalogue = document.getElementById("catalogue");
  var filtreCat = "toutes", filtreStatut = "tous";
  function libelleStatut(statut) {
    return statut === "artsper" ? t("statutArtsper")
      : statut === "edition" ? t("statutEdition")
      : statut === "vendue" ? t("statutVendue")
      : t("statutDemande");
  }
  function rendreCatalogue() {
    if (!catalogue) return;
    catalogue.innerHTML = "";
    var visibles = 0;
    CATALOGUE.forEach(function (oeuvre, i) {
      if (filtreCat !== "toutes" && oeuvre.cat !== filtreCat) return;
      if (filtreStatut !== "tous" && oeuvre.statut !== filtreStatut) return;
      visibles++;
      var article = document.createElement("article");
      article.className = "oeuvre reveal";
      observerRevelation(article);
      var img = document.createElement("img");
      img.alt = oeuvre.titre + " (" + oeuvre.annee + "), œuvre d'ODart";
      img.loading = "lazy";
      imageDifferee(img, oeuvre.img);
      img.addEventListener("click", function () {
        ouvrirLightbox(oeuvre.img, oeuvre.titre + " — " + oeuvre.annee, null);
      });
      var cartel = document.createElement("div");
      cartel.className = "oeuvre-cartel";
      cartel.innerHTML =
        '<p class="oeuvre-numero">N° ' + String(i + 1).padStart(2, "0") + "</p>" +
        "<h3></h3>" +
        '<p class="oeuvre-details">' + oeuvre.annee + " · " + (langue === "en" ? oeuvre.detailsEn : oeuvre.details) + "</p>" +
        '<p class="oeuvre-prix">' + ((langue === "en" && oeuvre.prixEn) ? oeuvre.prixEn : (oeuvre.prix || t("prixDemande"))) + "</p>" +
        '<span class="oeuvre-badge badge-' + oeuvre.statut + '">' + libelleStatut(oeuvre.statut) + "</span><br>" +
        '<a class="oeuvre-chez-vous" href="chez-vous.html?oeuvre=c:' + i + '">' + t("voirChezVous") + "</a>";
      cartel.querySelector("h3").textContent = oeuvre.titre;
      cartel.querySelector(".oeuvre-chez-vous").addEventListener("click", function (e) {
        if (document.getElementById("cv-scene")) { e.preventDefault(); choisirOeuvreChezVous(i); }
        /* sinon, le lien mène à chez-vous.html avec l'œuvre présélectionnée */
      });
      article.appendChild(img);
      article.appendChild(cartel);
      catalogue.appendChild(article);
    });
    var vide = document.getElementById("catalogue-vide");
    if (vide) vide.hidden = visibles > 0;
  }
  var filtresCat = document.getElementById("filtres");
  if (filtresCat) filtresCat.addEventListener("click", function (e) {
    var bouton = e.target.closest("button[data-filtre]");
    if (!bouton) return;
    this.querySelectorAll("button").forEach(function (b) { b.classList.remove("actif"); });
    bouton.classList.add("actif");
    filtreCat = bouton.dataset.filtre;
    rendreCatalogue();
  });
  var filtresStatut = document.getElementById("filtres-statut");
  if (filtresStatut) filtresStatut.addEventListener("click", function (e) {
    var bouton = e.target.closest("button[data-statut]");
    if (!bouton) return;
    this.querySelectorAll("button").forEach(function (b) { b.classList.remove("actif"); });
    bouton.classList.add("actif");
    filtreStatut = bouton.dataset.statut;
    rendreCatalogue();
  });

  /* ---------- Prix publics constatés (décembre 2026) ----------
     Relevé Artsper / Artalistic / Studio Tangerine / ArtMajeur, ligne par ligne.
     Pop'ice Givré volontairement exclue : attribuée à ODart par Artalistic mais
     à l'artiste 2mé sur Artsper, attribution à vérifier avant affichage.
     Money Money Money : dimensions Artsper 80 × 60 (Artalistic annonce 80 × 80,
     prix identique). Scrooge Daddy : orthographe du site conservée (la galerie
     écrit « Scrugge Daddy ») ; en vente 1 300 € sur Artalistic/Artsper, bien
     qu'ArtMajeur l'indique « pas à vendre ». Prix USD affichés tels que constatés,
     sans conversion inventée (prix EUR non confirmé). */
  var PRIX_PUBLICS = [
    { titre: "Old School, Mr Monopoly Tribute", annee: "", tech: "Peinture, acrylique, feuille d'or, résine · pièce unique · 125 × 94 cm encadrée", techEn: "Painting, acrylic, gold leaf, resin · unique piece · 125 × 94 cm framed", dims: "120 × 90 cm", prix: 4300, devise: "EUR", statut: "disponible", note: "3 870 € constaté en promotion Artsper", noteEn: "€3,870 recorded on promotion on Artsper", source: "Artsper", url: "https://www.artsper.com/fr/artistes-contemporains/france/92007/odart" },
    { titre: "To Be or not to Bit", annee: "2022", tech: "Peinture, aérosol et acrylique", techEn: "Painting, spray paint and acrylic", dims: "100 × 100 cm", prix: 1500, devise: "EUR", statut: "disponible", source: "Artalistic", url: "https://www.artalistic.com/en/artistes/france/607/odart" },
    { titre: "To Be or not to Bit", annee: "2022", tech: "Peinture", techEn: "Painting", dims: "80 × 80 cm", prix: 1300, devise: "EUR", statut: "disponible", source: "Artalistic", url: "https://www.artalistic.com/en/artistes/france/607/odart" },
    { titre: "Not a Liar", annee: "2022", tech: "Peinture, aérosol et acrylique", techEn: "Painting, spray paint and acrylic", dims: "80 × 60 cm", prix: 1300, devise: "EUR", statut: "disponible", source: "Artsper", url: "https://www.artsper.com/fr/oeuvres-d-art-contemporain/peinture/1731465/not-a-liar" },
    { titre: "Double Trouble", annee: "2022", tech: "Peinture, aérosol et acrylique", techEn: "Painting, spray paint and acrylic", dims: "80 × 60 cm", prix: 1300, devise: "EUR", statut: "disponible", source: "Artsper", url: "https://www.artsper.com/fr/oeuvres-d-art-contemporain/peinture/1731480/double-trouble" },
    { titre: "Money Money Money", annee: "2022", tech: "Peinture", techEn: "Painting", dims: "80 × 60 cm", prix: 1300, devise: "EUR", statut: "disponible", source: "Artsper", url: "https://www.artsper.com/fr/galeries-d-art/france/6324/studio-tangerine?section=artwork&page=2" },
    { titre: "Money Crash", annee: "2022", tech: "Peinture acrylique", techEn: "Acrylic painting", dims: "80 × 80 cm", prix: 1300, devise: "EUR", statut: "disponible", source: "Artsper", url: "https://www.artsper.com/fr/galeries-d-art/france/6324/studio-tangerine?section=artwork&page=2" },
    { titre: "Scrooge Daddy", annee: "2022", tech: "Peinture, aérosol et acrylique", techEn: "Painting, spray paint and acrylic", dims: "80 × 80 cm", prix: 1300, devise: "EUR", statut: "disponible", source: "Artalistic", url: "https://www.artalistic.com/en/artistes/france/607/odart" },
    { titre: "Money Lover", annee: "2023", tech: "Peinture acrylique", techEn: "Acrylic painting", dims: "80 × 80 cm", prix: 800, devise: "EUR", statut: "disponible", source: "Artalistic", url: "https://www.artalistic.com/en/artistes/france/607/odart" },
    { titre: "Love at the First Sight", annee: "2021", tech: "Peinture acrylique", techEn: "Acrylic painting", dims: "80 × 80 cm", prix: 800, devise: "EUR", statut: "disponible", source: "Artsper", url: "https://www.artsper.com/us/contemporary-artworks/painting/1254660/love-at-the-first-sight" },
    { titre: "So Girl", annee: "2021", tech: "Peinture acrylique", techEn: "Acrylic painting", dims: "80 × 80 cm", prix: 800, devise: "EUR", statut: "disponible", source: "Artsper", url: "https://www.artsper.com/fr/galeries-d-art/france/6324/studio-tangerine?section=artwork&page=2" },
    { titre: "Love is dead", annee: "", tech: "Peinture", techEn: "Painting", dims: "80 × 80 cm", prix: 800, devise: "EUR", statut: "disponible", source: "Artsper", url: "https://www.artsper.com/fr/galeries-d-art/france/6324/studio-tangerine?section=artwork&page=2" },
    { titre: "I Need Your Money", annee: "2021", tech: "Peinture, aérosol et acrylique", techEn: "Painting, spray paint and acrylic", dims: "80 × 60 cm", prix: 650, devise: "EUR", statut: "vendue", source: "Artsper", url: "https://www.artsper.com/fr/oeuvres-d-art-contemporain/peinture/1244019/i-need-your-money" },
    { titre: "The One and Only", annee: "2021", tech: "Peinture acrylique", techEn: "Acrylic painting", dims: "116 × 73 cm", prix: 890, devise: "USD", statut: "vendue", note: "Dernier prix constaté, prix EUR non confirmé", noteEn: "Last recorded price, EUR price not confirmed", source: "Artsper", url: "https://www.artsper.com/fr/artistes-contemporains/france/92007/odart" },
    { titre: "Money splash", annee: "2023", tech: "Sculpture aluminium", techEn: "Aluminium sculpture", dims: "17 × 40 cm", prix: 380, devise: "EUR", statut: "disponible", source: "Artalistic", url: "https://www.artalistic.com/en/artistes/france/607/odart" },
    { titre: "Dream Rush", annee: "2023", tech: "Sculpture", techEn: "Sculpture", dims: "17 × 40 cm", prix: 380, devise: "EUR", statut: "disponible", source: "Artalistic", url: "https://www.artalistic.com/en/artistes/france/607/odart" },
    { titre: "Banksy Tribute", annee: "2023", tech: "Sculpture aluminium · édition limitée de 8", techEn: "Aluminium sculpture · limited edition of 8", dims: "17 × 40 cm", prix: 380, devise: "EUR", statut: "disponible", source: "Artsper", url: "https://www.artsper.com/fr/oeuvres-d-art-contemporain/sculpture/1774584/banksy-tribute" },
    { titre: "Oops!... I Did It Again", annee: "2022", tech: "Sculpture", techEn: "Sculpture", dims: "17 × 40 cm", prix: 380, devise: "EUR", statut: "disponible", source: "Artalistic", url: "https://www.artalistic.com/en/artistes/france/607/odart" },
    { titre: "Illusions", annee: "2022", tech: "Sculpture, aérosol et acrylique · édition limitée de 8", techEn: "Sculpture, spray paint and acrylic · limited edition of 8", dims: "17 × 40 cm", prix: 380, devise: "EUR", statut: "disponible", source: "Artsper", url: "https://www.artsper.com/fr/oeuvres-d-art-contemporain/sculpture/1644000/illusions" },
    { titre: "Money Lover (petit format)", titreEn: "Money Lover (small format)", annee: "2021", tech: "Peinture acrylique sur panneau", techEn: "Acrylic painting on panel", dims: "6,5 × 15 cm", dimsEn: "6.5 × 15 cm", prix: 350, devise: "EUR", statut: "disponible", source: "Artsper", url: "https://www.artsper.com/fr/galeries-d-art/france/6324/studio-tangerine?section=artwork&page=2" },
    { titre: "Money Pac", annee: "2021", tech: "Peinture acrylique sur panneau", techEn: "Acrylic painting on panel", dims: "6,5 × 15 cm", dimsEn: "6.5 × 15 cm", prix: 488, devise: "USD", statut: "disponible", note: "Prix EUR non confirmé", noteEn: "EUR price not confirmed", source: "ArtMajeur", url: "https://www.artmajeur.com/odart?view=grid&category=pei" },
    { titre: "What Else", annee: "2021", tech: "Peinture acrylique", techEn: "Acrylic painting", dims: "60 × 50 cm", prix: 814, devise: "USD", statut: "disponible", note: "Prix EUR non confirmé", noteEn: "EUR price not confirmed", source: "ArtMajeur", url: "https://www.artmajeur.com/odart?view=grid&category=pei" }
  ];
  var filtrePrix = "toutes";
  function formaterPrix(oeuvre) {
    if (langue === "en") {
      var montantEn = oeuvre.prix.toLocaleString("en-US");
      return oeuvre.devise === "USD" ? "USD " + montantEn : "€" + montantEn;
    }
    var montantFr = oeuvre.prix.toLocaleString("fr-FR");
    return oeuvre.devise === "USD" ? montantFr + " USD" : montantFr + " €";
  }
  function rendrePrix() {
    var grille = document.getElementById("prix-grille");
    if (!grille) return;
    grille.innerHTML = "";
    PRIX_PUBLICS.forEach(function (oeuvre, i) {
      if (filtrePrix !== "toutes" && oeuvre.statut !== filtrePrix) return;
      var article = document.createElement("article");
      article.className = "prix-cartel reveal" + (oeuvre.statut === "vendue" ? " prix-vendue" : "");
      observerRevelation(article);
      var details = [oeuvre.annee, langue === "en" ? oeuvre.techEn : oeuvre.tech,
        (langue === "en" && oeuvre.dimsEn) ? oeuvre.dimsEn : oeuvre.dims]
        .filter(function (x) { return x; }).join(" · ");
      var note = (langue === "en" && oeuvre.noteEn) ? oeuvre.noteEn : oeuvre.note;
      article.innerHTML =
        '<p class="oeuvre-numero">N° ' + String(i + 1).padStart(2, "0") + "</p>" +
        "<h3></h3>" +
        '<p class="oeuvre-details"></p>' +
        '<p class="oeuvre-prix">' + formaterPrix(oeuvre) + "</p>" +
        (note ? '<p class="prix-cartel-note"></p>' : "") +
        '<span class="oeuvre-badge ' + (oeuvre.statut === "vendue" ? "badge-vendue" : "badge-artsper") + '">' +
          (oeuvre.statut === "vendue" ? t("statutVendue") : t("dispoDisponible")) + "</span><br>" +
        '<a class="prix-source" href="' + oeuvre.url + '" target="_blank" rel="noopener">' +
          t("voirSur") + " " + oeuvre.source + " &#8599;</a>";
      article.querySelector("h3").textContent =
        (langue === "en" && oeuvre.titreEn) ? oeuvre.titreEn : oeuvre.titre;
      article.querySelector(".oeuvre-details").textContent = details;
      if (note) article.querySelector(".prix-cartel-note").textContent = note;
      grille.appendChild(article);
    });
  }
  var filtresPrix = document.getElementById("filtres-prix");
  if (filtresPrix) filtresPrix.addEventListener("click", function (e) {
    var bouton = e.target.closest("button[data-prix-filtre]");
    if (!bouton) return;
    this.querySelectorAll("button").forEach(function (b) { b.classList.remove("actif"); });
    bouton.classList.add("actif");
    filtrePrix = bouton.dataset.prixFiltre;
    rendrePrix();
  });

  /* ---------- Voir chez vous (100 % navigateur) ---------- */
  var cvScene = document.getElementById("cv-scene");
  var cvOeuvre = document.getElementById("cv-oeuvre");
  var cvChoix = document.getElementById("cv-choix");
  var cvEchelle = document.getElementById("cv-echelle");
  var cvLargeurMur = document.getElementById("cv-largeur-mur");
  var cvNote = document.getElementById("cv-echelle-note");
  var cvMurPhoto = document.getElementById("cv-mur-photo");
  var cvMurDemo = document.getElementById("cv-mur-demo");
  var cvFichier = document.getElementById("cv-fichier");
  var cvPhotoDirecte = document.getElementById("cv-photo-directe");
  var cvRetirer = document.getElementById("cv-retirer-photo");
  var cvCourante = null;
  /* Choix : les 19 du catalogue, puis les 62 du défilé complet */
  function ajouterOptionsCv() {
    if (!cvChoix) return;
    cvChoix.innerHTML = "";
    var groupeCat = document.createElement("optgroup");
    groupeCat.label = langue === "en" ? "Catalogue" : "Catalogue";
    CATALOGUE.forEach(function (oeuvre, i) {
      var option = document.createElement("option");
      option.value = "c:" + i;
      option.textContent = oeuvre.titre + " (" + oeuvre.annee + ")" + (oeuvre.dims ? " — " + oeuvre.dims[0] + " × " + oeuvre.dims[1] + " cm" : "");
      groupeCat.appendChild(option);
    });
    cvChoix.appendChild(groupeCat);
    var groupeDefile = document.createElement("optgroup");
    groupeDefile.label = langue === "en" ? "Full parade (62 works)" : "Défilé complet (62 œuvres)";
    DEFILE.forEach(function (oeuvre, i) {
      var option = document.createElement("option");
      option.value = "d:" + i;
      option.textContent = oeuvre.titre + " (" + oeuvre.annee + ")";
      groupeDefile.appendChild(option);
    });
    cvChoix.appendChild(groupeDefile);
    if (cvCourante) cvChoix.value = cvCourante.valeur;
  }
  function dimsConnues(titre) {
    for (var i = 0; i < CATALOGUE.length; i++) {
      if (CATALOGUE[i].titre === titre && CATALOGUE[i].dims) return CATALOGUE[i].dims;
    }
    return null;
  }
  function majEchelleNote() {
    if (!cvCourante || !cvNote || !cvLargeurMur || !cvEchelle) return;
    var mur = parseFloat(cvLargeurMur.value) || 300;
    var affiche = Math.round(mur * parseFloat(cvEchelle.value) / 100);
    cvNote.textContent = cvCourante.dims
      ? t("cvEchelleConnue")(cvCourante.titre, cvCourante.dims[0], cvCourante.dims[1], affiche)
      : t("cvEchelleInconnue")(cvCourante.titre, affiche);
  }
  function poserOeuvreChezVous(valeur, oeuvre) {
    if (!cvScene || !oeuvre) return;
    cvCourante = { valeur: valeur, img: oeuvre.img, titre: oeuvre.titre, annee: oeuvre.annee,
                   dims: oeuvre.dims || dimsConnues(oeuvre.titre) };
    cvChoix.value = valeur;
    imageDifferee(cvOeuvre, oeuvre.img);
    cvOeuvre.alt = oeuvre.titre + " (" + oeuvre.annee + ")";
    majEchelleNote();
  }
  function choisirOeuvreChezVous(i) { poserOeuvreChezVous("c:" + i, CATALOGUE[i]); }
  if (cvScene) {
  cvChoix.addEventListener("change", function () {
    var parts = this.value.split(":");
    var i = parseInt(parts[1], 10);
    if (parts[0] === "d") poserOeuvreChezVous(this.value, DEFILE[i]);
    else choisirOeuvreChezVous(i);
  });
  cvEchelle.addEventListener("input", function () {
    cvOeuvre.style.width = this.value + "%";
    majEchelleNote();
  });
  cvLargeurMur.addEventListener("input", majEchelleNote);
  /* Import depuis la galerie OU photo prise directement : même traitement,
     tout reste dans le navigateur. */
  function chargerPhotoMur(champ) {
    var fichier = champ.files && champ.files[0];
    if (!fichier) return;
    var lecteur = new FileReader();
    lecteur.onload = function () {
      cvMurPhoto.src = lecteur.result;
      cvMurPhoto.hidden = false;
      cvMurDemo.hidden = true;
      cvRetirer.hidden = false;
    };
    lecteur.readAsDataURL(fichier);
  }
  cvFichier.addEventListener("change", function () { chargerPhotoMur(this); });
  cvPhotoDirecte.addEventListener("change", function () { chargerPhotoMur(this); });
  cvRetirer.addEventListener("click", function () {
    cvMurPhoto.src = "";
    cvMurPhoto.hidden = true;
    cvMurDemo.hidden = false;
    cvRetirer.hidden = true;
    cvFichier.value = "";
    cvPhotoDirecte.value = "";
  });
  /* Cadre noir / sans cadre */
  var boutonCadreNoir = document.getElementById("cv-cadre-noir");
  var boutonSansCadre = document.getElementById("cv-sans-cadre");
  function majCadre(avecCadre) {
    cvOeuvre.classList.toggle("sans-cadre", !avecCadre);
    boutonCadreNoir.classList.toggle("actif", avecCadre);
    boutonSansCadre.classList.toggle("actif", !avecCadre);
  }
  boutonCadreNoir.addEventListener("click", function () { majCadre(true); });
  boutonSansCadre.addEventListener("click", function () { majCadre(false); });
  /* Glisser-déplacer (un doigt / souris) + pincement à deux doigts */
  var pointeurs = {};
  var glissement = null;
  var pincement = null;
  cvOeuvre.addEventListener("pointerdown", function (e) {
    pointeurs[e.pointerId] = { x: e.clientX, y: e.clientY };
    cvOeuvre.setPointerCapture(e.pointerId);
    var ids = Object.keys(pointeurs);
    if (ids.length === 2) {
      var a = pointeurs[ids[0]], b = pointeurs[ids[1]];
      pincement = { distance: Math.hypot(a.x - b.x, a.y - b.y), largeur: parseFloat(cvEchelle.value) };
      glissement = null;
    } else {
      var boite = cvOeuvre.getBoundingClientRect();
      glissement = { dx: e.clientX - boite.left, dy: e.clientY - boite.top };
    }
    e.preventDefault();
  });
  cvOeuvre.addEventListener("pointermove", function (e) {
    if (!pointeurs[e.pointerId]) return;
    pointeurs[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pointeurs);
    if (pincement && ids.length === 2) {
      var a = pointeurs[ids[0]], b = pointeurs[ids[1]];
      var ratio = Math.hypot(a.x - b.x, a.y - b.y) / pincement.distance;
      var largeur = Math.max(12, Math.min(85, pincement.largeur * ratio));
      cvEchelle.value = largeur;
      cvOeuvre.style.width = largeur + "%";
      majEchelleNote();
      return;
    }
    if (!glissement) return;
    var scene = cvScene.getBoundingClientRect();
    var x = (e.clientX - glissement.dx - scene.left) / scene.width * 100;
    var y = (e.clientY - glissement.dy - scene.top) / scene.height * 100;
    x = Math.max(-10, Math.min(95, x));
    y = Math.max(-10, Math.min(90, y));
    cvOeuvre.style.left = x + "%";
    cvOeuvre.style.top = y + "%";
  });
  ["pointerup", "pointercancel"].forEach(function (evt) {
    cvOeuvre.addEventListener(evt, function (e) {
      delete pointeurs[e.pointerId];
      if (Object.keys(pointeurs).length < 2) pincement = null;
      if (Object.keys(pointeurs).length === 0) glissement = null;
    });
  });
  ajouterOptionsCv();
  }

  /* ---------- Journal d'atelier : posts récents ---------- */
  var JOURNAL = [
    { img: "carousel/00", titre: "JUNGL$", date: "2025-11-26", url: "https://www.instagram.com/p/DRhTpSKiIx1/" },
    { img: "carousel/01", titre: "Contemplation", date: "2025-09-25", url: "https://www.instagram.com/p/DPBibZ4CKGT/" },
    { img: "carousel/02", titre: "Birth of Medusa", date: "2025-02-10", url: "https://www.instagram.com/p/DF49gk9Mb_G/" },
    { img: "carousel/03", titre: "Renaissance", date: "2025-02-06", url: "https://www.instagram.com/p/DFvCVpfM007/" },
    { img: "carousel/04", titre: "Composition figurative", date: "2024-12-21", url: "https://www.instagram.com/p/DD10E2psO4I/" },
    { img: "carousel/05", titre: "Personnage Monopoly", date: "2024-11-20", url: "https://www.instagram.com/p/DCl1oqzsBnK/" }
  ];
  function rendreJournal() {
    var grille = document.getElementById("journal-grille");
    if (!grille) return;
    grille.innerHTML = "";
    JOURNAL.forEach(function (entree) {
      var a = document.createElement("a");
      a.className = "journal-entree reveal";
      observerRevelation(a);
      a.href = entree.url;
      a.target = "_blank";
      a.rel = "noopener";
      var dateLisible = new Date(entree.date + "T12:00:00").toLocaleDateString(
        langue === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long", year: "numeric" });
      a.innerHTML = '<img alt="" loading="lazy"><span class="journal-date"></span><h3></h3>';
      imageDifferee(a.querySelector("img"), entree.img);
      a.querySelector("img").alt = entree.titre + ", œuvre d'ODart";
      a.querySelector(".journal-date").textContent = dateLisible;
      a.querySelector("h3").textContent = entree.titre;
      grille.appendChild(a);
    });
  }

  /* ---------- Sur mesure : brief guidé, message copiable, aucun envoi ---------- */
  var formulaire = document.getElementById("formulaire-sur-mesure");
  var blocMessage = document.getElementById("bloc-message");
  var messagePrepare = document.getElementById("message-prepare");
  var boutonCopier = document.getElementById("bouton-copier");
  var noteCopie = document.getElementById("note-copie");
  function copierTexte(zone, note) {
    function fait() { note.textContent = t("msgCopie"); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(zone.value).then(fait, function () {
        zone.select(); document.execCommand("copy"); fait();
      });
    } else {
      zone.select(); document.execCommand("copy"); fait();
    }
  }
  if (formulaire) formulaire.addEventListener("submit", function (e) {
    e.preventDefault();
    var nom = document.getElementById("champ-nom").value.trim();
    var type = document.getElementById("champ-type").value;
    var format = document.getElementById("champ-format").value;
    var theme = document.getElementById("champ-theme").value.trim();
    var budget = document.getElementById("champ-budget").value;
    var dimensions = document.getElementById("champ-dimensions").value.trim();
    var idee = document.getElementById("champ-idee").value.trim();
    var lignes;
    if (langue === "en") {
      lignes = ["Hello ODart,", "", "I am contacting you about a bespoke creation: " + type.toLowerCase() + "."];
      lignes.push("Envisaged format: " + format + ".");
      if (dimensions) lignes.push("Exact dimensions: " + dimensions + ".");
      if (theme) lignes.push("Theme: " + theme + ".");
      lignes.push("Indicative budget: " + budget + ".");
      if (idee) lignes.push("My idea: " + idee);
      lignes.push("", "Could you tell me whether this project is feasible, and the timing and price?");
      if (nom) lignes.push("", "Thank you,", nom);
    } else {
      lignes = ["Bonjour ODart,", "", "Je vous contacte pour une création sur mesure : " + type.toLowerCase() + "."];
      lignes.push("Format envisagé : " + format + ".");
      if (dimensions) lignes.push("Dimensions précises : " + dimensions + ".");
      if (theme) lignes.push("Thème : " + theme + ".");
      lignes.push("Budget indicatif : " + budget + ".");
      if (idee) lignes.push("Mon idée : " + idee);
      lignes.push("", "Pouvez-vous me dire si ce projet est réalisable, ainsi que le délai et le tarif ?");
      if (nom) lignes.push("", "Merci d'avance,", nom);
    }
    messagePrepare.value = lignes.join("\n");
    blocMessage.hidden = false;
    boutonCopier.hidden = false;
    noteCopie.textContent = t("msgPrepare");
  });
  if (boutonCopier) boutonCopier.addEventListener("click", function () { copierTexte(messagePrepare, noteCopie); });

  /* ---------- Liste d'attente : aucun envoi, message préparé ---------- */
  var formulaireNl = document.getElementById("formulaire-newsletter");
  var blocNl = document.getElementById("bloc-message-nl");
  var messageNl = document.getElementById("message-nl");
  var boutonCopierNl = document.getElementById("bouton-copier-nl");
  var noteNl = document.getElementById("note-nl");
  if (formulaireNl) formulaireNl.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = document.getElementById("champ-email").value.trim();
    messageNl.value = langue === "en"
      ? "Hello ODart,\n\nPlease let me know about your new works" + (email ? " at " + email : "") + ".\n\nThank you!"
      : "Bonjour ODart,\n\nPrévenez-moi de vos nouvelles œuvres" + (email ? " à l'adresse " + email : "") + ".\n\nMerci !";
    blocNl.hidden = false;
    boutonCopierNl.hidden = false;
    noteNl.textContent = t("nlPrepare");
  });
  if (boutonCopierNl) boutonCopierNl.addEventListener("click", function () { copierTexte(messageNl, noteNl); });

  /* ---------- Bascule FR / EN ---------- */
  var bascule = document.getElementById("bascule-langue");
  function appliquerLangue() {
    document.documentElement.lang = langue;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.placeholder = t(el.getAttribute("data-i18n-ph"));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      el.alt = t(el.getAttribute("data-i18n-alt"));
    });
    if (bascule) bascule.innerHTML = langue === "fr" ? "FR · <span>EN</span>" : "<span>FR</span> · EN";
    rendreCatalogue();
    rendrePrix();
    rendreJournal();
    ajouterOptionsCv();
    majEchelleNote();
  }
  if (bascule) bascule.addEventListener("click", function () {
    langue = langue === "fr" ? "en" : "fr";
    try { window.localStorage.setItem("odart-langue", langue); } catch (e) {}
    appliquerLangue();
  });

  /* Œuvre présélectionnée via ?oeuvre=c:10 ou ?oeuvre=d:3 (lien du catalogue),
     sinon Not a Liar, dimensions connues. Uniquement sur chez-vous.html. */
  if (document.getElementById("cv-scene")) {
    var param = null;
    try { param = new URLSearchParams(window.location.search).get("oeuvre"); } catch (e) {}
    var m = param && param.match(/^([cd]):(\d+)$/);
    if (m && m[1] === "d" && DEFILE[+m[2]]) poserOeuvreChezVous(param, DEFILE[+m[2]]);
    else if (m && CATALOGUE[+m[2]]) choisirOeuvreChezVous(+m[2]);
    else choisirOeuvreChezVous(10);
  }
  appliquerLangue();
  /* appliquerLangue reconstruit les options du sélecteur : reposer l'œuvre choisie */
  if (cvCourante) poserOeuvreChezVous(cvCourante.valeur,
    cvCourante.valeur.charAt(0) === "d" ? DEFILE[+cvCourante.valeur.slice(2)] : CATALOGUE[+cvCourante.valeur.slice(2)]);
})();
