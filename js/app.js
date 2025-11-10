// variable qui va contenir la couleur selectionnée
// definie en dehors de toute fonction pour qu'elle accessible de partout, son scope sera toute la page, son contexte
let selectedColor = 'yellow';

/**
 * function qui dessine les case d'une grille dont le nombre de colones est fourni en paramètre
 * @param {number} nbCells nombre de ligne et de colonnes (si non fourni la valeur par défaut sera 8)
 * @param {number} cellSize taille d'une cellule en pixels (si non fourni, la taille par défaut sera 20px)
 */
function drawGrid(nbCells = 8, cellSize = 30) {
  // avant de dessiner une grille on supprime la potentielle grille qui était deja là
  // on supprime tout le contenu du div invader !
  const cellContainerElt = document.getElementById('invader');
  cellContainerElt.textContent = '';

  // on modifie le template grid pour qu'il colle au nombre de cellules reçu en paramètre
  // repeat(8, 20px)
  cellContainerElt.style.gridTemplateColumns = `repeat(${nbCells}, ${cellSize}px)`;
  cellContainerElt.style.gridTemplateRows = `repeat(${nbCells}, ${cellSize}px)`;

  // créer 64 div ayant la classe cell
  // les ajouter dans le DOM dans le div ayant l'id invader
  for (let index = 0; index < nbCells * nbCells; index++) {
    // on créé la cellule
    const cellElt = document.createElement('div');

    // on lui ajoute sa classe 
    cellElt.classList.add('cell');

    // on l'ajoute dans le DOM dans la grille
    cellContainerElt.append(cellElt);

    // on lui ajoute son écouteur de click
    cellElt.addEventListener('click', (event) => {
      // cette fonction est exécuté au click sur une cellule
      // comment récupérer la cellule cliquée (la cible de l’événement click) 
      // on peut récupérer la cible du click dans le paramètre event
      const clickedCell = event.currentTarget;

      // on veut changer la couleur de background de clickedCell
      // on veut mettre la classe qui correspond à la couleur sélectionnée celle dans la variable selectedColor
      // on se contente pas d'ajouter la nouvelle classe , on doit supprimer l’éventuelle classe d'une autre couleur donc on va utiliser className pour écraser toutes les classes présentes su rl div, et on met cell + la classe de la couleur sélectionnée
      clickedCell.className = `cell color--${selectedColor}`;
    });
  }  
}

// dès le chargement de la page on créé la premiere grille à 8
drawGrid();

// on récupère le form
const formElt = document.querySelector('.configuration');
// à la valid du form 
formElt.addEventListener('submit', (submitEvent) => {
  submitEvent.preventDefault();

  // on veut récupérer la valeur de l'input #nbCellsByLine
  const nbCellsFromUser = document.querySelector('#nbCellsByLine').value;
  const cellSizeInPixelFromUser = document.querySelector('#cellSizeInPixels').value;

  // si le user à choisit 4 en taille de grille
  // veut créer une grille mais avec 4 * 4 cellules
  // et on veut modifier le style de notre grille (div#invader) pour changer le grid-template-columns et le grid-template-rows pour mettre 4 au lieu de 8 !
  drawGrid(nbCellsFromUser, cellSizeInPixelFromUser);
});


// on recupère les 4 div ayant la classes color dans un tableau
const allBtnColors = document.querySelectorAll('.color');


function handleColorClick (event) {
  // supprimer la classe color--selected de l'ancien rond qu'il l'avait
  const oldSelectedBtn = document.querySelector('.color--selected');
  if (oldSelectedBtn) {
    // on lui enlève sa classe selected
    oldSelectedBtn.classList.remove('color--selected');
  }

  // récupérer le rond cliqué et lui ajouter la classe color--selected
  const cliquedColorDiv = event.currentTarget;
  cliquedColorDiv.classList.add('color--selected');

  // sauvegarder dans la variable selectedColor le nom de la couleur selectionnée pour l'utiliser plus tard 
  // on a stocké dans le HTML les noms des couleurs dans des dataset dans les div 
  // on va recuperer la valeur de l'attribut data-color pour avoir le nom de la couleur du bouton cliqué
  selectedColor = cliquedColorDiv.dataset.color;
  console.log('le dataset data-color du div cliqué vaut', selectedColor);

  // dans notre handler de click sur une cellule on va utiliser la couleur selectionnée pour choisir la classe classe à appliquer à la cellule
}

// pour chaque bouton
for (const btnColor of allBtnColors) {
  // place un écouteur de click dessus
  btnColor.addEventListener('click', handleColorClick);
}

