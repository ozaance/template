# Template landing page — Artisan local (premium)

Landing page **statique, ultra-rapide et réutilisable** pour prospecter des artisans de
tout secteur (menuisier, plombier, électricien, paysagiste, maçon, peintre…).
Un seul fichier à modifier pour adapter tout le site à un nouveau corps de métier.

Démo livrée : **Menuisier · Ébéniste**.

---

## ✨ Ce que contient le template

- **Vitesse maximale** — 100 % HTML/CSS/JS, zéro framework, une seule requête de polices.
- **Hiérarchie orientée devis** — structure AIDA, CTA « Devis gratuit » omniprésent.
- **Preuves sociales partout** — note Google, avis clients, compteurs, labels/certifications.
- **CTA stratégiques** — header sticky, hero, entre sections, formulaire final, barre flottante mobile.
- **Design haut de gamme** — typographie éditoriale (Marcellus + Hanken Grotesk), galerie avec lightbox, animations au scroll, compteurs animés.
- **Responsive** — mobile-first, menu burger, barre d'action collée en bas sur mobile.

### Structure de la page
Header · Hero · Bandeau réassurance · Services · Réalisations (galerie + lightbox) ·
Avis clients + labels · Processus en 4 étapes · Compteurs · FAQ · Formulaire de devis · Footer · Barre CTA mobile.

---

## 🚀 Adapter le template à un nouveau métier (≈ 5 min)

Tout se passe dans **un seul fichier : [`js/config.js`](js/config.js).**

1. **Ouvrez `js/config.js`** et modifiez les champs :
   - `metier`, `entreprise`, `slogan`, `ville`, `telephone` / `telephoneRaw`, `email`, `adresse`, `horaires`
   - `theme.accent` + `theme.accentDark` → **change toute l'ambiance couleur** du site
     - Plombier : `#2563eb` / `#1e40af`
     - Électricien : `#ea580c` / `#c2410c`
     - Paysagiste : `#3f8f4f` / `#2c6b39`
     - Maçon : `#57534e` / `#292524`
   - `hero` (titre, sous-titre), `badges`, `services`, `realisations`, `avis`, `labels`, `processus`, `chiffres`, `faq`
2. **Remplacez les images** dans `assets/img/` en gardant les mêmes noms
   (`hero.svg`, `real-1.svg` … `real-6.svg`) — ou changez les chemins dans `config.js`.
   Formats conseillés : `.webp` ou `.jpg` optimisés. Hero en portrait (~5:6), réalisations en paysage (~4:3).
3. **Changez le favicon** (`favicon.svg`) et les initiales (calculées automatiquement depuis `entreprise`).
4. **Ouvrez `index.html`** dans un navigateur. Terminé.

> Les images fournies sont des **placeholders** (texture bois générée). Remplacez-les par
> de vraies photos du client pour un rendu 100 % crédible.

---

## 📨 Brancher un vrai formulaire (après signature du client)

Le formulaire est en **mode démo** : à l'envoi, il affiche un message de succès mais
**n'envoie aucune donnée** (voir `js/main.js`, section « Formulaire de devis »).

Pour activer un envoi réel, 2 options simples :

**Option A — Formspree (sans backend)**
```html
<!-- dans index.html, remplacez la balise <form> par : -->
<form class="form" id="devis-form" action="https://formspree.io/f/VOTRE_ID" method="POST">
```
…puis supprimez le `e.preventDefault()` du handler dans `js/main.js` (ou laissez la démo pour la prospection).

**Option B — Lien mailto**
```html
<form ... onsubmit="location.href='mailto:contact@client.fr'; return false;">
```

Autres possibilités : Netlify Forms (`data-netlify="true"`), Google Forms, ou un petit backend.

---

## 🌐 Mettre en ligne

Glissez-déposez le dossier sur **Netlify Drop**, **Vercel** ou **GitHub Pages** — aucun build requis.
Pour un test local : ouvrez `index.html`, ou lancez `python3 -m http.server` dans le dossier.

---

## 🗂️ Arborescence

```
artisan-template/
├── index.html          Structure de la page
├── css/style.css       Design system + toutes les sections
├── js/
│   ├── config.js       ⭐ LE SEUL fichier à modifier par métier
│   ├── binder.js       Applique config.js à la page
│   └── main.js         Interactions (menu, reveal, FAQ, lightbox, compteurs, form)
├── assets/img/         Images (hero + réalisations) — à remplacer
├── favicon.svg
└── README.md
```
