============================================================
  README_Qualite.txt
  Atelier n°1 — Cours Développement Web Niveau Intermédiaire
  Nom Prénom | Date : 2026
============================================================

------------------------------------------------------------
1. CHOIX CSS GRID / FLEX (Volet A)
------------------------------------------------------------

CHOIX 1 — Layout global avec CSS Grid (grid-template-columns)
  Implémentation :
    .layout {
      display: grid;
      grid-template-columns: 240px 1fr;
      gap: 16px;
    }
  Justification :
    Grid est idéal pour la structure 2D page complète (sidebar + main).
    Il permet de définir clairement les zones avec des proportions fixes
    (240 px pour la sidebar) et flexibles (1fr pour le contenu).

CHOIX 2 — Grille de cartes avec repeat(auto-fit, minmax())
  Implémentation :
    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }
  Justification :
    auto-fit + minmax() crée une grille responsive sans media queries.
    Les cartes s'adaptent automatiquement à la largeur disponible,
    passant de 3-4 colonnes sur desktop à 1 colonne sur mobile.
    La carte "featured" utilise grid-column: span 2 pour se distinguer.

CHOIX 3 — Header en Flexbox (justify-content: space-between)
  Implémentation :
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
  Justification :
    Flexbox est adapté pour les composants 1D (une seule ligne).
    Il permet facilement de pousser la navigation à droite de la marque.

------------------------------------------------------------
2. OPTIMISATIONS PERFORMANCE (Volet A — Étape 7)
------------------------------------------------------------

OPTIMISATION 1 — Pas de bibliothèque externe
  Avant : inclusion possible de Bootstrap ou Tailwind CSS (~50-300 KB).
  Après : CSS pur, 0 dépendances.
  Résultat Network : 2 requêtes seulement (index.html + style.css).
  Économie : ~95 % de poids CSS en moins vs framework complet.

OPTIMISATION 2 — Polices limitées (max 2 familles)
  Avant : risque d'inclure 4-5 familles de polices (Inter, Roboto, etc.).
  Après : 2 polices Google Fonts uniquement : Space Grotesk (titres/UI)
           + JetBrains Mono (code). Chargées avec rel="preconnect".
  Résultat : réduction du temps de rendu (moins de FOIT/FOUT).

OPTIMISATION 3 — Transitions CSS légères (160 ms)
  Avant : animations lourdes (keyframes complexes, JavaScript).
  Après : uniquement transform + opacity (GPU-composited), 160 ms.
  Respect de prefers-reduced-motion : animations désactivées si besoin.
  Mesure DevTools : pas de layout thrashing, pas de repaint coûteux.

------------------------------------------------------------
3. ACCESSIBILITÉ (Volet A)
------------------------------------------------------------

POINT 1 — Focus visible sur tous les éléments interactifs
  Règle : .nav a:focus-visible, .btn:focus-visible { outline: 2px solid ... }
  Tous les liens et boutons ont un contour visible au clavier.
  Conformité WCAG 2.1 niveau AA (critère 2.4.7).

POINT 2 — ARIA labels sur les zones de navigation
  <nav aria-label="Navigation principale">
  <aside aria-label="Menu secondaire">
  Les lecteurs d'écran identifient correctement les régions de la page.

POINT 3 — Contrastes de couleur suffisants
  Texte principal (#dde8fb) sur fond (#07101f) : ratio ≈ 12:1 (AA/AAA).
  Texte mutéd (#7a92c4) sur fond : ratio ≈ 5:1 (AA).
  Bouton primaire : texte sombre (#031019) sur fond clair (#38c5ff).

------------------------------------------------------------
4. VOLET B — LOCALSTORAGE
------------------------------------------------------------

v1 — Thèmes multiples
  Thèmes ajoutés : jour, nuit, bleu, vert, contraste (5 thèmes).
  Mécanisme : appliquerTheme(theme) retire toutes les classes,
  applique la nouvelle et persiste via localStorage.setItem('theme', theme).
  Restauration : initialiser() lit localStorage et réapplique au chargement.
  Événements utilisés : onload, onclick (conformément à la consigne S1).

v2 — Thème + Paragraphe persistant
  Ajout de enregistrerParagraphe() : lit #txtParag, remplace #p1.textContent,
  sauvegarde via localStorage.setItem('paragraphe', texte).
  Ajout de reinitialiser() : localStorage.removeItem() pour les deux clés.
  Initialisation : restaure thème ET paragraphe dans la même fonction initialiser().
  Clés localStorage utilisées : 'theme' et 'paragraphe'.

------------------------------------------------------------
5. VÉRIFICATIONS DEVTOOLS
------------------------------------------------------------

Console : aucune erreur JavaScript (0 erreurs, 0 avertissements).
Network (Volet A) :
  - index.html   : ~5 KB
  - style.css    : ~8 KB
  - 2 polices Google Fonts (chargées de manière asynchrone)
  Total pages : <20 KB hors polices, <50 KB avec polices.
Network (Volet B v1/v2) :
  - index.html   : ~2 KB
  - css/index.css: ~3 KB
  - js/index.js  : ~2 KB
  Total : <10 KB, zéro ressource externe.

============================================================
  Fin du document README_Qualite.txt
============================================================
