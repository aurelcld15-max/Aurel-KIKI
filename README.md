# Portfolio — Marc-Aurel KIKI

Portfolio personnel en **HTML5**, **CSS3** et **JavaScript vanille**, sans build ni dépendance.
Le site est un one-page éditorial et cinétique : profil, expertise, projets, parcours et contact.

## Direction artistique

- Base **encre** (`#0a0a0b`), sections **ivoire** (`#f2eee4`), accent **acide** (`#d9ff4d`),
  touches vermillon, bleu glacier et cobalt.
- Typographies **Bricolage Grotesque** (display), **Instrument Serif** (italiques éditoriales)
  et **Space Mono** (métadonnées, labels).
- Grille suisse, très grands titres, filets fins, grain fixe, aurores floutées et profondeur 3D.
- Les codes génériques sont évités : pas de pastilles clignotantes, les statuts utilisent des
  astérisques `✳` et losanges `◈` en rotation lente.

## Animations & interactions

- **Loader** : compteur, barre de progression, statuts successifs puis lever de rideau.
- **Hero** : canvas de particules en champ de flux, aurores animées, grille en dérive,
  révélation ligne par ligne du titre, portrait 3D, puces flottantes.
- **Navigation** : barre flottante qui se compacte au défilement, pastille active qui glisse
  vers la section courante (bureau), liens synchronisés dans le menu plein écran.
- **Curseur** : anneau magnétique + point + traînée + halo (spotlight), étincelles au clic.
- **Défilement** : révélations, texte qui s'éclaire mot à mot, compteurs, barres de compétences,
  marquees cinétiques inclinées selon la vitesse de scroll, rail de progression.
- **Expertise** : panneau sticky avec jauge circulaire, tilt au survol et lecture au clavier.
- **Projets** : cartes empilées en sticky, inclinaison 3D, parallaxe d'image et mise en retrait
  progressive de la carte précédente.
- **Parcours** : timeline dont le trait se dessine au fil du scroll.
- **Assistant local** : chat à base de règles (profil, compétences, projets, contact, disponibilité).
- **Contact** : validation du formulaire puis envoi du message préparé sur WhatsApp.
- **Horloges** : heure locale de Cotonou (`Africa/Porto-Novo`) dans le hero, le menu et le footer.

## Robustesse

- `prefers-reduced-motion` : animations neutralisées, contenu immédiatement visible.
- Sans JavaScript : le `<noscript>` masque le loader et affiche tout le contenu.
- Mode aperçu : ajouter `?static` à l'URL désactive loader et animations (utile pour les captures).
- Focus visibles, lien d'évitement, labels ARIA sur les contrôles.

## Structure

```text
portfolio-aurel-kiki/
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── images/
        ├── Aurel-KIKI.webp      # portrait du hero
        ├── project-favour.jpg
        ├── project-drl.jpg
        └── project-codm.jpg
```

## Personnaliser

### Portrait
Le hero utilise `assets/images/Aurel-KIKI.webp` dans `.portrait-frame`. Remplacez simplement
le fichier (ratio vertical 4:5 conseillé, ex. 1200 × 1500 px) ou modifiez la balise `<img>`.

### Couleurs & typographies
Tout est centralisé dans les variables `:root` de `assets/css/style.css`
(`--ink`, `--bone`, `--acid`, `--vermilion`, `--f-display`, `--f-serif`, `--f-mono`, etc.).

### Contenus & liens
Les textes, les liens sociaux (GitHub, LinkedIn, Discord) et les URLs des projets se modifient
directement dans `index.html`.

### Assistant local
Les réponses du chat sont définies dans le tableau `knowledge` de `assets/js/main.js` : chaque
entrée associe des mots-clés à une réponse.

## Formulaire de contact

Le formulaire est validé côté client, puis ouvre WhatsApp avec le message prérempli
(`https://wa.me/22961060160`). Pour un envoi par e-mail, remplacez la construction de l'URL
dans `initContactForm()` (`assets/js/main.js`) par un appel à votre service (Resend, Brevo,
script PHP…).

## Aperçu local

Ouvrez `index.html` dans un navigateur, ou servez le dossier avec un serveur statique :

```bash
python -m http.server 8000
```

Puis rendez-vous sur `http://localhost:8000`.
