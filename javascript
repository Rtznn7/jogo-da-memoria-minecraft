const gameBoard = document.querySelector('.memory-game');
const restartButton = document.getElementById('restart-button');

// 🔹 Substitua as URLs abaixo pelas imagens que quiser (podem ser locais ou online)
const cardImages = [
  'https://i.imgur.com/6RMhx.gif',
  'https://i.imgur.com/NXfYz2H.gif',
  'https://i.imgur.com/fcR3VwE.png',
  'https://i.imgur.com/qYQGf8C.png',
  'https://i.imgur.com/EWRXW6b.png',
  'https://i.imgur.com/wjTYmUl.png',
  'https://i.imgur.com/SlS55Ng.png',
  'https://i.imgur.com/kYbMxLt.png'
];

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function createBoard() {
  gameBoard.innerHTML = '';
  const gameCards = [...cardImages, ...cardImages]; 
  shuffle(gameCards);

  gameCards.forEach(imgSrc => {
    const card = document.createElement('div');
    card.classList.add('memory-card');
    card.dataset.image = imgSrc;

    card.innerHTML = `
      <div class="front-face">
        <img src="${imgSrc}" alt="carta" />
      </div>
      <div class="back-face">?</div>
    `;

    card.addEventListener('click', flipCard);
    gameBoard.appendChild(card);
  });
}

function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.classList.add('flip');

  if (!hasFlippedCard) {
    hasFlippedCard = true;
    firstCard = this;
    return;
  }

  secondCard = this;
  lockBoard = true;
  checkForMatch();
}

function checkForMatch() {
  const isMatch = firstCard.dataset.image === secondCard.dataset.image;
  isMatch ? disableCards() : unflipCards();
}

function disableCards() {
  firstCard.removeEventListener('click', flipCard);
  secondCard.removeEventListener('click', flipCard);
  resetBoard();
}

function unflipCards() {
  setTimeout(() => {
    firstCard.classList.remove('flip');
    secondCard.classList.remove('flip');
    resetBoard();
  }, 1000);
}

function resetBoard() {
  [hasFlippedCard, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}

restartButton.addEventListener('click', createBoard);
createBoard();
