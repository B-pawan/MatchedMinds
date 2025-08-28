const cardsArray = ['🍎','🍌','🍇','🍉','🍓','🍒','🥝','🍍']; // 8 pairs
let cardValues = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let score = 0;
let timerInterval;
let timeElapsed = 0;

const gameBoard = document.getElementById('gameBoard');
const movesCounter = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const scoreCounter = document.getElementById('score');
const restartBtn = document.getElementById('restartBtn');

function shuffle(array) {
  for(let i = array.length -1; i > 0; i--){
    const j = Math.floor(Math.random() * (i+1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function startTimer() {
  clearInterval(timerInterval);
  timeElapsed = 0;
  timerDisplay.textContent = timeElapsed;
  timerInterval = setInterval(() => {
    timeElapsed++;
    timerDisplay.textContent = timeElapsed;
  }, 1000);
}

function createBoard() {
  gameBoard.innerHTML = '';
  matchedPairs = 0;
  moves = 0;
  score = 0;
  movesCounter.textContent = moves;
  scoreCounter.textContent = score;
  startTimer();

  cardValues = shuffle([...cardsArray, ...cardsArray]); // duplicate and shuffle

  cardValues.forEach((value, index) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.value = value;

    const cardInner = document.createElement('div');
    cardInner.classList.add('card-inner');

    const cardFront = document.createElement('div');
    cardFront.classList.add('card-front');
    cardFront.textContent = '❓';  // Single question mark here

    const cardBack = document.createElement('div');
    cardBack.classList.add('card-back');
    cardBack.textContent = value;

    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    card.appendChild(cardInner);

    card.addEventListener('click', () => flipCard(card));

    gameBoard.appendChild(card);
  });
}

function flipCard(card) {
  if (flippedCards.length === 2 || card.classList.contains('flipped') ) return;

  card.classList.add('flipped');
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    moves++;
    movesCounter.textContent = moves;

    if (flippedCards[0].dataset.value === flippedCards[1].dataset.value) {
      matchedPairs++;
      score += 10;  // Increase score for matched pair
      scoreCounter.textContent = score;
      flippedCards = [];

      if (matchedPairs === cardsArray.length) {
        clearInterval(timerInterval);
        alert(`Congratulations! You won in ${moves} moves and ${timeElapsed} seconds with score ${score}.`);
      }
    } else {
      setTimeout(() => {
        flippedCards.forEach(card => card.classList.remove('flipped'));
        flippedCards = [];
      }, 1000);
    }
  }
}

restartBtn.addEventListener('click', createBoard);

createBoard();
