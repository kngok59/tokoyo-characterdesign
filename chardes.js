// =====================
// NAVIGATION
// =====================

function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'chardes.html';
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
// FACE PARTS DATA
// This is where you'll add your image filenames
// once your Procreate drawings are ready.
// For now each part has placeholder "slots"
// =====================

const parts = {
  ears:     { total: 3, current: 0 },
  face:     { total: 3, current: 0 },
  eyebrows: { total: 3, current: 0 },
  eyes:     { total: 3, current: 0 },
  nose:     { total: 3, current: 0 },
  mouth:    { total: 3, current: 0 },
  'hair-back':  { total: 3, current: 0 },
  'hair-front': {total: 3, current: 0},
};

// =====================
// UPDATE FACE
// Swaps the image for a given part
// =====================

function updateFace(part) {
  const index = parts[part].current;
  const img = document.getElementById('layer-' + part);

  // Once your Procreate files are ready, images should be named like:
  // assets/ears-1.png, assets/ears-2.png etc.
  // For now we just log to console so you can see it working
  console.log(`${part} → option ${index + 1}`);

  // Uncomment this line when your images are ready:
  // img.src = `assets/${part}-${index + 1}.png`;

  // Update the counter display e.g. "2/3"
  document.getElementById('count-' + part).textContent =
    `${index + 1}/${parts[part].total}`;
}

// =====================
// RANDOMIZE ALL
// =====================

function randomizeAll() {
  Object.keys(parts).forEach(part => {
    parts[part].current = Math.floor(Math.random() * parts[part].total);
    updateFace(part);
    updateHandlePosition(part);
  });
}

// =====================
// SLIDER DRAG LOGIC
// Makes each handle draggable
// =====================

function updateHandlePosition(part) {
  const track = document.querySelector(`.slider-track[data-part="${part}"]`);
  const handle = track.querySelector('.slider-handle');
  const ratio = parts[part].current / (parts[part].total - 1);
  handle.style.left = (ratio * 100) + '%';
}

function initSliders() {
  document.querySelectorAll('.slider-track').forEach(track => {
    const part = track.dataset.part;
    const handle = track.querySelector('.slider-handle');

    // Update count display
    updateFace(part);

    let isDragging = false;

    // Mouse drag
    handle.addEventListener('mousedown', (e) => {
      isDragging = true;
      e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      moveHandle(e.clientX, track, part);
    });

    document.addEventListener('mouseup', () => {
      isDragging = false;
    });

    // Touch drag (mobile)
    handle.addEventListener('touchstart', (e) => {
      isDragging = true;
      e.preventDefault();
    }, { passive: false });

    document.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      moveHandle(e.touches[0].clientX, track, part);
    }, { passive: false });

    document.addEventListener('touchend', () => {
      isDragging = false;
    });

    // Click anywhere on the track to jump there
    track.addEventListener('click', (e) => {
      moveHandle(e.clientX, track, part);
    });
  });
}

function moveHandle(clientX, track, part) {
  const rect = track.getBoundingClientRect();

  // Calculate 0 to 1 position along the track
  let ratio = (clientX - rect.left) / rect.width;
  ratio = Math.max(0, Math.min(1, ratio)); // clamp between 0 and 1

  // Snap to the nearest option slot
  const total = parts[part].total;
  const index = Math.round(ratio * (total - 1));

  // Only update if the option actually changed
  if (index !== parts[part].current) {
    parts[part].current = index;
    updateFace(part);
  }

  // Move the handle visually
  const snappedRatio = index / (total - 1);
  track.querySelector('.slider-handle').style.left = (snappedRatio * 100) + '%';
}

// =====================
// KICK EVERYTHING OFF
// =====================
initSliders();

