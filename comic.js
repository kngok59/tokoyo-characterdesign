// =====================
// NAVIGATION
// =====================

function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'comic.html';
  document.querySelectorAll('#navbar a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
}

fetch('nav.html')
  .then(res => res.text())
  .then(html => {
    document.getElementById('nav-placeholder').innerHTML = html;
    setActiveNav();
  });

// =====================
// ADD YOUR COMIC PAGES HERE
// =====================

const pages = [
  'assets/comic/comic-1.png',
  'assets/comic/comic-2.png',
  'assets/comic/comic-3.png',
  'assets/comic/comic-4.png',
  'assets/comic/comic-5.png',
  // add more: 'assets/comic/comic-6.png',
];

// =====================
// BOOK STATE
// =====================

let currentSpread = 0;
let isAnimating = false;

const imgLeft   = document.getElementById('img-left');
const imgRight  = document.getElementById('img-right');
const flipFront = document.getElementById('flip-front');
const flipBack  = document.getElementById('flip-back');
const pageFlip  = document.getElementById('page-flip');
const counter   = document.getElementById('page-counter');

const totalSpreads = Math.ceil(pages.length / 2) + 1;

function getPage(index) {
  if (index < 0 || index >= pages.length) return '';
  return pages[index];
}

function renderSpread() {
  if (currentSpread === 0) {
    imgLeft.src  = '';
    imgRight.src = getPage(0);
    counter.textContent = 'Cover';
  } else {
    const leftIndex  = (currentSpread * 2) - 1;
    const rightIndex = currentSpread * 2;
    imgLeft.src  = getPage(leftIndex);
    imgRight.src = getPage(rightIndex);
    counter.textContent = `Pages ${leftIndex + 1} – ${rightIndex + 1}`;
  }
}

function turnForward() {
  if (isAnimating || currentSpread >= totalSpreads - 1) return;
  isAnimating = true;

  const currentRightIndex = currentSpread === 0 ? 0 : currentSpread * 2;
  const nextLeftIndex = (currentSpread + 1) * 2 - 1;

  flipFront.src = getPage(currentRightIndex);
  flipBack.src  = getPage(nextLeftIndex);

  pageFlip.style.display = 'block';
  pageFlip.className = 'page-flip turning-forward';

  setTimeout(() => {
    currentSpread++;
    renderSpread();
    pageFlip.style.display = 'none';
    pageFlip.className = 'page-flip';
    isAnimating = false;
  }, 700);
}

function turnBackward() {
  if (isAnimating || currentSpread <= 0) return;
  isAnimating = true;

  const currentLeftIndex = currentSpread * 2 - 1;
  const prevRightIndex   = (currentSpread - 1) === 0 ? 0 : (currentSpread - 1) * 2;

  flipFront.src = getPage(currentLeftIndex);
  flipBack.src  = getPage(prevRightIndex);

  pageFlip.style.display = 'block';
  pageFlip.className = 'page-flip turning-backward';

  setTimeout(() => {
    currentSpread--;
    renderSpread();
    pageFlip.style.display = 'none';
    pageFlip.className = 'page-flip';
    isAnimating = false;
  }, 700);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') turnForward();
  if (e.key === 'ArrowLeft')  turnBackward();
});

// Toggle reading mode
function toggleFullscreen() {
  const btn = document.getElementById('btn-fullscreen');
  document.body.classList.toggle('reading-mode');

  if (document.body.classList.contains('reading-mode')) {
    btn.textContent = '✕ Exit reading mode';
  } else {
    btn.textContent = '⛶ Reading mode';
  }
}

// Init
renderSpread();