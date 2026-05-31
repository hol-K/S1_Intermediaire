
//  Gestion des thèmes avec localStorage

// Thèmes disponibles (pour validation)
var THEMES_VALIDES = ['jour', 'nuit', 'bleu', 'vert', 'contraste'];

// Thème par défaut
var THEME_DEFAUT = 'jour';

/**
 * Applique un thème à la page et le sauvegarde dans localStorage.
 * @param {string} theme - Nom du thème à appliquer.
 */
function appliquerTheme(theme) {
  // Vérification que l'API est disponible
  if (typeof(Storage) === 'undefined') {
    alert('Votre navigateur ne supporte pas l\'API Web Storage.');
    return;
  }

  // Validation du thème
  if (THEMES_VALIDES.indexOf(theme) === -1) {
    console.warn('Thème inconnu : ' + theme);
    return;
  }

  // Supprimer tous les thèmes existants du body
  var body = document.getElementById('maPage');
  for (var i = 0; i < THEMES_VALIDES.length; i++) {
    body.classList.remove(THEMES_VALIDES[i]);
  }

  // Appliquer le nouveau thème
  body.classList.add(theme);

  // Sauvegarder dans localStorage
  localStorage.setItem('theme', theme);

  // Mettre à jour l'affichage du thème actif
  var affichage = document.getElementById('themeActif');
  if (affichage) {
    affichage.textContent = theme.charAt(0).toUpperCase() + theme.slice(1);
  }
}

/**
 * Initialise la page : restaure le thème depuis localStorage.
 * Appelée via l'attribut onload du <body>.
 */
function initialiser() {
  // Vérifier la présence de l'API
  if (typeof(Storage) === 'undefined') {
    alert('Votre navigateur ne supporte pas l\'API Web Storage.');
    return;
  }

  // Lire le thème sauvegardé
  var themeSauvegarde = localStorage.getItem('theme');

  // Appliquer le thème sauvegardé ou le thème par défaut
  if (themeSauvegarde && THEMES_VALIDES.indexOf(themeSauvegarde) !== -1) {
    appliquerTheme(themeSauvegarde);
  } else {
    appliquerTheme(THEME_DEFAUT);
  }
}
