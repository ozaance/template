/* =============================================================================
   CONFIG.JS - ⭐ SOURCE UNIQUE À MODIFIER POUR ADAPTER LE SITE À UN MÉTIER
   -----------------------------------------------------------------------------
   Pour adapter ce template à un nouvel artisan :
   1. Modifiez les valeurs ci-dessous (nom, métier, ville, téléphone, couleur…).
   2. Remplacez les images dans /assets/img/ (mêmes noms de fichiers = zéro autre
      modif) OU changez les chemins ci-dessous.
   3. Ouvrez index.html. C'est tout.
   Voir README.md pour la checklist complète.
============================================================================= */

const CONFIG = {

  /* --- Identité de l'entreprise ------------------------------------------- */
  metier:       "Menuisier · Ébéniste",
  entreprise:   "Atelier Dubois",
  slogan:       "L'art du bois sur mesure",
  ville:        "Bordeaux et 40 km alentour",
  telephone:    "05 56 12 34 56",           // affiché
  telephoneRaw: "+33556123456",             // pour le lien tel:
  email:        "contact@atelier-dubois.fr",
  whatsapp:     "+33556123456",             // numéro WhatsApp (vide "" = masque le bouton flottant)
  adresse:      "12 rue des Artisans, 33000 Bordeaux",
  horaires:     "Lun-Ven 8h-18h · Sam 9h-12h",
  anneeCreation: 2006,

  /* --- Thème visuel (piloté depuis ici) ----------------------------------- */
  theme: {
    accent:     "#9a6a3a",   // couleur d'accent principale (boutons, liens)
    accentDark: "#6e4a24",   // variante foncée (hover, dégradés)
    ink:        "#241c15",   // texte très foncé
    fontDisplay:"'Marcellus', serif",  // police des titres
    // Change tout l'univers du site. Ex. plombier: "#2563eb"/"#1e40af",
    // électricien: "#ea580c"/"#c2410c", paysagiste: "#3f8f4f"/"#2c6b39".
  },

  /* --- HERO ---------------------------------------------------------------- */
  hero: {
    surtitre: "Menuiserie artisanale à Bordeaux",
    titre:    "Des ouvrages en bois qui traversent les générations",
    sousTitre:"Escaliers, dressings, cuisines et mobilier sur mesure. Fabrication " +
              "française dans notre atelier, pose soignée et garantie 10 ans.",
    image:    "assets/img/hero.jpg",
    imageAlt: "Ébéniste travaillant une pièce de bois massif dans son atelier",
  },

  /* --- Trust badges (sous le hero) ---------------------------------------- */
  badges: {
    experience:  "18 ans",
    noteGoogle:  "4,9",
    nbAvis:      "127",
    garantie:    "Garantie 10 ans",
    zone:        "Bordeaux · 40 km",
  },

  /* --- Bandeau de réassurance --------------------------------------------- */
  reassurance: [
    "Devis gratuit sous 48 h",
    "Artisan certifié Qualibat",
    "Fabrication 100 % française",
    "Garantie décennale",
  ],

  /* --- Services ------------------------------------------------------------ */
  services: [
    { icone: "stairs",   titre: "Escaliers sur mesure",
      texte: "Escaliers droits, tournants ou hélicoïdaux en bois massif, conçus et fabriqués selon votre espace." },
    { icone: "closet",   titre: "Dressings & rangements",
      texte: "Placards, bibliothèques et dressings optimisés au centimètre, finitions haut de gamme." },
    { icone: "kitchen",  titre: "Cuisines & agencement",
      texte: "Cuisines en bois véritable et agencements d'intérieur uniques, du dessin à la pose." },
    { icone: "door",     titre: "Portes & fenêtres",
      texte: "Menuiseries extérieures et intérieures sur mesure, isolation et cachet préservés." },
    { icone: "chair",    titre: "Mobilier d'ébénisterie",
      texte: "Tables, meubles TV, têtes de lit : des pièces uniques façonnées à la main." },
    { icone: "restore",  titre: "Restauration",
      texte: "Rénovation de parquets, boiseries et meubles anciens dans les règles de l'art." },
  ],

  /* --- Réalisations (portfolio / avant-après) ----------------------------- */
  realisations: [
    { image: "assets/img/real-1.jpg", legende: "Escalier chêne massif · Villa au Bouscat" },
    { image: "assets/img/real-2.jpg", legende: "Dressing sur mesure · Appartement Chartrons" },
    { image: "assets/img/real-3.jpg", legende: "Cuisine en noyer · Maison de Pessac" },
    { image: "assets/img/real-4.jpg", legende: "Bibliothèque toute hauteur · Bordeaux centre" },
    { image: "assets/img/real-5.jpg", legende: "Table de salle à manger · Merignac" },
    { image: "assets/img/real-6.jpg", legende: "Parquet point de Hongrie · Hôtel particulier" },
  ],

  /* --- Avis clients -------------------------------------------------------- */
  avis: [
    { nom: "Claire M.",    note: 5, ville: "Bordeaux",   date: "il y a 2 semaines",
      texte: "Un escalier magnifique, exactement comme sur le plan 3D. Travail d'une précision remarquable et atelier très à l'écoute. Je recommande les yeux fermés." },
    { nom: "Julien R.",    note: 5, ville: "Pessac",     date: "il y a 1 mois",
      texte: "Notre cuisine sur mesure est une pièce unique. Bois superbe, finitions parfaites, délais respectés au jour près. Merci pour le professionnalisme." },
    { nom: "Sophie & Marc",note: 5, ville: "Le Bouscat", date: "il y a 2 mois",
      texte: "Du premier rendez-vous à la pose, tout a été impeccable. Le dressing a transformé notre chambre. Un artisan comme on en fait plus." },
    { nom: "Antoine D.",   note: 5, ville: "Mérignac",   date: "il y a 3 mois",
      texte: "Devis clair, prix juste, et surtout un rendu au-delà de nos attentes. La table trône désormais dans le salon, tout le monde la remarque." },
  ],

  /* --- Labels / certifications -------------------------------------------- */
  labels: ["Qualibat", "RGE", "Artisan de France", "Garantie décennale"],

  /* --- Processus ----------------------------------------------------------- */
  processus: [
    { num: "1", titre: "Prise de contact", texte: "Vous nous décrivez votre projet. On vous rappelle sous 24 h." },
    { num: "2", titre: "Étude & devis",    texte: "Visite, relevé des mesures et devis détaillé gratuit sous 48 h." },
    { num: "3", titre: "Fabrication",      texte: "Nous façonnons votre ouvrage dans notre atelier, avec suivi photo." },
    { num: "4", titre: "Pose & garantie",  texte: "Installation soignée et garantie 10 ans sur nos réalisations." },
  ],

  /* --- Chiffres (compteurs animés) ---------------------------------------- */
  chiffres: [
    { valeur: 850,  suffixe: "+",  label: "Projets réalisés" },
    { valeur: 18,   suffixe: " ans", label: "D'expérience" },
    { valeur: 98,   suffixe: " %",  label: "Clients satisfaits" },
    { valeur: 10,   suffixe: " ans", label: "De garantie" },
  ],

  /* --- FAQ ----------------------------------------------------------------- */
  faq: [
    { q: "Le devis est-il vraiment gratuit ?",
      r: "Oui, l'étude de votre projet et le devis détaillé sont entièrement gratuits et sans engagement." },
    { q: "Quels sont les délais moyens ?",
      r: "Comptez 2 à 3 semaines pour un meuble, 4 à 6 semaines pour un escalier ou une cuisine, selon la complexité." },
    { q: "Intervenez-vous dans ma commune ?",
      r: "Nous intervenons sur Bordeaux Métropole et dans un rayon de 40 km. Contactez-nous pour confirmer votre secteur." },
    { q: "Quelles essences de bois proposez-vous ?",
      r: "Chêne, noyer, frêne, hêtre, bois exotiques… Nous vous conseillons l'essence adaptée à votre usage et votre budget." },
    { q: "Proposez-vous des facilités de paiement ?",
      r: "Oui, le règlement s'effectue en plusieurs fois : acompte à la commande, puis solde à la livraison." },
  ],

  /* --- CTA final ----------------------------------------------------------- */
  ctaFinal: {
    titre:    "Prêt à donner vie à votre projet en bois ?",
    sousTitre:"Recevez votre devis gratuit sous 48 h. Sans engagement.",
  },

  /* --- Réseaux sociaux (laisser vide "" pour masquer) --------------------- */
  reseaux: {
    facebook:  "#",
    instagram: "#",
  },
};

// Expose la config globalement (chargée avant binder.js).
window.CONFIG = CONFIG;
