/* ODart — site statique, aucune dépendance.
   Les images sont embarquées en base64 dans assets-data-1.js … assets-data-4.js
   (map window.ODART_IMAGES : clé -> data URI). */
(function () {
  "use strict";
  var IMAGES = window.ODART_IMAGES || {};
  function imgSrc(cle) { return IMAGES[cle] || ""; }

  /* Images statiques du HTML (hero, séries, atelier) */
  document.querySelectorAll("img[data-img]").forEach(function (img) {
    var src = imgSrc(img.getAttribute("data-img"));
    if (src) img.src = src;
  });

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lbImage = document.getElementById("lightbox-image");
  var lbTitre = document.getElementById("lightbox-titre");
  var lbLien = document.getElementById("lightbox-lien");
  function ouvrirLightbox(cle, titre, url) {
    lbImage.src = imgSrc(cle);
    lbImage.alt = titre;
    lbTitre.textContent = titre;
    if (url) { lbLien.href = url; lbLien.hidden = false; }
    else { lbLien.hidden = true; }
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function fermerLightbox() {
    lightbox.hidden = true;
    lbImage.src = "";
    document.body.style.overflow = "";
  }
  document.getElementById("lightbox-fermer").addEventListener("click", fermerLightbox);
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) fermerLightbox(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lightbox.hidden) fermerLightbox(); });

  /* ---------- Carousel : toute l'œuvre ---------- */
  var DEFILE = [{"img": "carousel/00", "titre": "JUNGL$", "annee": "2025", "url": "https://www.instagram.com/p/DRhTpSKiIx1/"}, {"img": "carousel/01", "titre": "Contemplation", "annee": "2025", "url": "https://www.instagram.com/p/DPBibZ4CKGT/"}, {"img": "carousel/02", "titre": "Birth of Medusa", "annee": "2025", "url": "https://www.instagram.com/p/DF49gk9Mb_G/"}, {"img": "carousel/03", "titre": "Renaissance", "annee": "2025", "url": "https://www.instagram.com/p/DFvCVpfM007/"}, {"img": "carousel/04", "titre": "Composition figurative", "annee": "2024", "url": "https://www.instagram.com/p/DD10E2psO4I/"}, {"img": "carousel/05", "titre": "Personnage Monopoly", "annee": "2024", "url": "https://www.instagram.com/p/DCl1oqzsBnK/"}, {"img": "carousel/06", "titre": "Portrait féminin", "annee": "2024", "url": "https://www.instagram.com/p/DCl1GXzMVTn/"}, {"img": "carousel/07", "titre": "Scrooge, street art", "annee": "2024", "url": "https://www.instagram.com/p/DCl0ginMwk0/"}, {"img": "carousel/08", "titre": "Portrait aux toucans", "annee": "2024", "url": "https://www.instagram.com/p/C_aUSyTMW9R/"}, {"img": "carousel/09", "titre": "Monopoly Street — édition limitée", "annee": "2024", "url": "https://www.instagram.com/p/C7oYruVsEiO/"}, {"img": "carousel/10", "titre": "Women of the World", "annee": "2024", "url": "https://www.instagram.com/p/C7UOFY1imbJ/"}, {"img": "carousel/11", "titre": "Thousands Fight — édition limitée", "annee": "2024", "url": "https://www.instagram.com/p/C68qnyMsYCA/"}, {"img": "carousel/12", "titre": "Women of the World", "annee": "2024", "url": "https://www.instagram.com/p/C4X8fiVCqk3/"}, {"img": "carousel/13", "titre": "Masters of the World", "annee": "2024", "url": "https://www.instagram.com/p/C4WF95usYtG/"}, {"img": "carousel/14", "titre": "Masters of the World", "annee": "2024", "url": "https://www.instagram.com/p/C4WFmfmMQof/"}, {"img": "carousel/15", "titre": "Donald, pop art", "annee": "2024", "url": "https://www.instagram.com/p/C4V9TScMyvV/"}, {"img": "carousel/16", "titre": "Master of the World", "annee": "2023", "url": "https://www.instagram.com/p/Cz3rhB8McZj/"}, {"img": "carousel/17", "titre": "Master of the World", "annee": "2023", "url": "https://www.instagram.com/p/Cz3pbkDMhkp/"}, {"img": "carousel/18", "titre": "Am I a Boy?!", "annee": "2023", "url": "https://www.instagram.com/p/Ct2DlDisUQa/"}, {"img": "carousel/20", "titre": "Women of the World — Italian Eternity", "annee": "2024", "url": "https://www.instagram.com/reel/C3z2uCPsn8t/"}, {"img": "carousel/21", "titre": "Women of the World", "annee": "2023", "url": "https://www.instagram.com/reel/C1CwKVUsr1I/"}, {"img": "carousel/22", "titre": "Women of the World", "annee": "2023", "url": "https://www.instagram.com/reel/CthWNvjOgGT/"}, {"img": "carousel/23", "titre": "Portrait au crayon", "annee": "2022", "url": "https://www.instagram.com/reel/CmypgUfIjUB/"}, {"img": "carousel/24", "titre": "Dreamer", "annee": "2023", "url": "https://www.instagram.com/p/CoUv3NJMXy6/"}, {"img": "carousel/25", "titre": "Not a Liar", "annee": "2022", "url": "https://www.instagram.com/p/CmyrcMeML6l/"}, {"img": "carousel/26", "titre": "70's VS 90's", "annee": "2022", "url": "https://www.instagram.com/p/CjDCi-fMMFU/"}, {"img": "carousel/27", "titre": "Création digitale", "annee": "2022", "url": "https://www.instagram.com/p/CjBcQlQsMQa/"}, {"img": "carousel/28", "titre": "Peaky Scrooge", "annee": "2022", "url": "https://www.instagram.com/p/Cd8KRYdMKYk/"}, {"img": "carousel/29", "titre": "Double Trouble", "annee": "2022", "url": "https://www.instagram.com/p/Cbz-so-su9U/"}, {"img": "carousel/30", "titre": "Scrooge Daddy", "annee": "2022", "url": "https://www.instagram.com/p/Cbz-QgGsVuT/"}, {"img": "carousel/31", "titre": "Donald — Money", "annee": "2022", "url": "https://www.instagram.com/p/CZZhEyuM2uo/"}, {"img": "carousel/32", "titre": "Statue pop art", "annee": "2022", "url": "https://www.instagram.com/p/CYwHzyhsWdN/"}, {"img": "carousel/33", "titre": "Zeus Is Back", "annee": "2022", "url": "https://www.instagram.com/p/CYqn7k_s8LZ/"}, {"img": "carousel/34", "titre": "Selfie", "annee": "2021", "url": "https://www.instagram.com/p/CXvkuxjsLNG/"}, {"img": "carousel/35", "titre": "Mickey noir et blanc, à l'atelier", "annee": "2021", "url": "https://www.instagram.com/p/CXdnKl5Mp-a/"}, {"img": "carousel/36", "titre": "The One and Only", "annee": "2021", "url": "https://www.instagram.com/p/CXL-a1qMQuW/"}, {"img": "carousel/37", "titre": "Mickey, pop art", "annee": "2021", "url": "https://www.instagram.com/p/CWtTxa-MgLv/"}, {"img": "carousel/38", "titre": "Love Is Alchemy", "annee": "2021", "url": "https://www.instagram.com/p/CWa7z_nsj7x/"}, {"img": "carousel/39", "titre": "Portrait au crayon", "annee": "2021", "url": "https://www.instagram.com/p/CWaxONSsxCK/"}, {"img": "carousel/40", "titre": "Love Addict", "annee": "2021", "url": "https://www.instagram.com/p/CWWPoWjMir9/"}, {"img": "carousel/41", "titre": "Portrait au crayon", "annee": "2021", "url": "https://www.instagram.com/p/CWT6NK5soTU/"}, {"img": "carousel/42", "titre": "Love at the First Sight", "annee": "2021", "url": "https://www.instagram.com/p/CVx8hQoMq00/"}, {"img": "carousel/43", "titre": "So Girly", "annee": "2021", "url": "https://www.instagram.com/p/CVs5U-ssHdJ/"}, {"img": "carousel/44", "titre": "I Need Your Money", "annee": "2021", "url": "https://www.instagram.com/p/CVGgLZbMlKW/"}, {"img": "carousel/45", "titre": "Aéro Supreme Rainbow", "annee": "2021", "url": "https://www.instagram.com/p/CUu1pe-M9G9/"}, {"img": "carousel/46", "titre": "Baril Rainbow Chanel", "annee": "2021", "url": "https://www.instagram.com/p/CUu1PdQM4jq/"}, {"img": "carousel/47", "titre": "Chanel Combo", "annee": "2021", "url": "https://www.instagram.com/p/CUSwVlPMGQ-/"}, {"img": "carousel/48", "titre": "Lion", "annee": "2021", "url": "https://www.instagram.com/p/CT4bKPBslLO/"}, {"img": "carousel/49", "titre": "Joker", "annee": "2021", "url": "https://www.instagram.com/p/CTnYI4Zsii9/"}, {"img": "carousel/50", "titre": "Composition abstraite", "annee": "2021", "url": "https://www.instagram.com/p/CTaStSbs-dr/"}, {"img": "carousel/51", "titre": "Dessine-moi un regard", "annee": "2021", "url": "https://www.instagram.com/p/CSxP_11sRJl/"}, {"img": "carousel/52", "titre": "Portrait au trait", "annee": "2021", "url": "https://www.instagram.com/p/CSr9SMxsJE2/"}, {"img": "carousel/53", "titre": "Scrooge Vuitton", "annee": "2021", "url": "https://www.instagram.com/p/CPJv5lvslvk/"}, {"img": "carousel/54", "titre": "Amore, pop culture", "annee": "2021", "url": "https://www.instagram.com/p/CMF2Ohvl_Uv/"}, {"img": "carousel/55", "titre": "Scrooge sur chevalet", "annee": "2021", "url": "https://www.instagram.com/p/CL7gsE4laaE/"}, {"img": "carousel/56", "titre": "Scrooge Vuitton, fond jaune", "annee": "2021", "url": "https://www.instagram.com/p/CLuaKy9FMd6/"}, {"img": "carousel/57", "titre": "Fuck Your Love", "annee": "2021", "url": "https://www.instagram.com/p/CLhr93VFpUU/"}, {"img": "carousel/58", "titre": "Tommy Shelby, dessin", "annee": "2021", "url": "https://www.instagram.com/p/CKbvWDVl1Xj/"}, {"img": "carousel/59", "titre": "Combo Hermès vs Chanel", "annee": "2020", "url": "https://www.instagram.com/p/CIDhKOXFWIo/"}, {"img": "carousel/60", "titre": "Tommy Shelby", "annee": "2020", "url": "https://www.instagram.com/p/CHGDKAvh4-p/"}, {"img": "carousel/61", "titre": "Joker, dessin", "annee": "2020", "url": "https://www.instagram.com/p/CHGCi2rhxL7/"}, {"img": "carousel/62", "titre": "Capitalism Great Again", "annee": "2020", "url": "https://www.instagram.com/p/CHFrFHhBW6g/"}];
  var piste = document.getElementById("carousel-piste");
  var compteur = document.getElementById("carousel-actuel");
  var progression = document.getElementById("carousel-progression-remplissage");

  DEFILE.forEach(function (oeuvre, i) {
    var figure = document.createElement("figure");
    figure.className = "slide";
    var img = document.createElement("img");
    img.src = imgSrc(oeuvre.img);
    img.alt = oeuvre.titre + " (" + oeuvre.annee + "), œuvre d'ODart";
    if (i > 1) img.loading = "lazy";
    var legende = document.createElement("figcaption");
    legende.innerHTML =
      '<span><span class="slide-numero">N° ' + String(i + 1).padStart(2, "0") + " / " + DEFILE.length + '</span><br>' +
      '<span class="slide-titre"></span></span>' +
      '<span class="slide-annee">' + oeuvre.annee + "</span>";
    legende.querySelector(".slide-titre").textContent = oeuvre.titre;
    figure.appendChild(img);
    figure.appendChild(legende);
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
    slides[index].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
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

  /* Défilement automatique, en pause au survol / toucher / focus */
  var enPause = false;
  var minuteur = setInterval(function () {
    if (enPause || !lightbox.hidden || document.hidden) return;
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

  /* ---------- Catalogue ---------- */
  var CATALOGUE = [
    { img: "oeuvres/jungl", titre: "JUNGL$", annee: "2025", cat: "portraits", details: "Portrait en collage floral, papillons et billets" },
    { img: "oeuvres/contemplation", titre: "Contemplation", annee: "2025", cat: "portraits", details: "Portrait voilé, matière et lumière" },
    { img: "oeuvres/birth-of-medusa", titre: "Birth of Medusa", annee: "2025", cat: "portraits", details: "Méduse de pierre, serpents et or patiné" },
    { img: "oeuvres/renaissance", titre: "Renaissance", annee: "2025", cat: "portraits", details: "Visage sculptural craquelé, grand format" },
    { img: "oeuvres/monopoly-street", titre: "Monopoly Street", annee: "2024", cat: "editions", details: "Édition limitée" },
    { img: "oeuvres/women-of-the-world", titre: "Women of the World", annee: "2024", cat: "portraits", details: "Série Women of the World, pièce encadrée" },
    { img: "oeuvres/thousands-fight", titre: "Thousands Fight", annee: "2024", cat: "editions", details: "Édition limitée, hommage Basquiat / Warhol" },
    { img: "oeuvres/masters-of-the-world", titre: "Masters of the World", annee: "2024", cat: "pop", details: "Série Masters of the World, Scrooge sur fond d'or" },
    { img: "oeuvres/am-i-a-boy", titre: "Am I a Boy?!", annee: "2023", cat: "pop", details: "Dessin noir et blanc, grand format encadré" },
    { img: "oeuvres/dreamer", titre: "Dreamer", annee: "2023", cat: "pop", details: "Mickey en couleurs, toile originale" },
    { img: "oeuvres/not-a-liar", titre: "Not a Liar", annee: "2022", cat: "pop", details: "Aérosol et acrylique · 80 × 60 cm", prix: "1 300 €" },
    { img: "oeuvres/peaky-scrooge", titre: "Peaky Scrooge", annee: "2022", cat: "pop", details: "Toile originale · 80 × 80 cm" },
    { img: "oeuvres/double-trouble", titre: "Double Trouble", annee: "2022", cat: "pop", details: "Technique mixte sur toile · 80 × 60 cm", prix: "1 300 €" },
    { img: "oeuvres/scrooge-daddy", titre: "Scrooge Daddy", annee: "2022", cat: "pop", details: "Aérosol et acrylique · 80 × 80 cm", prix: "1 300 €" },
    { img: "oeuvres/the-one-and-only", titre: "The One and Only", annee: "2021", cat: "pop", details: "Acrylique sur toile · 116 × 73 cm" },
    { img: "oeuvres/i-need-your-money", titre: "I Need Your Money", annee: "2021", cat: "pop", details: "Aérosol et acrylique · 80 × 60 cm" },
    { img: "oeuvres/lion", titre: "Lion", annee: "2021", cat: "portraits", details: "Portrait animalier, bleu et or" },
    { img: "oeuvres/vuitton-scrooge", titre: "Scrooge Vuitton", annee: "2021", cat: "pop", details: "Pop art, luxe et dérision" },
    { img: "oeuvres/barils-hermes-chanel", titre: "Barils Hermès / Chanel", annee: "2020", cat: "objets", details: "Barils décorés, pièces de décoration" }
  ];
  var catalogue = document.getElementById("catalogue");
  CATALOGUE.forEach(function (oeuvre, i) {
    var article = document.createElement("article");
    article.className = "oeuvre";
    article.dataset.cat = oeuvre.cat;
    var img = document.createElement("img");
    img.src = imgSrc(oeuvre.img);
    img.alt = oeuvre.titre + " (" + oeuvre.annee + "), œuvre d'ODart";
    img.loading = "lazy";
    var cartel = document.createElement("div");
    cartel.className = "oeuvre-cartel";
    cartel.innerHTML =
      '<p class="oeuvre-numero">N° ' + String(i + 1).padStart(2, "0") + "</p>" +
      "<h3></h3>" +
      '<p class="oeuvre-details">' + oeuvre.annee + " · " + oeuvre.details + "</p>" +
      '<p class="oeuvre-prix">' + (oeuvre.prix || "Prix sur demande") + "</p>";
    cartel.querySelector("h3").textContent = oeuvre.titre;
    article.appendChild(img);
    article.appendChild(cartel);
    article.addEventListener("click", function () {
      ouvrirLightbox(oeuvre.img, oeuvre.titre + " — " + oeuvre.annee, null);
    });
    catalogue.appendChild(article);
  });

  document.getElementById("filtres").addEventListener("click", function (e) {
    var bouton = e.target.closest("button[data-filtre]");
    if (!bouton) return;
    this.querySelectorAll("button").forEach(function (b) { b.classList.remove("actif"); });
    bouton.classList.add("actif");
    var filtre = bouton.dataset.filtre;
    catalogue.querySelectorAll(".oeuvre").forEach(function (el) {
      el.hidden = filtre !== "toutes" && el.dataset.cat !== filtre;
    });
  });

  /* ---------- Sur mesure : message copiable, aucun envoi ---------- */
  var formulaire = document.getElementById("formulaire-sur-mesure");
  var blocMessage = document.getElementById("bloc-message");
  var messagePrepare = document.getElementById("message-prepare");
  var boutonCopier = document.getElementById("bouton-copier");
  var noteCopie = document.getElementById("note-copie");
  formulaire.addEventListener("submit", function (e) {
    e.preventDefault();
    var nom = document.getElementById("champ-nom").value.trim();
    var type = document.getElementById("champ-type").value;
    var dimensions = document.getElementById("champ-dimensions").value.trim();
    var idee = document.getElementById("champ-idee").value.trim();
    var lignes = ["Bonjour ODart,", ""];
    lignes.push("Je vous contacte pour une création sur mesure : " + type.toLowerCase() + ".");
    if (dimensions) lignes.push("Dimensions envisagées : " + dimensions + ".");
    if (idee) lignes.push("Mon idée : " + idee);
    lignes.push("", "Pouvez-vous me dire si ce projet est réalisable, ainsi que le délai et le tarif ?");
    if (nom) lignes.push("", "Merci d'avance,", nom);
    messagePrepare.value = lignes.join("\n");
    blocMessage.hidden = false;
    boutonCopier.hidden = false;
    noteCopie.textContent = "Message préparé : copiez-le puis envoyez-le à @odart3 sur Instagram.";
  });
  boutonCopier.addEventListener("click", function () {
    function fait() { noteCopie.textContent = "Message copié. Il ne reste plus qu'à le coller dans Instagram."; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(messagePrepare.value).then(fait, function () {
        messagePrepare.select(); document.execCommand("copy"); fait();
      });
    } else {
      messagePrepare.select(); document.execCommand("copy"); fait();
    }
  });
})();
