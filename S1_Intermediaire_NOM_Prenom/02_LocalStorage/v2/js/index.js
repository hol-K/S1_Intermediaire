

var THEMES_VALIDES = ['jour', 'nuit', 'bleu', 'vert', 'contraste'];
var THEME_DEFAUT   = 'jour';
var PARAG_DEFAUT   = 'Ceci est un exemple d\'utilisation de l\'API Local Storage de HTML5.';

// Clés de stockage localStorage
var CLE_THEME = 'theme';
var CLE_PARAG = 'paragraphe';

/**
 * Applique un thème et le sauvegarde dans localStorage.
 * @param {string} theme
 */
function appliquerTheme(theme) {
  if (typeof(Storage) === 'undefined') {
    alert('Votre navigateur ne supporte pas l\'API Web Storage.');
    return;
  }

  if (THEMES_VALIDES.indexOf(theme) === -1) {
    console.warn('Thème inconnu : ' + theme);
    return;
  }

  var body = document.getElementById('maPage');

  // Retirer tous les thèmes
  for (var i = 0; i < THEMES_VALIDES.length; i++) {
    body.classList.remove(THEMES_VALIDES[i]);
  }

  // Appliquer le nouveau thème
  body.classList.add(theme);

  // Persister
  localStorage.setItem(CLE_THEME, theme);

  // Mise à jour affichage
  var el = document.getElementById('themeActif');
  if (el) {
    el.textContent = theme.charAt(0).toUpperCase() + theme.slice(1);
  }
}

/**
 * Lit le champ texte, remplace le paragraphe et sauvegarde dans localStorage.
 * Appelée via onclick sur le bouton "Enregistrer".
 */
function enregistrerParagraphe() {
  if (typeof(Storage) === 'undefined') {
    alert('Votre navigateur ne supporte pas l\'API Web Storage.');
    return;
  }

  var champ = document.getElementById('txtParag');
  var texte = champ ? champ.value.trim() : '';

  if (texte === '') {
    alert('Veuillez saisir un texte avant d\'enregistrer.');
    return;
  }

  // Mettre à jour le paragraphe visible
  var p = document.getElementById('p1');
  if (p) { p.textContent = texte; }

  // Persister dans localStorage
  localStorage.setItem(CLE_PARAG, texte);

  // Mise à jour affichage
  var el = document.getElementById('paragActif');
  if (el) { el.textContent = 'personnalisé'; }

  // Vider le champ
  if (champ) { champ.value = ''; }
}

/**
 * Remet les valeurs par défaut et nettoie localStorage.
 */
function reinitialiser() {
  localStorage.removeItem(CLE_THEME);
  localStorage.removeItem(CLE_PARAG);

  var p = document.getElementById('p1');
  if (p) { p.textContent = PARAG_DEFAUT; }

  var elParag = document.getElementById('paragActif');
  if (elParag) { elParag.textContent = 'par défaut'; }

  appliquerTheme(THEME_DEFAUT);
}

/**
 * Initialise la page : restaure le thème ET le paragraphe depuis localStorage.
 * Appelée via l'attribut onload du <body>.
 */
function initialiser() {
  if (typeof(Storage) === 'undefined') {
    alert('Votre navigateur ne supporte pas l\'API Web Storage.');
    return;
  }

  // --- Restauration du thème ---
  var themeSauvegarde = localStorage.getItem(CLE_THEME);
  if (themeSauvegarde && THEMES_VALIDES.indexOf(themeSauvegarde) !== -1) {
    appliquerTheme(themeSauvegarde);
  } else {
    appliquerTheme(THEME_DEFAUT);
  }

  // --- Restauration du paragraphe ---
  var paragSauvegarde = localStorage.getItem(CLE_PARAG);
  if (paragSauvegarde) {
    var p = document.getElementById('p1');
    if (p) { p.textContent = paragSauvegarde; }

    var elParag = document.getElementById('paragActif');
    if (elParag) { elParag.textContent = 'personnalisé'; }
  }
}
