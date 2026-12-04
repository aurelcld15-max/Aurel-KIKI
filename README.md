# Portfolio — Marc-Aurel KIKI

Portfolio personnel en **HTML5**, **CSS3** et **JavaScript vanille** (aucune dépendance de build).

## Direction artistique

Une approche éditoriale chaleureuse : papier ivoire, encre presque noire et vermillon.
Typographie **Fraunces** (display), **Space Grotesk** (interface) et **JetBrains Mono** (métadonnées).
Le parti pris évite les codes visuels génériques : grain discret, filets fins, grands titres,
asymétrie maîtrisée et micro-interactions au service du contenu.

## Animations & interactions

- Écran de chargement avec compteur, puis révélation des lignes du titre.
- Curseur personnalisé (anneau + point) et effets magnétiques sur les boutons.
- Révélations au scroll (IntersectionObserver), compteurs animés et barres de compétences.
- Parallaxe légère sur le portrait.
- Galerie de projets glissable (drag, molette, flèches) avec barre de progression.
- Timeline dont la ligne se dessine au fil du scroll.
- Horloge locale (Cotonou), menu plein écran sur mobile, modale projet.
- Respect de `prefers-reduced-motion` : animations neutralisées si l'utilisateur le demande.

## Structure

```text
portfolio-aurel-kiki/
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── images/
        ├── project-favour.jpg
        ├── project-drl.jpg
        └── project-codm.jpg
```

## Personnaliser

### Le portrait
Dans `index.html`, repérez le bloc `.portrait-placeholder` et remplacez-le par :

```html
<img src="assets/images/portrait.jpg" alt="Portrait de Marc-Aurel KIKI" />
```

Préparez une image verticale au ratio **4:5** (ex. 1200 × 1500 px). Le cadre et les repères
sont déjà en place ; l'image est recadrée automatiquement.

### Couleurs & typographies
Tout est centralisé dans les variables `:root` de `assets/css/style.css`
(`--paper`, `--ink`, `--accent`, `--f-display`, etc.).

### Liens & contenus
Les liens sociaux (GitHub, LinkedIn, Discord, CODM), les URLs des projets et les textes
se modifient directement dans `index.html`.

## Formulaire de contact

Le formulaire est une maquette côté client (validation + confirmation). Pour recevoir les
messages, reliez `#contact-form` à un service d'envoi ou à un script serveur (PHP, Resend, Brevo…).
